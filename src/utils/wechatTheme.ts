export const WECHAT_THEME_CSS_LIMIT = 60000;

export { DEFAULT_WECHAT_THEME_CSS } from './chatThemes';

const ROOT = '.wechat-app.wechat-chat-open[data-wechat-theme="light"]';

function splitSelectors(source: string): string[] {
  const result: string[] = [];
  let current = '', quote = '', depth = 0, escaped = false;
  for (const char of source) {
    if (escaped) { current += char; escaped = false; continue; }
    if (char === '\\') { current += char; escaped = true; continue; }
    if (quote) { current += char; if (char === quote) quote = ''; continue; }
    if (char === '"' || char === "'") quote = char;
    if (char === '(' || char === '[') depth++;
    if (char === ')' || char === ']') depth--;
    if (char === ',' && depth === 0) { result.push(current.trim()); current = ''; }
    else current += char;
  }
  if (current.trim()) result.push(current.trim());
  return result;
}

export interface WeChatCssOptions {
  root?: string;
  bubbles?: 'exclude' | 'only';
  animationPrefix?: string;
}

/** Restrict the matched element, including pseudo-elements, rather than relying on specificity. */
function restrictBubbleSelector(selector: string, mode: WeChatCssOptions['bubbles']) {
  if (!mode) return selector;
  const bubble = ':where(.muguet-chat-message-bubble.is-plain, .muguet-chat-message-bubble.is-plain *)';
  const restriction = mode === 'only' ? `:is(${bubble})` : `:not(${bubble})`;
  let depth = 0, quote = '', escaped = false;
  for (let i = 0; i < selector.length; i++) {
    const char = selector[i];
    if (escaped) { escaped = false; continue; }
    if (char === '\\') { escaped = true; continue; }
    if (quote) { if (char === quote) quote = ''; continue; }
    if (char === '"' || char === "'") quote = char;
    if (char === '(' || char === '[') depth++;
    if (char === ')' || char === ']') depth--;
    if (!depth && !quote && char === ':' && (selector[i + 1] === ':' || /^:(before|after|first-line|first-letter)\b/.test(selector.slice(i)))) {
      return `${selector.slice(0, i)}${restriction}${selector.slice(i)}`;
    }
  }
  return `${selector}${restriction}`;
}

export function compileWeChatTheme(css: string, options: WeChatCssOptions = {}): string {
  if (css.length > WECHAT_THEME_CSS_LIMIT) throw new Error(`完整主题 CSS 最多支持 ${WECHAT_THEME_CSS_LIMIT} 个字符。`);
  if (!css.trim()) return '';
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  const animations = new Map<string, string>();
  const collect = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSKeyframesRule) animations.set(rule.name, `${options.animationPrefix ?? 'muguet-wechat-theme-'}${rule.name}`);
      else if (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule) collect(rule.cssRules);
    }
  };
  collect(sheet.cssRules);
  const declarations = (style: CSSStyleDeclaration) => {
    let result = '';
    for (const property of Array.from(style)) {
      let value = style.getPropertyValue(property);
      if (/expression\s*\(|(?:javascript|vbscript)\s*:/i.test(value)) throw new Error('主题只支持 CSS 样式。');
      if (/^(?:-webkit-)?animation(?:-name)?$/.test(property)) {
        value = value.replace(/[a-zA-Z_][\w-]*/g, name => animations.get(name) ?? name);
      }
      result += `${property}: ${value}${style.getPropertyPriority(property) ? ' !important' : ''};`;
    }
    return result;
  };
  const compile = (rules: CSSRuleList): string => Array.from(rules).map(rule => {
    if (rule instanceof CSSStyleRule) {
      if (rule.cssRules.length) throw new Error('请使用平铺的 CSS 选择器，嵌套适配请使用 @media 或 @supports。');
      const selectors = splitSelectors(rule.selectorText).map(selector => {
        // Root aliases target the app itself; a leading sibling cannot escape it.
        const rootMatch = /^(?:\.wechat-app|:root|html|body)(?=[\s.#[:>+~]|$)/.exec(selector);
        if (!rootMatch) {
          if (/^[+~]/.test(selector.trimStart())) throw new Error('主题只能修改微信页面内部的元素。');
          return restrictBubbleSelector(`${options.root ?? ROOT} ${selector}`, options.bubbles);
        }
        const remainder = rootMatch ? selector.slice(rootMatch[0].length) : selector;
        let depth = 0, quote = '', escaped = false;
        for (let index = 0; index < remainder.length; index++) {
          const char = remainder[index];
          if (escaped) { escaped = false; continue; }
          if (char === '\\') { escaped = true; continue; }
          if (quote) { if (char === quote) quote = ''; continue; }
          if (char === '"' || char === "'") quote = char;
          if (char === '(' || char === '[') depth++;
          if (char === ')' || char === ']') depth--;
          if (!depth && !quote && /[\s>+~]/.test(char)) {
            if (/^[+~]/.test(remainder.slice(index).trimStart())) throw new Error('主题只能修改微信页面内部的元素。');
            break;
          }
        }
        return restrictBubbleSelector(`${options.root ?? ROOT}${remainder}`, options.bubbles);
      });
      return `${selectors.join(', ')} { ${declarations(rule.style)} }`;
    }
    if (rule instanceof CSSMediaRule) return `@media ${rule.conditionText} { ${compile(rule.cssRules)} }`;
    if (rule instanceof CSSSupportsRule) return `@supports ${rule.conditionText} { ${compile(rule.cssRules)} }`;
    if (rule instanceof CSSKeyframesRule) {
      if (!/^[a-zA-Z_][\w-]*$/.test(rule.name)) throw new Error('动画名称请使用英文字母、数字、下划线或短横线。');
      return `@keyframes ${animations.get(rule.name)} { ${Array.from(rule.cssRules).map(frame => `${(frame as CSSKeyframeRule).keyText} { ${declarations((frame as CSSKeyframeRule).style)} }`).join('\n')} }`;
    }
    throw new Error('完整主题支持普通 CSS、@media、@supports 和 @keyframes；字体可使用已有字体，图片可使用 url()。');
  }).join('\n');
  const compiled = compile(sheet.cssRules);
  if (!compiled.trim()) throw new Error('没有找到有效的 CSS 样式，请检查代码。');
  return compiled;
}

import type { ChatAppearance } from './chatAppearance';
import { GROUPED_CHAT_THEME_CSS, IMESSAGE_CHAT_THEME_CSS, WECHAT_CHAT_THEME_CSS } from './chatThemes';

export type ChatLayout = 'imessage' | 'wechat' | 'grouped';

export const BUILTIN_CHAT_STYLES = [
  { id: 'imessage', name: 'iMessage', description: '顶部头像 · 蓝灰气泡', themeCss: IMESSAGE_CHAT_THEME_CSS, userBubbleColor: '#007aff', characterBubbleColor: '#e9e9eb' },
  { id: 'wechat', name: '微信', description: '每条头像 · 经典绿白', themeCss: WECHAT_CHAT_THEME_CSS, userBubbleColor: '#95ec69', characterBubbleColor: '#ffffff' },
  { id: 'grouped', name: '轻聊', description: '首条头像 · 连续对话', themeCss: GROUPED_CHAT_THEME_CSS, userBubbleColor: '#dceee6', characterBubbleColor: '#ffffff' },
] as const;

export function chatLayoutFromCss(css = ''): ChatLayout {
  const declarations = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/--muguet-message-layout\s*:\s*(imessage|wechat|grouped)\s*(?:;|})/g)];
  return declarations.at(-1)?.[1] as ChatLayout | undefined ?? 'wechat';
}

export function builtinChatStyleId(appearance: ChatAppearance): ChatLayout | undefined {
  return BUILTIN_CHAT_STYLES.find(style => style.themeCss === appearance.themeCss && style.userBubbleColor === appearance.userBubbleColor && style.characterBubbleColor === appearance.characterBubbleColor)?.id;
}

export function applyBuiltinChatStyle(appearance: ChatAppearance, id: ChatLayout): ChatAppearance {
  const style = BUILTIN_CHAT_STYLES.find(item => item.id === id)!;
  return { ...appearance, themeCss: style.themeCss, userBubbleColor: style.userBubbleColor, characterBubbleColor: style.characterBubbleColor,
    userBubbleOpacity: 1, characterBubbleOpacity: 1, bubbleCss: '', layoutCss: '' };
}

interface GroupMessage {
  senderId: string; createdAt: string; kind?: string; paymentNotice?: unknown;
}
const GROUP_GAP_MS = 5 * 60 * 1000;
const SYSTEM_KINDS = new Set(['context-note', 'pat', 'recalled', 'group-rename', 'system']);
const canGroup = (message: GroupMessage) => message.senderId !== 'narrator' && !message.paymentNotice && !SYSTEM_KINDS.has(message.kind ?? '');

export function continuesChatGroup(previous: GroupMessage | undefined, current: GroupMessage, hasTimeDivider = false): boolean {
  if (!previous || hasTimeDivider || previous.senderId !== current.senderId || !canGroup(previous) || !canGroup(current)) return false;
  const gap = Date.parse(current.createdAt) - Date.parse(previous.createdAt);
  return Number.isFinite(gap) && gap >= 0 && gap < GROUP_GAP_MS;
}

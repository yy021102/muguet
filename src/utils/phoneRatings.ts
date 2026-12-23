import type { PhoneRatingItem } from '../apps/PhoneExplorerApp';

export type PhoneRatingScope = 'films' | 'reading' | 'games';
export const PHONE_RATING_LABELS: Record<PhoneRatingScope, string> = { films: '影视', reading: '阅读', games: '游戏' };
export const isPhoneRatingScope = (scope: string): scope is PhoneRatingScope => scope === 'films' || scope === 'reading' || scope === 'games';
export const phoneRatingMatches = (item: Pick<PhoneRatingItem, 'type'>, scope: PhoneRatingScope) =>
  scope === 'reading' ? item.type === '书籍' : scope === 'games' ? item.type === '游戏' : !['书籍', '游戏'].includes(item.type);
export const selectPhoneRatings = (items: PhoneRatingItem[] = [], scope: PhoneRatingScope) => items.filter(item => phoneRatingMatches(item, scope));

export function phoneRatingPrompt(scope: PhoneRatingScope, charName: string): string {
  const types = scope === 'films' ? '电影、电视剧、纪录片' : scope === 'reading' ? '书籍' : '游戏';
  const activity = scope === 'films' ? '看过的影视作品' : scope === 'reading' ? '读过的书籍' : '玩过的游戏';
  return `生成至少 3 条角色最近实际${activity}的评分记录。本次只生成「${PHONE_RATING_LABELS[scope]}」，类型只允许${types}，不能混入其他栏目。必须结合角色「${charName}」的人设和最近剧情：可以选择角色喜欢的作品，也可以写偶然接触的失望作品或烂片，形成自然真实的评价分布，不要所有条目都迎合角色口味。评价要像角色本人写的短评，具体、有个人判断，不要模板化；不虚构作品本身的不存在情节，不把未发生的经历说成事实。
评分为 1.0 到 5.0 分（满分 5 分），允许一位小数；日期用“YYYY年M月D日”。评分必须与短评的态度和结论严格一致：4.5–5.0 表示强烈喜欢并明确称赞，3.5–4.4 表示总体喜欢但有保留，2.5–3.4 表示褒贬参半或一般，1.5–2.4 表示明显不满，1.0–1.4 表示强烈不喜欢；不能出现短评明显称赞却给低分，或明显批评却给高分。至少 3 条，标题不可重复，每条短评说明喜欢或不喜欢的具体原因。
返回 JSON：{"items":[{"type":"${types.split('、').join('|')}","title":"作品名","creator":"作者/导演/开发者，可留空","rating":4.5,"review":"角色口吻的具体短评","date":"2026年10月21日"}]}`;
}

/** Replace only the requested category, including when several categories are generated together. */
export function replacePhoneRatings(previous: PhoneRatingItem[], generated: PhoneRatingItem[], scope: PhoneRatingScope): PhoneRatingItem[] {
  if (generated.length < 3 || generated.some(item => !phoneRatingMatches(item, scope)) || new Set(generated.map(item => item.title)).size !== generated.length) {
    throw new Error(`${PHONE_RATING_LABELS[scope]}至少需要 3 条不重复且类型正确的评分记录，未保存，请重试。`);
  }
  return [...previous.filter(item => !phoneRatingMatches(item, scope)), ...generated];
}

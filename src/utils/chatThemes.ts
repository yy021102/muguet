export const IMESSAGE_CHAT_THEME_CSS = `/* Muguet Messages: an iMessage-inspired conversation.
 * Edit the palette, bubbles and spacing here.
 */
.wechat-app {
  --muguet-message-layout: imessage;
  --muguet-theme-background: #ffffff;
  --message-chrome-background: #ffffff;
  --message-chrome-ink: #007aff;
  --message-chrome-divider: 0px solid transparent;
  --message-input-background: transparent;
  --message-input-ink: #1c1c1e;
  --message-input-border: 0;
  --message-input-radius: 0px;
  background: var(--muguet-theme-background);
  color: #1c1c1e;
}
.muguet-wechat-header { background: var(--message-chrome-background); color: var(--message-chrome-ink); box-shadow: none; }
.muguet-wechat-header .muguet-header-title { color: #1c1c1e; font-size: calc(12px * var(--font-scale, 1)); font-weight: 500; letter-spacing: 0; }
.muguet-chat-surface { background-color: var(--muguet-theme-background); }
.muguet-chat-history { background-color: var(--muguet-theme-background); padding: 20px 18px 24px; }
.muguet-chat-history > * { margin-block: 0; }
.muguet-chat-history > * + * { margin-top: 10px; }
.muguet-chat-timestamp { color: #8e8e93; font-size: calc(11px * var(--font-scale, 1)); width: fit-content; margin: 18px auto; text-align: center; background: transparent; }
.muguet-chat-timestamp .muguet-chat-system-tag { background: transparent; color: inherit; border: 0; padding: 0; }
.muguet-chat-message-row { gap: 8px; align-items: flex-end; }
.muguet-chat-avatar { width: var(--muguet-chat-avatar-size, 28px); height: var(--muguet-chat-avatar-size, 28px); border-radius: 50%; border: 0; box-shadow: none; }
.muguet-chat-message-content { max-width: 80%; }
.muguet-chat-message-bubble.is-plain {
  position: relative;
  white-space: pre-wrap;
  border-radius: 20px;
  padding: 10px 15px;
  color: #1c1c1e;
  font-size: calc(16px * var(--font-scale, 1));
  line-height: 1.45;
  border: 0;
  box-shadow: none;
  overflow-wrap: anywhere;
}
.muguet-chat-message-bubble.is-user.is-plain { background: var(--muguet-user-bubble-color, #007aff); color: #ffffff; }
.muguet-chat-message-bubble.is-character.is-plain { background: var(--muguet-character-bubble-color, #e9e9eb); }
/* A curved silhouette with a transparent cutout, including over custom wallpapers. */
.muguet-chat-message-bubble.is-plain::before {
  content: "";
  display: block;
  position: absolute;
  width: 22px;
  height: 12px;
  left: -3px;
  right: auto;
  top: auto;
  bottom: 0;
  background: inherit;
  pointer-events: none;
  clip-path: path("M 22 0 C 17 5 11 9 0 10 C 7 12 17 11 22 8 Z");
}
.muguet-chat-message-bubble.is-user.is-plain::before { left: auto; right: -3px; transform: scaleX(-1); }
.muguet-chat-quote { max-width: 100%; margin-top: 6px; padding: 7px 10px; border: 0; border-left: 2px solid #c7c7cc; border-radius: 8px; background: #f2f2f7; color: #6c6c70; font-size: calc(12px * var(--font-scale, 1)); line-height: 1.5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.muguet-chat-message-bubble.is-media { padding: 0; background: transparent; }
.muguet-chat-voice-message { color: inherit; }
.muguet-chat-voice-duration { font-size: calc(12px * var(--font-scale, 1)); }
.muguet-chat-message-bubble.is-payment { width: 244px; max-width: 100%; padding: 0; }
.muguet-chat-payment-card { --payment-color: #f2f2f7; background: var(--payment-color); color: #1c1c1e; border: 1px solid #e5e5ea; border-radius: 18px; box-shadow: none; }
.muguet-chat-payment-card.is-settled { --payment-color: #f8f8fa; color: #8e8e93; }
.muguet-chat-payment-main { padding: 14px; gap: 10px; min-height: 76px; }
.muguet-chat-payment-icon { width: 36px; height: 40px; color: #007aff; }
.muguet-chat-payment-title { font-size: calc(14px * var(--font-scale, 1)); font-weight: 500; }
.muguet-chat-payment-title.is-amount { font-size: calc(20px * var(--font-scale, 1)); font-weight: 600; }
.muguet-chat-payment-status { font-size: calc(11px * var(--font-scale, 1)); color: #8e8e93; }
.muguet-chat-payment-footer { border-top: 1px solid #e5e5ea; padding: 5px 12px; font-size: calc(10px * var(--font-scale, 1)); background: transparent; color: #8e8e93; }
.muguet-chat-payment-notice { color: #8e8e93; font-size: calc(11px * var(--font-scale, 1)); }
.muguet-chat-input { order: 1; color: var(--message-input-ink); font-size: calc(16px * var(--font-scale, 1)); }
.muguet-chat-attachments { order: 0; }
.muguet-chat-emoji { order: 2; }
.muguet-chat-generate, .muguet-chat-send { order: 3; }
.muguet-chat-attachment-panel, .muguet-chat-emoji-panel { background: #f7f7f9; border-color: #e5e5ea; }
.muguet-chat-attachment-icon { background: #ffffff; color: #007aff; border-radius: 16px; border: 1px solid #ececf0; box-shadow: none; }
`;


function avatarChatTheme(grouped: boolean) {
  return `/* Built-in conversation: editable colors, spacing and bubbles. */
.wechat-app {
  --muguet-message-layout: ${grouped ? 'grouped' : 'wechat'};
  --muguet-theme-background: ${grouped ? '#f5f8f7' : '#ededed'};
  --muguet-theme-avatar-size: ${grouped ? '38px' : '40px'};
  --message-chrome-background: ${grouped ? '#f5f8f7' : '#ededed'};
  --message-chrome-ink: ${grouped ? '#526d63' : '#181818'};
  --message-chrome-divider: ${grouped ? '0px solid transparent' : '.5px solid #dedede'};
  --message-input-background: #fff;
  --message-input-ink: #25382f;
  --message-input-border: 0;
  --message-input-radius: ${grouped ? '20px' : '5px'};
  background-color: var(--muguet-theme-background);
  color: #25382f;
}
.muguet-wechat-header { background: var(--message-chrome-background); color: var(--message-chrome-ink); box-shadow: none; }
.muguet-wechat-header .muguet-header-title { color: inherit; font-size: calc(${grouped ? '16px' : '17px'} * var(--font-scale, 1)); font-weight: ${grouped ? '500' : '600'}; letter-spacing: ${grouped ? '.5px' : '0'}; }
.muguet-header-avatar { display: none; }
.muguet-chat-surface, .muguet-chat-history { background-color: var(--muguet-theme-background); }
.muguet-chat-history { padding: 18px 14px 24px; }
.muguet-chat-history > * { margin-block: 0; }
.muguet-chat-history > * + * { margin-top: ${grouped ? '20px' : '18px'}; }
.muguet-chat-timestamp { width: fit-content; margin: 14px auto; color: #99aaa2; font-size: calc(11px * var(--font-scale, 1)); text-align: center; background: transparent; }
.muguet-chat-timestamp .muguet-chat-system-tag { background: transparent; color: inherit; padding: 0; }
.muguet-chat-message-row { gap: 10px; align-items: flex-start; }
.muguet-chat-avatar { width: var(--muguet-chat-avatar-size, 38px); height: var(--muguet-chat-avatar-size, 38px); border-radius: ${grouped ? '50%' : '4px'}; border: 0; box-shadow: none; }
.muguet-chat-message-content { max-width: calc(100% - var(--muguet-chat-avatar-size, 38px) * 2 - 20px); }
.muguet-chat-message-bubble.is-plain {
  position: relative; white-space: pre-wrap; padding: 10px 13px;
  border-radius: ${grouped ? '16px' : '4px'};
  color: #25382f; border: 0; box-shadow: none;
  font-size: calc(16px * var(--font-scale, 1)); line-height: 1.5; overflow-wrap: anywhere;
}
.muguet-chat-message-bubble.is-user.is-plain { background: var(--muguet-user-bubble-color, ${grouped ? '#dceee6' : '#95ec69'}); }
.muguet-chat-message-bubble.is-character.is-plain { background: var(--muguet-character-bubble-color, #fff); }
.muguet-chat-message-bubble.is-plain::before { content: ''; display: ${grouped ? 'none' : 'block'}; position: absolute; top: 15px; left: -3px; width: 6px; height: 6px; background: inherit; transform: rotate(45deg); border-radius: 1px; pointer-events: none; }
.muguet-chat-message-bubble.is-user.is-plain::before { left: auto; right: -3px; }
.muguet-chat-sender-name { display: none; }
.wechat-app[data-chat-type='group'] .muguet-chat-sender-name { display: block; margin: 0 0 4px 3px; color: #95a59d; font-size: 11px; }
${grouped ? `
.muguet-chat-message-row[data-message-group='continuation'] { margin-top: 6px; }
.muguet-chat-message-row[data-message-group='continuation'] > .muguet-chat-avatar { visibility: hidden; pointer-events: none; }
.muguet-chat-message-row[data-message-group='continuation'] .muguet-chat-sender-name { display: none; }
` : ''}
.muguet-chat-quote { max-width: 100%; margin-top: 6px; padding: 6px 10px; border-left: 2px solid #d3dfd8; border-radius: 8px; background: #e8efeb; color: #87998e; font-size: calc(12px * var(--font-scale, 1)); line-height: 1.5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.muguet-chat-message-bubble.is-media { padding: 0; background: transparent; }
.muguet-chat-voice-message { color: inherit; }
.muguet-chat-voice-duration { font-size: calc(12px * var(--font-scale, 1)); }
.muguet-chat-message-bubble.is-payment { width: 244px; max-width: 100%; padding: 0; }
.muguet-chat-payment-card { --payment-color: ${grouped ? '#ebd7b3' : '#fa9d3b'}; background: var(--payment-color); color: ${grouped ? '#65563c' : '#fff'}; border: 0; border-radius: ${grouped ? '16px' : '4px'}; box-shadow: none; }
.muguet-chat-payment-card.is-settled { --payment-color: ${grouped ? '#eee7dc' : '#f5c795'}; }
.muguet-chat-payment-card::before { display: none; }
.muguet-chat-payment-main { padding: 12px; gap: 10px; min-height: 72px; }
.muguet-chat-payment-icon { width: 36px; height: 40px; }
.muguet-chat-payment-title { font-size: calc(14px * var(--font-scale, 1)); }
.muguet-chat-payment-title.is-amount { font-size: calc(19px * var(--font-scale, 1)); font-weight: 500; }
.muguet-chat-payment-status { font-size: calc(11px * var(--font-scale, 1)); opacity: .7; }
.muguet-chat-payment-footer { padding: 4px 10px; border-top: 1px solid #ffffff40; font-size: calc(10px * var(--font-scale, 1)); opacity: .75; }
.muguet-chat-payment-notice { color: #99aaa2; font-size: calc(11px * var(--font-scale, 1)); }
.muguet-chat-composer { background: var(--message-chrome-background); color: var(--message-chrome-ink); padding: 10px 12px; padding-bottom: calc(10px + var(--wechat-chat-safe-bottom, min(env(safe-area-inset-bottom, 0px), 12px))); gap: 8px; }
.muguet-chat-input { order: 1; background: var(--message-input-background); color: var(--message-input-ink); padding: 8px 14px; font-size: calc(16px * var(--font-scale, 1)); }
.muguet-chat-attachments { order: 0; }
.muguet-chat-emoji { order: 2; }
.muguet-chat-send, .muguet-chat-generate { order: 3; background: transparent; color: inherit; }
.muguet-chat-attachment-panel, .muguet-chat-emoji-panel { background: #f5f8f7; border-color: #e1e9e5; }
.muguet-chat-attachment-icon { background: #fff; color: #7d998b; border-radius: 14px; box-shadow: none; }
@media (max-width: 360px) { .muguet-chat-composer { gap: 5px; } }
`;
}
export const WECHAT_CHAT_THEME_CSS = avatarChatTheme(false);
export const GROUPED_CHAT_THEME_CSS = avatarChatTheme(true);
export const DEFAULT_WECHAT_THEME_CSS = GROUPED_CHAT_THEME_CSS;

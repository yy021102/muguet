import imessageLayoutCss from './imessageChat.css?raw';
import { chatLayoutFromCss } from '../utils/chatLayouts';
import { chatAvatarThemeVariables } from '../utils/chatAvatarTheme';
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowUp, ChevronLeft, Heart, MoreHorizontal, Plus, Send, Smile, Volume2 } from 'lucide-react';
import type { ChatAppearance } from '../utils/chatAppearance';
import { avatarFrameWrapStyle } from '../utils/avatarFrame';
import { hexToRgba } from './ColorWheel';
import { ChatPaymentCard } from './ChatPaymentCard';

const BASE = `
* { box-sizing: border-box; } html,body,#root,#preview-root { margin: 0; width: 100%; height: 100%; }
body { font-family: "PingFang SC","Microsoft YaHei",sans-serif; font-size: 14px; }
button,input { font: inherit; } button { border: 0; cursor: default; } p { margin: 0; } svg { flex-shrink: 0; }
.wechat-app { --font-scale: 1; --muguet-chat-avatar-size: var(--muguet-theme-avatar-size,40px); display: flex; flex-direction: column; width: 100%; height: 100%; overflow: hidden; background: #ededed; color: #111; }
.muguet-wechat-header { display: flex; align-items: center; gap: 12px; padding: 12px; flex-shrink: 0; }
.muguet-header-identity { flex:1;display:flex;flex-direction:column;align-items:center;min-width:0; } .muguet-header-avatar { display:none; } .muguet-header-avatar img { width:100%;height:100%;object-fit:cover; } .muguet-header-title { flex: 1; text-align: center; font-size: 17px; font-weight: 600; }
.muguet-header-back,.muguet-header-action button { display: flex; padding: 0; background: transparent; color: inherit; }
.muguet-chat-surface { display: flex; flex: 1; min-height: 0; flex-direction: column; }
.muguet-chat-history { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior-y: contain; padding: 16px 12px; background-image: var(--muguet-chat-wallpaper,none); background-size: cover; background-position: center; background-attachment: scroll; }
.muguet-chat-history > * + * { margin-top: 20px; } .muguet-chat-timestamp { font-size: 10px; text-align: center; color: #999; }
.muguet-chat-quote { align-self: flex-start; width: max-content; max-width: 100%; margin-top: 5px; padding: 6px 10px; border: 1px solid #e1e1e1b3; border-radius: 4px; background: #f5f5f5e0; color: #888; font-size: 12px; line-height: 1.5; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .muguet-chat-quote.is-user { align-self: flex-end; }
.muguet-chat-message-row { display: flex; gap: 12px; align-items: flex-start; } .flex-row-reverse { flex-direction: row-reverse; }
.muguet-chat-avatar { display: flex; align-items: center; justify-content: center; width: var(--muguet-chat-avatar-size); height: var(--muguet-chat-avatar-size); border-radius: 4px; flex-shrink: 0; background: #dce9ef; color: #657c90; overflow: hidden; font-size: 14px; }
.muguet-chat-avatar > span { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; border-radius: inherit; overflow: hidden; } .muguet-chat-avatar img { width: 100%; height: 100%; object-fit: cover; }
.muguet-chat-sender-name { display: none; }
.muguet-chat-message-content { display: flex; flex-direction: column; min-width: 0; max-width: calc(100% - var(--muguet-chat-avatar-size) * 2 - 24px); }
.muguet-chat-message-bubble { position: relative; padding: 8px 12px; font-size: 16px; line-height: 1.5; border-radius: 4px; overflow-wrap: anywhere; color: #111; }
.muguet-chat-message-bubble:not(.is-special) { background-color: var(--muguet-character-bubble-color); } .muguet-chat-message-bubble.is-user:not(.is-special) { background-color: var(--muguet-user-bubble-color); }
.muguet-chat-message-bubble.is-plain::before { content: ''; position: absolute; top: 14px; left: -5px; width: 10px; height: 10px; background: inherit; transform: rotate(45deg); border-radius: 1px; } .muguet-chat-message-bubble.is-user::before { left: auto; right: -5px; }
.muguet-chat-voice-message { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-width: 105px; } .muguet-chat-voice-duration { font-size: 12px; }
.muguet-chat-message-bubble.is-payment { width: 244px; max-width: 100%; padding: 0; }
.muguet-chat-payment-card { --payment-color: #fa9d3b; display: block; position: relative; width: 100%; border-radius: 4px; background: var(--payment-color); color: #fff; text-align: left; padding: 0; }
.muguet-chat-payment-card.is-settled { --payment-color: #f5c795; } .muguet-chat-payment-card::before { content: ''; position: absolute; top: 16px; left: -5px; width: 10px; height: 10px; background: var(--payment-color); transform: rotate(45deg); } .is-user > .muguet-chat-payment-card::before { left: auto; right: -5px; }
.muguet-chat-payment-main { display: flex; align-items: center; gap: 10px; padding: 12px; min-height: 76px; } .muguet-chat-payment-icon { width: 40px; height: 44px; flex-shrink: 0; } .muguet-chat-payment-copy { display: flex; min-width: 0; flex-direction: column; gap: 2px; }
.muguet-chat-payment-title { font-size: 16px; line-height: 1.4; } .muguet-chat-payment-title.is-amount { font-size: 19px; } .muguet-chat-payment-status { font-size: 12px; opacity: .9; } .muguet-chat-payment-footer { display: block; border-top: 1px solid #ffffff26; padding: 4px 10px; font-size: 10px; opacity: .85; }
.muguet-chat-composer { display: flex; align-items: center; flex-shrink: 0; background: #f7f7f7; color: #191919; border-top: 1px solid #dcdcdc; padding: 8px; gap: 8px; }
.muguet-chat-composer button { display: flex; align-items: center; justify-content: center; width: 28px; height: 32px; padding: 0; flex-shrink: 0; background: transparent; color: inherit; }
.muguet-chat-input { min-width: 0; width: 100%; flex: 1; background: white; border: 0; border-radius: 5px; padding: 8px 12px; font-size: 16px; }
.muguet-chat-attachments { order: 0; } .muguet-chat-input { order: 1; } .muguet-chat-emoji { order: 2; } .muguet-chat-generate,.muguet-chat-send { order: 3; } .muguet-chat-composer img { width: 24px; height: 24px; object-fit: contain; }
`;
const DOCUMENT = `<!doctype html><html lang="zh-CN"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>${BASE}</style></head><body><div id="root"><div data-muguet-glass style="height:100%"><div id="preview-root"></div></div></div></body></html>`;

export function WeChatAppearancePreview({ appearance, compiledCss, group = false, tall = false, userAvatar, userName = '我', characterAvatar, characterName = '聊天预览' }: {
  appearance: ChatAppearance; compiledCss: string; group?: boolean; tall?: boolean; userAvatar?: string; userName?: string; characterAvatar?: string; characterName?: string;
}) {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [input, setInput] = useState('');
  const chatLayout = chatLayoutFromCss(appearance.themeCss);
  const isIMessageLayout = chatLayout === 'imessage';
  const userColor = hexToRgba(appearance.userBubbleColor, appearance.userBubbleOpacity ?? 1);
  const charColor = hexToRgba(appearance.characterBubbleColor, appearance.characterBubbleOpacity ?? 1);
  const avatar = (own: boolean) => <span className="muguet-chat-avatar" style={avatarFrameWrapStyle(own ? appearance.userAvatarFrame : appearance.characterAvatarFrame)}><span>{own && userAvatar ? <img src={userAvatar} alt="" /> : own ? userName.slice(0, 1) : characterAvatar ? <img src={characterAvatar} alt=""/> : characterName.slice(0, 1)}</span></span>;
  const row = (id: string, own: boolean, content: React.ReactNode, kind = 'is-plain', quote?: string, continuation = false) => <div key={id} data-message-group={continuation ? 'continuation' : 'start'} className={`muguet-chat-message-row flex ${own ? 'flex-row-reverse' : ''}`}>
    {avatar(own)}<div className="muguet-chat-message-content" style={{ alignItems: own ? 'flex-end' : 'flex-start' }}>{group && !own && <span className="muguet-chat-sender-name">{characterName}</span>}<div className={`muguet-chat-message-bubble ${own ? 'is-user' : 'is-character'} ${kind}`}>{content}</div>{quote && <div className={`muguet-chat-quote ${own ? 'is-user' : 'is-character'}`}>{quote}</div>}</div>
  </div>;
  return <div className="wechat-workshop-preview">
    <iframe title="聊天美化实时预览" sandbox="allow-same-origin" srcDoc={DOCUMENT} style={{ height: tall ? 560 : 300 }}
      onLoad={e => setTarget(e.currentTarget.contentDocument?.getElementById('preview-root') ?? null)} />
    {target && createPortal(<>
      <style>{imessageLayoutCss + '\n' + compiledCss}</style>
      <div data-message-layout={chatLayout} data-chat-type={group ? 'group' : 'direct'} className="wechat-app wechat-chat-open" data-wechat-theme="light" style={chatAvatarThemeVariables(characterAvatar, userAvatar) as React.CSSProperties}>
        <header className="muguet-app-header muguet-wechat-header"><button className="muguet-header-back" aria-label="预览返回">{isIMessageLayout ? <ChevronLeft size={27} /> : <ArrowLeft size={22} />}</button><div className="muguet-header-identity"><span className="muguet-header-avatar" aria-hidden="true">{characterAvatar ? <img src={characterAvatar} alt=""/> : characterName.slice(0, 1)}</span><span className="muguet-header-title">{characterName}</span></div><span className="muguet-header-action"><button aria-label="预览设置"><MoreHorizontal size={22} /></button></span></header>
        <div className="muguet-chat-surface" style={{ '--muguet-user-bubble-color': userColor, '--muguet-character-bubble-color': charColor,
          '--muguet-chat-wallpaper': appearance.backgroundUrl ? `linear-gradient(rgba(243,246,250,.38),rgba(243,246,250,.38)),url("${appearance.backgroundUrl.replaceAll('"', '%22')}")` : 'none' } as React.CSSProperties}>
          <div className="muguet-chat-history">
            <p className="muguet-chat-timestamp">今天 16:20</p>
            {row('short', false, '今天也想和你说说话')}
            {row('short-follow', false, '还想一起去散散步。', 'is-plain', undefined, true)}
            {row('reply', true, '好呀，慢慢说 🌷', 'is-plain', 'TA：今天也想和你说说话')}
            {row('reply-follow', true, '我在认真听。', 'is-plain', undefined, true)}
            {row('long', false, '有些好看的风景，想留给你一起看。长一点的消息也要好好换行，留出对面头像的位置。')}
            {row('voice', true, <span className="muguet-chat-voice-message"><span className="muguet-chat-voice-duration">12″</span><Volume2 size={23} /></span>, 'is-plain is-voice')}
            {row('packet', false, <ChatPaymentCard kind="red-packet" text="把今天的好运分给你" outgoing={false} group={false} onOpen={() => {}} />, 'is-special is-payment')}
            {row('transfer', true, <ChatPaymentCard kind="transfer" text="" amount="52.00" status="received" outgoing group={false} onOpen={() => {}} />, 'is-special is-payment')}
          </div>
          <div className="muguet-chat-composer"><button className="muguet-chat-attachments" aria-label="预览加号"><Plus size={25} /></button><input className="muguet-chat-input" aria-label="预览输入框" value={input} maxLength={100} onChange={e => setInput(e.target.value)} placeholder="输入消息" /><button className="muguet-chat-emoji" aria-label="预览表情"><Smile size={25} /></button>{input.trim() ? <button className="muguet-chat-send" aria-label="预览发送" onClick={() => setInput('')}>{appearance.sendIconUrl ? <img src={appearance.sendIconUrl} alt="" /> : isIMessageLayout ? <ArrowUp size={20} /> : <Send size={23} />}</button> : <button className="muguet-chat-generate" aria-label="预览生成">{appearance.generateIconUrl ? <img src={appearance.generateIconUrl} alt="" /> : <Heart size={23} />}</button>}</div>
        </div>
      </div>
    </>, target)}
  </div>;
}

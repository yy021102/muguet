import { useRef, useState, type ReactNode } from 'react';
import { Check, ChevronLeft, ChevronRight, ListFilter, MessageCircle, Minus, Pin, Search, SquarePen, Trash2, Users, X } from 'lucide-react';
import './messageInbox.css';

export interface InboxConversation {
  id: string; title: string; avatarUrl: string; preview: string; updatedAt: string; timeZone?: string;
  type: 'direct' | 'group' | 'observer'; pinned: boolean; blocked: boolean;
}

function conversationTime(value: string, timeZone?: string) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  const day = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  return day.format(date) === day.format(new Date())
    ? new Intl.DateTimeFormat('zh-CN', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(date)
    : new Intl.DateTimeFormat('zh-CN', { timeZone, month: 'numeric', day: 'numeric' }).format(date);
}

interface InboxProps {
  conversations: InboxConversation[]; query: string; onQueryChange: (value: string) => void; searchResults: ReactNode;
  onBack: () => void; onCreate: () => void; onOpen: (id: string) => void;
  menuId: string; onMenu: (id: string) => void; onPin: (id: string) => void; onDelete: (id: string) => void;
  onPressStart: (id: string) => void; onPressEnd: () => void;
}

function ConversationCard({ conversation: item, compact, editing, props }: { conversation: InboxConversation; compact?: boolean; editing: boolean; props: InboxProps }) {
  const origin = useRef({ x: 0, y: 0 });
  return <article className={`mi-thread${compact ? ' mi-thread-pinned' : ''}${editing ? ' is-editing' : ''}`}>
    <button type="button" className="mi-thread-open" aria-label={`打开与${item.title}的对话`} onClick={() => props.onOpen(item.id)}
      onPointerDown={event => {
        if (!event.isPrimary || event.pointerType === 'mouse' && event.button !== 0) return;
        origin.current = { x: event.clientX, y: event.clientY }; props.onPressStart(item.id);
      }} onPointerMove={event => {
        if (Math.hypot(event.clientX - origin.current.x, event.clientY - origin.current.y) > 8) props.onPressEnd();
      }} onPointerUp={props.onPressEnd} onPointerCancel={props.onPressEnd} onPointerLeave={props.onPressEnd}
      onContextMenu={event => { event.preventDefault(); props.onMenu(item.id); }}>
      <span className={`mi-avatar mi-avatar-${item.type}`}>
        {item.avatarUrl ? <img src={item.avatarUrl} alt="" draggable={false}/> : item.type === 'direct' ? item.title.trim().slice(0, 1) : <Users size={23} strokeWidth={1.5}/>}
      </span>
      <span className="mi-thread-copy"><strong>{item.title}</strong><span className="mi-thread-preview">{item.preview}</span>
        {item.blocked ? <small className="mi-blocked">已拉黑</small> : item.type !== 'direct' && <small>{item.type === 'observer' ? '旁观群聊' : '群聊'}</small>}
      </span>
      {!compact && <span className="mi-thread-trailing"><time className="mi-thread-time" dateTime={item.updatedAt}>{conversationTime(item.updatedAt, item.timeZone)}</time><ChevronRight size={14}/></span>}
    </button>
    {editing && <button type="button" className="mi-thread-manage" aria-label={`管理与${item.title}的对话`} aria-expanded={props.menuId === item.id} onClick={() => props.onMenu(props.menuId === item.id ? '' : item.id)}><Minus size={14}/></button>}
    {props.menuId === item.id && <div className="mi-thread-actions" aria-label={`${item.title}的对话操作`}>
      <button type="button" onClick={() => props.onPin(item.id)}><Pin size={13}/>{item.pinned ? '取消置顶' : '置顶'}</button>
      <button type="button" className="mi-delete" onClick={() => props.onDelete(item.id)}><Trash2 size={13}/>删除</button>
      <button type="button" aria-label="关闭对话操作" onClick={() => props.onMenu('')}><X size={13}/></button>
    </div>}
  </article>;
}

export function MessageInbox(props: InboxProps) {
  const [filter, setFilter] = useState<'all' | 'direct' | 'group'>('all');
  const [editing, setEditing] = useState(false), [filterOpen, setFilterOpen] = useState(false);
  const { conversations, query, onQueryChange, searchResults } = props;
  const sorted = [...conversations].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const visible = sorted.filter(item => filter === 'all' || (filter === 'direct' ? item.type === 'direct' : item.type !== 'direct'));
  const pinned = visible.filter(item => item.pinned), recent = visible.filter(item => !item.pinned);
  const singleCount = conversations.filter(item => item.type === 'direct').length;
  return <section className="message-inbox" aria-label="消息收件箱">
    <header className="mi-navigation"><button type="button" className="mi-back" data-swipe-back aria-label="返回桌面" onClick={props.onBack}><ChevronLeft size={23}/></button><button type="button" className="mi-edit" aria-pressed={editing} onClick={() => { setEditing(value => !value); props.onMenu(''); }}>{editing ? '完成' : '编辑'}</button><button type="button" className={`mi-filter-button${filter !== 'all' ? ' is-filtered' : ''}`} aria-label="筛选消息" aria-expanded={filterOpen} aria-haspopup="menu" onClick={() => { setFilterOpen(value => !value); props.onMenu(''); }}><ListFilter size={21}/></button></header>
    {filterOpen && <><button type="button" className="mi-filter-dismiss" aria-label="关闭筛选" onClick={() => setFilterOpen(false)}/><div className="mi-filter-menu" role="menu" aria-label="筛选消息">{([
      ['all', '所有消息', conversations.length], ['direct', '单聊', singleCount], ['group', '群聊', conversations.length - singleCount],
    ] as const).map(([id, label, count]) => <button type="button" role="menuitemradio" key={id} aria-checked={filter === id} onClick={() => { setFilter(id); setFilterOpen(false); props.onMenu(''); }}><span>{label}</span><small>{count}</small>{filter === id && <Check size={16}/>}</button>)}</div></>}
    <div className="mi-heading"><h1>{filter === 'all' ? '消息' : filter === 'direct' ? '单聊' : '群聊'}</h1></div>
    <div className="mi-scroll">
      {query.trim() ? <div className="mi-search-results">{searchResults}</div> : <>
        {pinned.length > 0 && <section className="mi-pinned-section" aria-label="置顶对话"><div className="mi-pinned-grid">{pinned.map(item => <ConversationCard key={item.id} conversation={item} compact editing={editing} props={props}/>)}</div></section>}
        {recent.length > 0 && <section className="mi-recent-section" aria-label="最近对话"><div className="mi-thread-list">{recent.map(item => <ConversationCard key={item.id} conversation={item} editing={editing} props={props}/>)}</div></section>}
        {!visible.length && <div className="mi-empty"><MessageCircle size={48} strokeWidth={1}/><h2>{conversations.length ? `暂无${filter === 'group' ? '群聊' : '单聊'}` : '暂无消息'}</h2><p>点击右下角，开始新的对话</p></div>}
      </>}
    </div>
    <footer className="mi-bottom-bar"><label className="mi-search"><Search size={20}/><input type="search" aria-label="搜索聊天" placeholder="搜索" value={query} onChange={event => onQueryChange(event.target.value)}/>{query && <button type="button" aria-label="清空聊天搜索" onClick={() => onQueryChange('')}><X size={16}/></button>}</label><button type="button" className="mi-compose" aria-label="发起聊天" onClick={props.onCreate}><SquarePen size={24} strokeWidth={1.7}/></button></footer>
  </section>;
}

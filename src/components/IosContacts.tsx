import { useMemo, type ReactNode } from 'react';
import { Search, Star, ChevronRight } from 'lucide-react';

interface Person { id: string; name: string; avatarUrl?: string; bio?: string; starred?: boolean }
const collator = new Intl.Collator('zh-CN-u-co-pinyin');
const initials = ['阿', '八', '嚓', '哒', '妸', '发', '旮', '哈', '讥', '咔', '垃', '妈', '拿', '噢', '啪', '期', '然', '撒', '塌', '挖', '昔', '压', '匝'];
const letters = 'ABCDEFGHJKLMNOPQRSTWXYZ';
const initial = (name: string) => {
  const first = name.trim().charAt(0);
  if (/[a-z]/i.test(first)) return first.toUpperCase();
  if (!/[\u4e00-\u9fff]/.test(first)) return '#';
  let result = '#';
  initials.forEach((boundary, index) => { if (collator.compare(first, boundary) >= 0) result = letters[index]; });
  return result;
};

export function IosContacts({ people, query, onQueryChange, onOpen, requests, pendingCount }: {
  people: Person[]; query: string; onQueryChange: (query: string) => void; onOpen: (id: string) => void;
  requests: ReactNode; pendingCount: number;
}) {
  const groups = useMemo(() => {
    const grouped = new Map<string, Person[]>();
    people.filter(person => person.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
      .sort((a, b) => collator.compare(a.name, b.name)).forEach(person => {
        const key = initial(person.name);
        grouped.set(key, [...grouped.get(key) ?? [], person]);
      });
    return [...grouped.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [people, query]);
  return <div className="ios-contacts">
    <label className="ios-contact-search glass-card"><Search size={17} /><input aria-label="搜索角色" placeholder="搜索" value={query} onChange={event => onQueryChange(event.target.value)} /></label>
    <details className="ios-contact-requests glass-card"><summary>新的朋友{pendingCount ? <span>{pendingCount}</span> : null}<ChevronRight size={15} /></summary>{requests}</details>
    <div className="ios-contact-body">
      <div className="ios-contact-sections">
        {groups.map(([key, contacts]) => <section id={`ios-contact-${key}`} key={key}>
          <h2>{key}</h2>
          <div className="ios-grouped-list glass-card">{contacts.map(person => <button type="button" className="ios-contact-row" key={person.id} onClick={() => onOpen(person.id)}>
            <span className="ios-contact-avatar">{person.avatarUrl ? <img src={person.avatarUrl} alt="" /> : person.name.trim().charAt(0)}</span>
            <span className="ios-contact-name">{person.name}</span>{person.starred && <Star size={12} fill="currentColor" />}<ChevronRight size={14} className="ios-menu-chevron" />
          </button>)}</div>
        </section>)}
        {!groups.length && <p className="ios-contacts-empty">{people.length ? '无搜索结果' : '暂无角色'}</p>}
      </div>
      <nav className="ios-contact-index" aria-label="姓名索引">{groups.map(([key]) => <button type="button" key={key} onClick={() => document.getElementById(`ios-contact-${key}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' })}>{key}</button>)}</nav>
    </div>
  </div>;
}

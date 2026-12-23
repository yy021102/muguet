import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, LoaderCircle, PenLine } from 'lucide-react';
import type { PhoneIcityDiary } from './PhoneExplorerApp';
import { readAlipayContacts } from '../utils/alipayData';
import { readCurrentPersonaIdentity } from '../utils/userPersona';
import { generatePhoneScope } from '../utils/phoneAi';
import { appendCharacterDiary, diaryGenerationBase, readCharacterDiaries } from '../utils/diaryData';
import { readCharacterNpcs } from '../utils/characterNpcs';
import { showMuguetError } from '../components/ErrorDialog';
import './diary.css';
import { IosHeader } from '../components/IosNavigation';

export function DiaryApp({ onBack }: { onBack: () => void }) {
  const [contacts] = useState(readAlipayContacts);
  const [charId, setCharId] = useState(contacts[0]?.id ?? '');
  const [entries, setEntries] = useState<PhoneIcityDiary[]>([]);
  const [busy, setBusy] = useState(false);
  const [selectedEntryId, setSelectedEntryId] = useState('');
  const generating = useRef(false);
  const alive = useRef(true);
  const selectedId = useRef(charId);
  selectedId.current = charId;
  const character = contacts.find(contact => contact.id === charId);
  const selectedEntry = entries.find(entry => entry.id === selectedEntryId);

  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  useEffect(() => {
    setEntries([]);
    setSelectedEntryId('');
    if (!charId) return;
    try { setEntries(readCharacterDiaries(charId)); }
    catch (error) { showMuguetError(error instanceof Error ? error.message : String(error), '日记读取失败'); }
  }, [charId]);

  const generate = async () => {
    if (!character || generating.current) return;
    const id = character.id;
    generating.current = true;
    setBusy(true);
    try {
      const patch = await generatePhoneScope('icity', {
        charId: id, charName: character.name, userName: readCurrentPersonaIdentity().name,
        npcs: readCharacterNpcs().filter(npc => npc.linkedCharIds.includes(id)).map(npc => ({ name: npc.name, persona: npc.persona })),
      }, diaryGenerationBase(id));
      if (!readAlipayContacts().some(contact => contact.id === id)) return;
      const next = appendCharacterDiary(id, patch.icityDiaries ?? []);
      if (alive.current && selectedId.current === id) setEntries(next);
    } catch (error) {
      showMuguetError(error instanceof Error ? error.message : String(error), '日记生成失败');
    } finally {
      generating.current = false;
      if (alive.current) setBusy(false);
    }
  };

  return <div className="diary-app">
    <IosHeader title={selectedEntry ? selectedEntry.dateStr : '日记'} onBack={() => selectedEntry ? setSelectedEntryId('') : onBack()} rightAction={
      <button type="button" className="h-9 w-9 flex items-center justify-center" onClick={() => void generate()} disabled={!character || busy} aria-label={busy ? '正在写日记' : '生成日记'}>
        {busy ? <LoaderCircle size={19} className="animate-spin" /> : <PenLine size={19} />}
      </button>
    } />
    {!selectedEntry && <div className="diary-character">
      <label htmlFor="diary-character">谁的日记</label>
      <select id="diary-character" value={charId} onChange={event => setCharId(event.target.value)} disabled={busy || !contacts.length}>
        {!contacts.length && <option value="">暂无角色</option>}
        {contacts.map(contact => <option key={contact.id} value={contact.id}>{contact.name}</option>)}
      </select>
    </div>}
    <main className="diary-entries !p-0" aria-busy={busy}>
      {!entries.length && <p className="diary-empty">{!character ? '暂无角色' : busy ? '生成中…' : '暂无日记'}</p>}
      {selectedEntry ? <article className="ios-diary-reading">
        <div className="diary-entry-meta"><span>{selectedEntry.timeStr}</span><span>{selectedEntry.weather}</span></div>
        {selectedEntry.mood && <p className="diary-mood">{selectedEntry.mood}</p>}
        <p className="diary-content">{selectedEntry.content}</p>
      </article> : <div className="ios-diary-list">{entries.map(entry => <button type="button" key={entry.id} className="ios-diary-card glass-card" onClick={() => setSelectedEntryId(entry.id)}>
        <span className="ios-diary-date">{entry.dateStr}<br />{entry.timeStr}</span>
        <span className="ios-diary-preview">{entry.content}</span>
      </button>)}</div>}
    </main>
  </div>;
}

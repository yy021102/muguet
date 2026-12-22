import { useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { WeChatAppearanceWorkshop } from '../components/WeChatAppearanceWorkshop';
import { compileChatAppearance, DEFAULT_CHAT_APPEARANCE, isChatAppearance, MESSAGE_APPEARANCE_EVENT } from '../utils/chatAppearance';
import { readSetting, SETTINGS_KEYS } from '../utils/settings';
import { readStoredValue } from '../utils/localStorage';
import { readCurrentPersonaIdentity } from '../utils/userPersona';
import { setStorageItemsAtomically } from '../utils/dbStorage';

export function MessageAppearanceApp({ onBack }: { onBack: () => void }) {
  const [appearance, setAppearance] = useState(() => readSetting(SETTINGS_KEYS.chatAppearance, DEFAULT_CHAT_APPEARANCE, isChatAppearance));
  const user = readCurrentPersonaIdentity();
  const contacts = readStoredValue<Array<{ name?: string; avatarUrl?: string }>>('pocketos:wechat-contacts', [], Array.isArray);
  const character = contacts.find(item => item && typeof item.name === 'string');
  return <div className="flex flex-1 min-h-0 flex-col overflow-hidden">
    <AppHeader title="消息外观" onBack={onBack}/>
    <WeChatAppearanceWorkshop appearance={appearance} userName={user.name} userAvatar={user.avatarUrl} characterName={character?.name} characterAvatar={character?.avatarUrl} onSave={async next => {
      compileChatAppearance(next);
      await setStorageItemsAtomically({ [SETTINGS_KEYS.chatAppearance]: next });
      setAppearance(next);
      window.dispatchEvent(new Event(MESSAGE_APPEARANCE_EVENT));
    }}/>
  </div>;
}

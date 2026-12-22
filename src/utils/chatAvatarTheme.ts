/** Runtime-only image variables: never write contact avatars into exported theme CSS. */
export function chatAvatarThemeVariables(character = '', user = '') {
  const image = (url: string) => url ? `url(${JSON.stringify(url)})` : 'none';
  return { '--muguet-character-avatar-url': image(character), '--muguet-user-avatar-url': image(user), '--muguet-header-avatar-url': image(character) };
}

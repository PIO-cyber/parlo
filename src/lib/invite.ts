// Código de amigo que llega en el enlace de invitación (?amigo=CODE)
export const INVITE_KEY = 'kiko-invite-code'
export const CODE_RE = /^[A-Z2-9]{6}$/
export function rememberInvite() {
  const c = new URLSearchParams(location.search).get('amigo')?.toUpperCase()
  if (c && CODE_RE.test(c)) sessionStorage.setItem(INVITE_KEY, c)
}

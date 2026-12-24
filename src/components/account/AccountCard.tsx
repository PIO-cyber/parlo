import { Cloud, CloudOff, LogOut, Mail, Trash2 } from 'lucide-react'
import { useState, useEffect } from 'react'
import { checkGoogleEnabled } from '../../lib/supabase'
import { useAccount } from '../../store/useAccount'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'

const STATUS = {
  idle: '',
  loading: 'Buscando tu progreso en la nube…',
  saving: 'Guardando…',
  saved: '☁️ Progreso guardado en la nube',
  error: 'No se pudo conectar. Se guardará cuando vuelva la conexión.',
}

/** Entrar con correo o Google para guardar el progreso en la nube. */
export function AccountCard() {
  const [googleEnabled, setGoogleEnabled] = useState(false)
  useEffect(() => {
    void checkGoogleEnabled().then(setGoogleEnabled)
  }, [])
  const { enabled, user, status, signInWithEmail, signInWithGoogle, signOut, deleteAccount } = useAccount()
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (!enabled) return null

  if (user) {
    return (
      <div className="rounded-2xl border-2 border-[#84D8FF] bg-[#F2FBFF] p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1CB0F6] text-white">
            {status === 'error' ? <CloudOff size={22} /> : <Cloud size={22} />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-extrabold text-[#4B4B4B]">{user.email ?? 'Tu cuenta'}</p>
            <p className={`text-sm font-bold ${status === 'error' ? 'text-[#EA2B2B]' : 'text-[#1899D6]'}`} role="status">
              {STATUS[status]}
            </p>
          </div>
        </div>
        <Button3D variant="secondary" size="sm" full onClick={() => void signOut()} className="mt-3 flex items-center justify-center gap-2">
          <LogOut size={16} /> Cerrar sesión
        </Button3D>
        <p className="mt-2 text-xs font-bold text-[#6B6B6B]">Al cerrar sesión tu progreso sigue en este dispositivo y en la nube.</p>
        <button
          onClick={() => (setConfirmDelete(true), setDeleteError(null))}
          className="mt-3 flex items-center gap-1.5 rounded-lg px-1 text-sm font-extrabold text-[#EA2B2B] hover:underline"
        >
          <Trash2 size={15} /> Borrar mi cuenta
        </button>
        <Modal open={confirmDelete} onClose={() => !deleting && setConfirmDelete(false)}>
          <div className="text-center">
            <p className="text-5xl" aria-hidden>
              ⚠️
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#4B4B4B]">¿Borrar tu cuenta?</h2>
            <p className="mt-2 font-bold text-[#6B6B6B]">Se borran tu progreso, tu apodo y tu liga. No se puede deshacer.</p>
            {deleteError && (
              <p className="mt-2 text-sm font-extrabold text-[#EA2B2B]" role="alert">
                {deleteError}
              </p>
            )}
            <div className="mt-5 grid gap-2">
              <Button3D
                variant="danger"
                full
                disabled={deleting}
                onClick={async () => {
                  setDeleting(true)
                  const err = await deleteAccount()
                  setDeleting(false)
                  if (err) setDeleteError(err)
                  else setConfirmDelete(false)
                }}
              >
                {deleting ? 'Borrando…' : 'Sí, borrar mi cuenta'}
              </Button3D>
              <Button3D variant="secondary" full disabled={deleting} onClick={() => setConfirmDelete(false)}>
                Cancelar
              </Button3D>
            </div>
          </div>
        </Modal>
      </div>
    )
  }

  const sendLink = async () => {
    setBusy(true)
    setError(null)
    const err = await signInWithEmail(email.trim())
    setBusy(false)
    if (err) setError('No se pudo enviar el correo. Revisa la dirección e inténtalo otra vez.')
    else setSent(true)
  }

  const google = async () => {
    setError(null)
    const err = await signInWithGoogle()
    if (err) setError('No se pudo entrar con Google. Inténtalo con tu correo.')
  }

  return (
    <div className="rounded-2xl border-2 border-[#E5E5E5] p-4">
      <p className="text-sm font-bold text-[#6B6B6B]">
        Crea una cuenta gratis para guardar tu progreso en la nube y seguir en cualquier celular o computadora.
      </p>
      {sent ? (
        <p className="mt-3 rounded-xl bg-[#D7FFB8] p-3 font-extrabold text-[#3D8A00]" role="status">
          📬 Te enviamos un enlace a {email}. Ábrelo en este mismo navegador para entrar.
        </p>
      ) : (
        <>
          {googleEnabled && (
            <>
              <Button3D variant="secondary" size="sm" full onClick={() => void google()} className="mt-3 flex items-center justify-center gap-2">
                <span className="text-base font-black text-[#4285F4]">G</span> Entrar con Google
              </Button3D>
              <p className="my-2 text-center text-xs font-extrabold uppercase text-[#AFAFAF]">o con tu correo</p>
            </>
          )}
          <form
            className={`flex gap-2 ${googleEnabled ? '' : 'mt-3'}`}
            onSubmit={(e) => {
              e.preventDefault()
              if (email.includes('@')) void sendLink()
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              aria-label="Tu correo"
              className="min-w-0 flex-1 rounded-xl border-2 border-[#E5E5E5] px-3 py-2 font-bold text-[#4B4B4B] focus:border-[#84D8FF] focus:outline-none"
            />
            <Button3D size="sm" type="submit" disabled={busy || !email.includes('@')} className="flex items-center gap-1.5">
              <Mail size={16} /> Entrar
            </Button3D>
          </form>
        </>
      )}
      {error && (
        <p className="mt-2 text-sm font-extrabold text-[#EA2B2B]" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

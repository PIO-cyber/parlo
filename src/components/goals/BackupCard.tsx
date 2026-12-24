import { ClipboardCopy, ClipboardPaste } from 'lucide-react'
import { useState } from 'react'
import { progressToCode, useProgress } from '../../store/useProgress'
import { Button3D } from '../ui/Button3D'
import { Modal } from '../ui/Modal'

/** Copiar el progreso como código de texto y pegarlo en otro dispositivo. */
export function BackupCard() {
  const { progress, importProgress } = useProgress()
  const [code, setCode] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [pasting, setPasting] = useState(false)
  const [input, setInput] = useState('')
  const [error, setError] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const copy = async () => {
    const c = progressToCode(progress)
    setCode(c)
    try {
      await navigator.clipboard.writeText(c)
      setCopied(true)
    } catch {
      setCopied(false) // sin permiso: el código queda a la vista para copiarlo a mano
    }
  }

  const load = () => {
    if (importProgress(input)) {
      setPasting(false)
      setInput('')
      setError(false)
      setLoaded(true)
    } else setError(true)
  }

  return (
    <div className="rounded-2xl border-2 border-[#E5E5E5] p-4">
      <p className="text-sm font-bold text-[#6B6B6B]">
        Copia el código para guardar una copia de tu progreso o llevarlo a otro celular (sirve aunque no tengas cuenta).
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Button3D variant="blue" size="sm" onClick={copy} className="flex items-center justify-center gap-2">
          <ClipboardCopy size={18} /> Copiar mi progreso
        </Button3D>
        <Button3D variant="secondary" size="sm" onClick={() => setPasting(true)} className="flex items-center justify-center gap-2">
          <ClipboardPaste size={18} /> Pegar progreso
        </Button3D>
      </div>
      {code && (
        <div className="mt-3">
          <p className="mb-1 text-xs font-extrabold text-[#3D8A00]" role="status">
            {copied ? '✓ Código copiado. Guárdalo en un lugar seguro.' : 'Copia este código y guárdalo:'}
          </p>
          <textarea readOnly value={code} onFocus={(e) => e.currentTarget.select()} rows={3} aria-label="Código de tu progreso" className="w-full break-all rounded-xl border-2 border-[#E5E5E5] p-2 font-mono text-xs text-[#4B4B4B]" />
        </div>
      )}
      {loaded && (
        <p className="mt-3 text-sm font-extrabold text-[#3D8A00]" role="status">
          ✓ Progreso cargado.
        </p>
      )}

      <Modal open={pasting} onClose={() => setPasting(false)}>
        <div className="text-center">
          <p className="text-5xl">📋</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#4B4B4B]">Pegar progreso</h2>
          <p className="mt-1 text-sm font-bold text-[#6B6B6B]">El progreso de este dispositivo se reemplaza por el del código.</p>
          <textarea
            value={input}
            onChange={(e) => (setInput(e.target.value), setError(false))}
            rows={4}
            placeholder="Pega aquí tu código"
            aria-label="Código de progreso"
            className="mt-4 w-full rounded-xl border-2 border-[#E5E5E5] p-2 font-mono text-xs text-[#4B4B4B]"
          />
          {error && (
            <p className="mt-1 text-sm font-extrabold text-[#EA2B2B]" role="alert">
              Ese código no es válido. Revisa que lo copiaste completo.
            </p>
          )}
          <div className="mt-4 grid gap-3">
            <Button3D onClick={load} disabled={!input.trim()}>
              Cargar progreso
            </Button3D>
            <Button3D variant="secondary" onClick={() => setPasting(false)}>
              Cancelar
            </Button3D>
          </div>
        </div>
      </Modal>
    </div>
  )
}

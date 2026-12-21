import { HintText } from './HintText'

export function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="mb-6 overflow-x-auto rounded-2xl border-2 border-[#E5E5E5] bg-[#F7F7F7] p-4 font-mono text-[15px] font-semibold leading-relaxed text-[#4B4B4B]">
      <code>
        <HintText text={code} />
      </code>
    </pre>
  )
}

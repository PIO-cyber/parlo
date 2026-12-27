import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'blue' | 'ghost' | 'gold' | 'purple'

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-[#58CC02] text-white border-[#58A700] hover:bg-[#61E002]',
  blue: 'bg-[#1CB0F6] text-white border-[#1899D6] hover:bg-[#20BDFF]',
  danger: 'bg-[#FF4B4B] text-white border-[#EA2B2B] hover:bg-[#FF5C5C]',
  gold: 'bg-[#FFC800] text-[#5C3D00] border-[#E5A500] hover:bg-[#FFD21F]',
  purple: 'bg-[#CE82FF] text-white border-[#A568CC] hover:bg-[#D898FF]',
  secondary: 'bg-white text-[#6B6B6B] border-[#E5E5E5] border-2 border-b-4 hover:bg-[#F7F7F7]',
  ghost: 'bg-transparent text-[#1CB0F6] border-transparent hover:bg-[#F0FAFF]',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  full?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function Button3D({ variant = 'primary', full, size = 'md', className = '', disabled, ...rest }: Props) {
  const sizes = { sm: 'px-4 py-2 text-sm', md: 'px-6 py-3 text-base', lg: 'px-8 py-4 text-lg' }
  const look = disabled
    ? 'bg-[#E5E5E5] text-[#AFAFAF] border-[#CFCFCF]'
    : `${VARIANTS[variant]} hover:-translate-y-0.5 active:translate-y-1 active:border-b-0 active:mb-1`
  return (
    <button
      {...rest}
      disabled={disabled}
      className={`${sizes[size]} ${full ? 'w-full' : ''} rounded-2xl border-b-4 font-extrabold uppercase tracking-wide transition-[color,background-color,transform] duration-100 select-none ${look} ${className}`}
    />
  )
}

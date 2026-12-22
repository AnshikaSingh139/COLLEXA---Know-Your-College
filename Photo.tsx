import { useState } from 'react'
import { Scene, kindOf } from './Scene'
// Shows /public/images/<src> when that real photo exists; otherwise a locally generated illustrated scene (never a broken box).
export default function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string; tone?: string }) {
  const [bad, setBad] = useState(false)
  if (bad) return <Scene kind={kindOf(src.split('/').pop() || src)} seed={src} label={alt} className={className} />
  return <img src={`/images/${src}`} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} className={`object-cover ${className}`} />
}

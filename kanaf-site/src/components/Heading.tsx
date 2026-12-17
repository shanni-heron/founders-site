import underline from '../assets/drawn/kanaf-underline.svg'

/** A hand-lettered section heading (an SVG drawing) with a short marker underline. */
export function Heading({ art, text, id, w }: { art: string; text: string; id?: string; w: number }) {
  return (
    <h2 id={id} className="flex flex-col items-center">
      <span className="sr-only">{text}</span>
      <img src={art} alt="" aria-hidden="true" className="h-auto" style={{ width: `min(${w}px, 92%)` }} />
      <img src={underline} alt="" aria-hidden="true" className="mt-1 h-[9px]" style={{ width: `min(${Math.round(w * 0.55)}px, 50%)` }} />
    </h2>
  )
}

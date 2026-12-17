import box from '../assets/drawn/checkbox.svg'
import { checklist } from '../content'

/** Hand-drawn checkboxes the visitor can tick for themselves. Nothing is sent anywhere. */
export function Checklist() {
  return (
    <ul className="mx-auto mt-5 grid max-w-[820px] gap-4">
      {checklist.map((item, i) => (
        <li key={i}>
          <label className="grid cursor-pointer grid-cols-[2.6rem_1fr] items-start gap-3 md:gap-5">
            <input type="checkbox" id={`fit-${i}`} className="peer sr-only" />
            <span className="box relative mt-[0.1em] block h-[1.9rem] w-[1.9rem]" aria-hidden="true">
              <img src={box} alt="" className="absolute inset-0 h-full w-full" />
              <svg viewBox="0 0 32 32" className="absolute -left-1 -top-2 h-[2.4rem] w-[2.4rem] overflow-visible">
                <path className="check-path" d="M6 17 C9 19 11 22 13 25 C17 16 22 9 29 3" fill="none" stroke="#1f1e1c" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span>{item}</span>
          </label>
        </li>
      ))}
    </ul>
  )
}

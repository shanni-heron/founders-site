import headlineArt from './assets/drawn/headline.svg'
import chartArt from './assets/drawn/chart.svg'
import divider1 from './assets/drawn/divider-1.svg'
import divider2 from './assets/drawn/divider-2.svg'
import isThisYou from './assets/drawn/is-this-you.svg'
import ctaWide from './assets/drawn/cta-wide.svg'
import ctaStack from './assets/drawn/cta-stack.svg'
import whatNextArt from './assets/drawn/what-next.svg'
import brandUnderline from './assets/drawn/kanaf-underline.svg'
import { Checklist } from './components/Checklist'
import { headline, launch, focus, whatNext, EXPRESS_INTEREST_URL, HERON_URL } from './content'

export default function App() {
  return (
    <div className="gutter mx-auto max-w-[1280px] pb-20 pt-6 md:pb-28 md:pt-8">
      <header className="md:pl-6">
        <p className="relative inline-block font-mono text-[13px] font-medium uppercase tracking-[0.28em] md:text-sm">
          <span className="relative">
            Wingspan
            <img src={brandUnderline} alt="" aria-hidden="true" className="absolute -bottom-2 left-[-4px] h-[9px] w-[calc(100%+8px)]" />
          </span>
          <span className="mx-3" aria-hidden="true">·</span>
          <a href={HERON_URL} className="heron-link">By Heron</a>
        </p>
      </header>

      <section className="mt-10 flex justify-center md:mt-12">
        <h1 className="w-full max-w-[860px]">
          <span className="sr-only">{headline}</span>
          <img src={headlineArt} alt="" aria-hidden="true" width={681} height={288} className="h-auto w-full" />
        </h1>
      </section>

      <img src={divider1} alt="" aria-hidden="true" className="mx-auto mt-10 w-[min(355px,70%)] md:mt-12" />

      <section className="mx-auto mt-10 grid max-w-[1160px] items-center gap-10 md:mt-14 lg:grid-cols-2 lg:gap-20">
        <p className="text-center text-[clamp(1.35rem,2.4vw,2rem)] font-bold leading-[1.3] [text-wrap:balance] lg:text-left">
          {launch.before}
          <span className="marker">{launch.name}</span>
          {launch.after}
        </p>
        <img
          src={chartArt}
          width={580}
          height={326}
          className="mx-auto h-auto w-full max-w-[540px]"
          alt="Hand-drawn chart of how much AI capability does good over time: a slow rise until today, then a widening range of possible futures. A pink arrow points into the gap with the note: your work today will help to bridge this gap."
        />
      </section>

      <p className="mx-auto mt-10 max-w-[860px] text-center text-ink-soft [text-wrap:balance] md:mt-12">{focus}</p>

      <img src={divider2} alt="" aria-hidden="true" className="mx-auto mt-8 w-[min(490px,85%)]" />

      <section aria-labelledby="is-this-you" className="mt-8">
        <h2 id="is-this-you" className="flex justify-center">
          <span className="sr-only">Is this you?</span>
          <img src={isThisYou} alt="" aria-hidden="true" width={298} height={70} className="h-auto w-[min(330px,80%)]" />
        </h2>
        <Checklist />
      </section>

      <section className="mt-12 flex flex-col items-center md:mt-14">
        <a href={EXPRESS_INTEREST_URL} className="cta-link block w-[min(820px,100%)]" aria-label="Get notified when applications open">
          <img src={ctaWide} alt="" aria-hidden="true" width={909} height={101} className="hidden h-auto w-full md:block" />
          <img src={ctaStack} alt="" aria-hidden="true" width={506} height={145} className="mx-auto h-auto w-[min(440px,100%)] md:hidden" />
        </a>
        <h2 className="mt-4">
          <span className="sr-only">What happens next?</span>
          <img src={whatNextArt} alt="" aria-hidden="true" width={315} height={52} className="h-auto w-[min(315px,80vw)]" />
        </h2>
        <p className="mt-1 text-center">{whatNext}</p>
      </section>
    </div>
  )
}

import headlineArt from './assets/drawn/headline.svg'
import chartArt from './assets/drawn/chart.svg'
import divider1 from './assets/drawn/divider-1.svg'
import divider2 from './assets/drawn/divider-2.svg'
import isThisYou from './assets/drawn/is-this-you.svg'
import ctaWide from './assets/drawn/cta-wide.svg'
import ctaStack from './assets/drawn/cta-stack.svg'
import whatNextArt from './assets/drawn/what-next.svg'
import brandUnderline from './assets/drawn/kanaf-underline.svg'
import hBuild from './assets/drawn/h-build.svg'
import hGet from './assets/drawn/h-get.svg'
import hBehind from './assets/drawn/h-behind.svg'
import hTimeline from './assets/drawn/h-timeline.svg'
import hNotThis from './assets/drawn/h-notthis.svg'
import hThis from './assets/drawn/h-this.svg'
import { Checklist } from './components/Checklist'
import { Heading } from './components/Heading'
import { Ph } from './components/Ph'
import { headline, launch, focus, whatNext, gapNote, couldBuild, differentIdea, notThisThis, youGet, behind, timeline, EXPRESS_INTEREST_URL, HERON_URL } from './content'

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

      <section className="mt-8 md:mt-10">
        <figure className="mx-auto w-full max-w-[760px]">
          <img
            src={chartArt}
            width={580}
            height={326}
            className="h-auto w-full"
            alt="Hand-drawn chart of how much AI capability does good over time: a slow rise until today, then a widening range of possible futures. A pink arrow labelled “your company” points into the gap."
          />
          <figcaption className="mx-auto mt-5 max-w-[640px] text-center text-[0.95em] leading-[1.5] text-ink-soft [text-wrap:balance]">{gapNote}</figcaption>
        </figure>
      </section>

      <section className="mt-14 flex justify-center md:mt-16">
        <h1 className="w-full max-w-[820px]">
          <span className="sr-only">{headline}</span>
          <img src={headlineArt} alt="" aria-hidden="true" width={681} height={288} className="h-auto w-full" />
        </h1>
      </section>

      <img src={divider1} alt="" aria-hidden="true" className="mx-auto mt-10 w-[min(355px,70%)] md:mt-12" />

      <section className="mx-auto mt-10 max-w-[1000px] text-center md:mt-12">
        <p className="text-[clamp(1.35rem,2.4vw,2rem)] font-bold leading-[1.3] [text-wrap:balance]">
          {launch.before}
          <span className="marker">{launch.name}</span>
          {launch.after}
        </p>
      </section>

      <p className="mx-auto mt-5 max-w-[860px] text-center text-ink-soft [text-wrap:balance]">{focus}</p>

      <img src={divider2} alt="" aria-hidden="true" className="mx-auto mt-8 w-[min(490px,85%)]" />

      <section aria-labelledby="build" className="mx-auto mt-10 max-w-[860px]">
        <Heading art={hBuild} text="What you could build" id="build" w={500} />
        <ul className="bullets mt-7 grid gap-3 md:grid-cols-2 md:gap-x-10">
          {couldBuild.map((t, i) => <li key={i}><Ph text={t} /></li>)}
        </ul>
        <p className="mt-6 text-center font-semibold">{differentIdea}</p>
      </section>

      <section aria-label="Not this, this" className="mx-auto mt-14 max-w-[960px]">
        <div className="grid grid-cols-2 gap-x-6 md:gap-x-14">
          <h3 className="flex justify-center"><span className="sr-only">Not this</span><img src={hNotThis} alt="" aria-hidden="true" className="h-auto w-[min(190px,90%)]" /></h3>
          <h3 className="flex justify-center"><span className="sr-only">This</span><img src={hThis} alt="" aria-hidden="true" className="h-auto w-[min(95px,50%)]" /></h3>
        </div>
        <ul className="mt-4">
          {notThisThis.map(([no, yes], i) => (
            <li key={i} className="vs-row grid grid-cols-2 gap-x-6 py-4 md:gap-x-14">
              <span className="not-this">{no}</span>
              <span className="this">{yes}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="get" className="mx-auto mt-16 max-w-[860px]">
        <Heading art={hGet} text="What you get" id="get" w={310} />
        <ul className="bullets mt-7 grid gap-3 md:grid-cols-2 md:gap-x-10">
          {youGet.map((t, i) => <li key={i}><Ph text={t} /></li>)}
        </ul>
      </section>

      <img src={divider1} alt="" aria-hidden="true" className="mx-auto mt-14 w-[min(355px,70%)]" />

      <section aria-labelledby="is-this-you" className="mt-8">
        <h2 id="is-this-you" className="flex justify-center">
          <span className="sr-only">Is this you?</span>
          <img src={isThisYou} alt="" aria-hidden="true" width={298} height={70} className="h-auto w-[min(330px,80%)]" />
        </h2>
        <Checklist />
      </section>

      <section aria-labelledby="behind" className="mx-auto mt-16 max-w-[860px] text-center">
        <Heading art={hBehind} text="Who’s behind this" id="behind" w={380} />
        <p className="mt-6"><Ph text={behind} /></p>
        <div className="mt-6 flex flex-wrap justify-center gap-4" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => <span key={n} className="logo-slot">[logo / photo]</span>)}
        </div>
      </section>

      <section aria-labelledby="timeline" className="mx-auto mt-16 max-w-[900px]">
        <Heading art={hTimeline} text="Timeline" id="timeline" w={190} />
        <ol className="timeline mt-8">
          {timeline.map((t, i) => (
            <li key={i}>
              <span className="dot" aria-hidden="true" />
              <span className="block font-semibold">{t.label}</span>
              <span className="block text-ink-soft"><Ph text={t.when} /></span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 flex flex-col items-center md:mt-20">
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

import { lazy, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Scene } from '../components/SceneBoundary'
import { Lines } from '../components/Reveal'
import { ArrowIcon } from '../components/Icons'
import { AssetImage } from '../components/AssetImage'
import { SocialRail } from '../components/SocialRail'
import { scrollToId } from '../lib/scroll'
import { useFinePointer, useMediaQuery, useOnScreen, useReducedMotion } from '../lib/hooks'
import { sceneState } from '../lib/sceneState'
import { profile } from '../data/profile'
import type { ScenePalette } from '../lib/theme'

const HeroScene = lazy(() => import('../components/three/HeroScene'))

export function Hero({ ready, scenePalette }: { ready: boolean; scenePalette: ScenePalette }) {
  const root = useRef<HTMLElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const fallbackChip = useRef<SVGGElement>(null)
  const fallbackCode = useRef<SVGGElement>(null)
  const fallbackNetwork = useRef<SVGGElement>(null)
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 767px)')
  const [sceneRequested, setSceneRequested] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const [portraitReady, setPortraitReady] = useState(false)
  const requestScene = useCallback(() => {
    if (!reduced && !mobile) setSceneRequested(true)
  }, [mobile, reduced])
  const visible = useOnScreen(scene, '0px', requestScene)
  const onSceneReady = useCallback(() => setSceneReady(true), [])
  const onSceneError = useCallback(() => setSceneReady(false), [])

  useEffect(() => {
    if (reduced) {
      sceneState.morph = 0
      return
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          sceneState.morph = self.progress
          const progress = self.progress
          fallbackChip.current?.setAttribute('opacity', String(Math.max(0, 1 - progress * 2)))
          fallbackCode.current?.setAttribute('opacity', String(Math.max(0, 1 - Math.abs(progress - 0.5) * 2)))
          fallbackNetwork.current?.setAttribute('opacity', String(Math.max(0, (progress - 0.5) * 2)))
        },
      })
    }, root)
    return () => { ctx.revert(); sceneState.morph = 0 }
  }, [reduced])

  return (
    <section id="home" ref={root} aria-label="Introduction" className="relative min-h-[145svh] md:min-h-[155svh]">
      <div className="sticky top-0 min-h-[100svh] overflow-hidden">
        <div aria-hidden className="grid-bg hero-grid-mask absolute inset-0 opacity-70" />
        <div className="site-container relative grid min-h-[100svh] items-center gap-3 pb-8 pt-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)_4rem] lg:gap-8 lg:py-24">
          <div className="relative z-10 mx-auto w-full max-w-2xl lg:mx-0">
            <div className="mb-6 flex items-center gap-4">
              <AssetImage
                src="/images/portrait-cutout.webp"
                alt="Anuj Singh"
                width="1254"
                height="1254"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                onLoad={() => setPortraitReady(true)}
                onError={() => setPortraitReady(true)}
                fallbackLabel=""
                className={`h-14 w-14 rounded-full border border-line bg-ink-2 object-cover object-[50%_25%] scene-fade sm:h-16 sm:w-16 ${portraitReady ? 'opacity-100' : 'opacity-0'}`}
              />
              <div>
                <p className="mono-label text-paper/80">Anuj Singh</p>
                <p className="mt-1 text-sm text-mute">ECE undergraduate · Software developer</p>
              </div>
            </div>

            <p className="mono-label mb-5 flex items-center gap-3 text-paper/80">
              <span className="h-px w-10 bg-line" />
              Engineering · Software · Applied AI
            </p>
            <h1 className="font-display text-hero font-bold uppercase leading-[0.96] tracking-tight">
              <Lines play={ready} lines={[
                <span key="first">Engineering ideas</span>,
                <span key="second">into reality</span>,
              ]} stagger={0.1} delay={0.08} />
            </h1>
            <p className="mt-7 max-w-xl text-body leading-relaxed text-paper/75">
              I build useful software with Python, APIs, data and machine learning—grounded in an electronics engineering education.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic>
                <button onClick={() => scrollToId('projects')} className="inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 font-semibold text-button-text transition-colors hover:bg-accent/90">
                  Explore projects <ArrowIcon />
                </button>
              </Magnetic>
              <Magnetic>
                <a href={`mailto:${profile.email}?subject=Resume%20request`} className="inline-flex items-center gap-3 rounded-full border border-line px-7 py-3.5 font-medium transition-colors hover:border-accent hover:text-accent">
                  Request résumé <ArrowIcon />
                </a>
              </Magnetic>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold uppercase tracking-[0.12em] text-mute">
              <span className="text-paper/90">Think in systems.</span><span className="text-mute">Build beyond limits.</span>
            </div>
          </div>

          <div ref={scene} className="relative order-last h-[24svh] min-h-[180px] w-full sm:h-[30svh] lg:order-none lg:h-[68vh] lg:min-h-[480px]">
            <div aria-hidden className="absolute inset-0">
              <div className={`absolute inset-0 scene-fade ${sceneReady && !reduced ? 'opacity-0' : 'opacity-100'}`}>
                <ChipFallback chip={fallbackChip} code={fallbackCode} network={fallbackNetwork} />
              </div>
              {sceneRequested && (
                <div className={`absolute inset-0 scene-fade ${sceneReady && !reduced ? 'opacity-100' : 'opacity-0'}`}>
                  <Scene fallback={null} onError={onSceneError}>
                    <HeroScene
                      active={ready && visible}
                      reduced={reduced}
                      colors={scenePalette}
                      pixelRatio={mobile ? 1.2 : 1.5}
                      onReady={onSceneReady}
                    />
                  </Scene>
                </div>
              )}
            </div>
          </div>
          <SocialRail />
        </div>

        <div aria-hidden className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="mono-label">Scroll</span>
          <span className="h-8 w-px bg-line" />
        </div>
      </div>
    </section>
  )
}

function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const move = (event: React.PointerEvent<HTMLSpanElement>) => {
    const element = ref.current
    if (!element || !fine || reduced) return
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    element.style.transform = `translate(${x * 7}px, ${y * 7}px)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }
  return <span ref={ref} onPointerMove={move} onPointerLeave={reset} className="inline-block transition-transform duration-300 ease-studio">{children}</span>
}

function ChipFallback({ chip, code, network }: { chip: React.RefObject<SVGGElement | null>; code: React.RefObject<SVGGElement | null>; network: React.RefObject<SVGGElement | null> }) {
  return (
    <svg viewBox="0 0 560 440" className="h-full w-full" aria-hidden="true">
      <g ref={chip} opacity="1">
        <g fill="none" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" opacity=".62" strokeWidth="2">
          <path d="M56 126h112v76h64M504 126H392v76h-64M56 314h112v-76h64M504 314H392v-76h-64" />
          <path d="M98 126v-36h-42M462 126V90h42M98 314v36h-42M462 314v36h42" />
        </g>
        <rect x="176" y="146" width="208" height="148" rx="18" fill="var(--ink-2)" stroke="var(--accent)" strokeWidth="3" />
        <rect x="222" y="184" width="116" height="72" rx="8" fill="var(--ink)" stroke="var(--accent)" strokeWidth="2" />
        <g fill="var(--accent)">
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={187 + i * 38} y="134" width="18" height="12" rx="3" />)}
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={187 + i * 38} y="294" width="18" height="12" rx="3" />)}
        </g>
        <circle cx="280" cy="220" r="13" fill="var(--accent)" opacity=".8" />
      </g>
      <g ref={code} opacity="0" fill="none" stroke="var(--accent)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7">
        <path d="M180 145 118 220l62 75M245 145l-38 150M318 145l62 75-62 75" />
        <circle cx="280" cy="220" r="5" fill="var(--paper)" stroke="none" />
      </g>
      <g ref={network} opacity="0" fill="var(--accent)" stroke="var(--mute)" strokeWidth="2">
        <path d="M280 110 190 165 150 245 220 315 320 330 405 260 370 160 280 110M190 165l180-5M150 245l170 85M220 315l150-155M280 110l-60 205M405 260l-85 70" fill="none" />
        {[[280, 110], [190, 165], [150, 245], [220, 315], [320, 330], [405, 260], [370, 160], [280, 220]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 7 ? 10 : 7} />)}
      </g>
    </svg>
  )
}

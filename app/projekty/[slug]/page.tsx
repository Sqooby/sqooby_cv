import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Blob } from '@/components/ds/Blob'
import { Button } from '@/components/ds/Button'
import { Card } from '@/components/ds/Card'
import { MediaFrame } from '@/components/ds/MediaFrame'
import { SectionHeading } from '@/components/ds/SectionHeading'
import { StatBlock } from '@/components/ds/StatBlock'
import { Tag } from '@/components/ds/Tag'
import { getProjectBySlug, projectsData } from '@/data/projects'

const palettes = ['blue', 'mint', 'lilac', 'sunset'] as const
const cardTones = ['blue', 'mint', 'lilac', 'butter', 'blush', 'paper'] as const
const statTones = ['ink', 'mint', 'butter'] as const

export const dynamicParams = false

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: `${project.title} — Michał Basznianin`,
    description: project.tagline,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const index = projectsData.findIndex((p) => p.slug === slug)
  const palette = palettes[index % palettes.length]
  const next = projectsData[(index + 1) % projectsData.length]
  // Cover is already shown above, so skip it in the gallery
  const shots = project.gallery.filter((g) => g.src !== project.image)
  const desktopShots = shots.filter((g) => g.device === 'desktop')
  const mobileShots = shots.filter((g) => g.device === 'mobile')

  const meta = [
    { label: 'Rola', value: project.role },
    { label: 'Klient', value: project.client },
    { label: 'Okres', value: project.period },
    { label: 'Platforma', value: project.platform },
  ]

  return (
    <main className="relative">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-16 pt-[136px]">
        <Blob palette={palette} size={640} opacity={0.45} className="absolute -right-48 -top-48 z-0" />
        <div className="relative z-10 mx-auto flex max-w-page flex-col items-start gap-6">
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-eyebrow uppercase text-ink-900 no-underline hover:text-lilac-500"
          >
            <ArrowLeft size={14} strokeWidth={2} />
            Wszystkie projekty
          </a>
          <span className="loop-eyebrow">{project.category}</span>
          <h1 className="max-w-[18ch] pb-[0.08em] text-display-1" style={{ fontVariationSettings: '"wdth" 118' }}>
            {project.title}
          </h1>
          <p className="max-w-[56ch] text-lead text-ink-600">{project.tagline}</p>
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<ArrowUpRight size={16} strokeWidth={2} />}
              >
                {project.liveLabel ?? 'Zobacz na żywo'}
              </Button>
            )}
            {project.githubUrl && (
              <Button
                tone="paper"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                icon={<Github size={16} strokeWidth={2} />}
              >
                GitHub
              </Button>
            )}
          </div>
        </div>
      </section>

      <div className="container-page flex flex-col gap-section pb-section">
        {/* Cover + meta */}
        <div className="flex flex-col gap-8">
          <MediaFrame
            src={project.image}
            alt={project.title}
            palette={palette}
            ratio="1822 / 967"
            className="shadow-sticker-lg"
          />
          <dl className="m-0 grid grid-cols-2 gap-px overflow-hidden rounded-card border-2 border-ink-900 bg-ink-900 shadow-sticker md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label} className="flex flex-col gap-2 bg-paper-000 p-5">
                <dt className="loop-eyebrow">{m.label}</dt>
                <dd className="m-0 font-bold text-body-sm text-ink-900">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Overview */}
        <section className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="self-start lg:sticky lg:top-32">
            <SectionHeading eyebrow="01 / O PROJEKCIE" title="Co to jest?" />
          </div>
          <div className="flex flex-col gap-5">
            {project.overview.map((p) => (
              <p key={p} className="text-body text-ink-600">
                {p}
              </p>
            ))}
          </div>
        </section>

        {project.stats && (
          <div className="grid gap-6 sm:grid-cols-3">
            {project.stats.map((s, i) => (
              <StatBlock key={s.label} value={s.value} label={s.label} tone={statTones[i % statTones.length]} />
            ))}
          </div>
        )}

        {/* Features */}
        <section className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="02 / FUNKCJE"
            title="Co zawiera"
            description="Najważniejsze moduły i funkcjonalności projektu."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {project.features.map((f, i) => (
              <Card key={f.title} tone={cardTones[i % cardTones.length]} className="flex flex-col gap-3 !p-6">
                <span className="font-mono text-eyebrow text-ink-500">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-title-3">{f.title}</h3>
                <p className="text-body-sm text-ink-600">{f.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        <section className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="03 / TECHNOLOGIE"
            title="Z czego zbudowane"
            description="Stack technologiczny użyty w projekcie."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {project.stack.map((group) => (
              <Card key={group.label} className="flex flex-col gap-4 !p-6">
                <span className="loop-eyebrow !text-ink-900">{group.label}</span>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Tag key={item} tone="paper">
                      {item}
                    </Tag>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Gallery */}
        {shots.length > 0 && (
          <section className="flex flex-col gap-12">
            <SectionHeading eyebrow="04 / GALERIA" title="Zrzuty ekranu" />
            {desktopShots.length > 0 && (
              <div className="grid gap-8 md:grid-cols-2">
                {desktopShots.map((shot, i) => (
                  <figure
                    key={shot.src}
                    className={`m-0 flex flex-col gap-3 ${i === 0 && desktopShots.length % 2 === 1 ? 'md:col-span-2' : ''}`}
                  >
                    <a
                      href={shot.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block transition-transform duration-base ease-loop hover:-translate-y-1"
                    >
                      <MediaFrame
                        src={shot.src}
                        alt={shot.alt}
                        palette={palette}
                        ratio={shot.ratio ?? '16 / 10'}
                        className="!rounded-card shadow-sticker"
                      />
                    </a>
                    {shot.caption && <figcaption className="loop-eyebrow">{shot.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            )}
            {mobileShots.length > 0 && (
              <div className="flex flex-wrap justify-center gap-8">
                {mobileShots.map((shot) => (
                  <figure key={shot.src} className="m-0 flex w-[220px] flex-col items-center gap-3 sm:w-[240px]">
                    <a
                      href={shot.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full transition-transform duration-base ease-loop hover:-translate-y-1"
                    >
                      {shot.framed ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="block w-full rounded-[24px] border-2 border-ink-900 shadow-sticker"
                        />
                      ) : (
                        <div className="overflow-hidden rounded-[32px] border-[6px] border-ink-900 bg-ink-900 shadow-sticker-lg">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={shot.src} alt={shot.alt} loading="lazy" className="block w-full rounded-[24px]" />
                        </div>
                      )}
                    </a>
                    {shot.caption && <figcaption className="loop-eyebrow text-center">{shot.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Learnings */}
        <Card tone="ink" className="flex flex-col gap-6">
          <span className="loop-eyebrow !text-paper-300">05 / CZEGO SIĘ NAUCZYŁEM</span>
          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
            {project.learnings.map((l) => (
              <li key={l} className="flex gap-3 text-body text-paper-000">
                <span className="font-mono text-butter-500">—</span>
                {l}
              </li>
            ))}
          </ul>
        </Card>

        {/* Next project */}
        <a
          href={`/projekty/${next.slug}`}
          className="group flex flex-wrap items-center justify-between gap-6 rounded-card border-2 border-ink-900 bg-paper-000 p-8 text-ink-900 no-underline shadow-sticker transition-all duration-fast ease-spring hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-sticker-lg"
        >
          <div className="flex flex-col gap-2">
            <span className="loop-eyebrow">Następny projekt</span>
            <span className="text-title-2 font-display font-black">{next.title}</span>
          </div>
          <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-ink-900 bg-butter-500 transition-transform duration-base group-hover:translate-x-1">
            <ArrowRight size={22} strokeWidth={2} />
          </span>
        </a>
      </div>

      <Footer />
    </main>
  )
}

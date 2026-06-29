import { Star } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import heroData from '@/data/hero.json'
import vector1 from '@/assets/Vector_1.svg'
import vector2 from '@/assets/Vector_2.svg'
import up_right_arrow from '@/assets/up_right.svg'
import heroPhoto from '@/assets/Images/Ishaque.png'

export default function Hero() {
  const { greeting, name, title, testimonial, stats, cta } = heroData

  return (
    <section
      id="home"
      className="relative w-full bg-white overflow-hidden flex flex-col items-center"
      style={{ height: '100svh', paddingTop: '80px' }}
    >
      {/* ── Greeting badge ── */}
      <div className="relative inline-flex items-center border border-gray-300 rounded-full px-8 py-2.5 font-medium text-dark z-10 mt-8 mb-4"
        style={{ fontSize: '1rem' }}
      >
        {greeting}
        <img src={vector1} alt="" aria-hidden="true" className="absolute -top-4 -right-4 w-6 h-6" />
      </div>

      {/* ── Headline ── */}
      <div className="relative text-center z-10 px-4 mb-6">
        <img
          src={vector2}
          alt=""
          aria-hidden="true"
          className="absolute hidden lg:block"
          style={{ width: '56px', height: '56px', left: '-36px', bottom: '-28px' }}
        />
        <h1 className="font-bold leading-snug text-dark"
            style={{ fontSize: 'clamp(1.6rem, 3.8vw, 3.6rem)' }}>
          I'm{' '}
          <span className="text-primary relative inline-block">
            {name},
            <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 10" fill="none">
              <path d="M2 7C50 2 120 9 150 5.5C180 2 240 9 298 5" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </span>
          <br />
          {title}
        </h1>
      </div>

      {/* ── Bottom: takes all remaining height, no overflow ── */}
      <div className="relative w-full flex-1 min-h-0 flex items-end justify-center overflow-hidden">

        {/* Testimonial — mid left */}
        {/* <div className="hidden lg:flex flex-col gap-1 absolute z-10 max-w-[200px]"
          style={{ left: '5%', bottom: '35%' }}
        >
          <span className="font-black text-gray-300 leading-none" style={{ fontSize: '2.5rem' }}>"</span>
          <p className="text-sm text-muted leading-relaxed -mt-1">{testimonial.quote}</p>
        </div> */}

        {/* Stats — mid right */}
        <div className="hidden lg:flex flex-col items-start absolute z-10"
          style={{ right: '5%', bottom: '37%' }}
        >
          {/* <div className="flex gap-1 mb-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="fill-primary text-primary" />
            ))}
          </div> */}
          <span className="font-bold text-dark leading-none" style={{ fontSize: '3.2rem' }}>
            {stats.years} Years
          </span>
          <div className="w-full text-center">
          <span className="text-sm font-bold text-muted mt-1">{stats.yearsLabel}</span>
          </div>
        </div>

        {/* Semicircle */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-t-full"
          style={{ width: '55vw', height: '44vw', maxWidth: '580px', maxHeight: '300px', backgroundColor: '#F0A878' }}
        />

        {/* Person photo + CTA */}
        <div className="relative z-10 flex flex-col items-center h-full justify-end">
          <img
            src={heroPhoto}
            alt={name}
            className="object-cover object-top w-auto"
            style={{ height: '100%', maxHeight: '520px', width: 'auto' }}
          />

          {/* CTA pill */}
          <div
            className="absolute z-20 flex items-center rounded-full px-1.5 py-1.5 gap-1"
            style={{
              bottom: '10%',
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(2.5px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              boxShadow: '0 0 0 1.5px rgba(255,255,255,0.35), 0 8px 32px rgba(0,0,0,0.15)',
            }}
          >
            <Button
              asChild
              variant="primary"
              size="md"
              className="rounded-full border-0 shadow-none px-8 py-3 font-semibold"
            >
              <a href={cta.primary.href} className="flex items-center gap-2">
                {cta.primary.label}
                <img src={up_right_arrow} alt="" aria-hidden="true" className="w-5 h-5" />
              </a>
            </Button>
            <a
              href={cta.secondary.href}
              className="px-7 py-3 text-sm font-semibold text-white hover:text-primary transition-colors whitespace-nowrap"
            >
              {cta.secondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

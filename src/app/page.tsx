import { SectionHeader } from '@/components/ui/SectionHeader'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function HomePage() {
  return (
    <div className='min-h-screen pt-32 pb-20'>
      {/* Hero Section */}
      <section className='px-6 lg:px-12 max-w-7xl mx-auto mb-20'>
        <div className='animate-in'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8'>
            <Sparkles className='w-4 h-4' />
            <span className='text-sm font-medium'>S-Tier God Mode Universe</span>
          </div>
        </div>

        <SectionHeader size='page' className='animate-in animate-in-delay-1 mb-6'>
          Build Beautiful Apps
          <br />
          <span className='text-muted-foreground'>At Lightning Speed</span>
        </SectionHeader>

        <p className='text-xl md:text-2xl text-muted-foreground max-w-2xl animate-in animate-in-delay-2 mb-10'>
          A production-ready Next.js 15 starter with React 19, Tailwind v4, 
          and all the S-Tier best practices baked in.
        </p>

        <div className='flex flex-wrap gap-4 animate-in animate-in-delay-3'>
          <Button size='lg'>
            Get Started
            <ArrowRight className='w-5 h-5' />
          </Button>
          <Button variant='outline' size='lg'>
            View Documentation
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className='px-6 lg:px-12 max-w-7xl mx-auto'>
        <SectionHeader size='section' className='mb-12 text-center'>
          What&apos;s Included
        </SectionHeader>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`group glass glass-hover rounded-3xl p-8 animate-in animate-in-delay-${i + 1}`}
            >
              <div className='w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300'>
                <feature.icon className='w-6 h-6 text-primary' />
              </div>
              <h3 className='text-xl font-bold mb-2'>{feature.title}</h3>
              <p className='text-muted-foreground'>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const features = [
  {
    icon: Sparkles,
    title: 'React Compiler',
    description: 'Automatic memoization, no more useMemo or useCallback needed.',
  },
  {
    icon: Sparkles,
    title: 'View Transitions',
    description: 'Native-like page transitions with zero flickering.',
  },
  {
    icon: Sparkles,
    title: 'Ghost-Glass Design',
    description: 'Beautiful glassmorphism with OKLCH colors for premium depth.',
  },
  {
    icon: Sparkles,
    title: 'LazyMotion',
    description: 'Tree-shaked Framer Motion for 50% smaller bundle.',
  },
  {
    icon: Sparkles,
    title: 'CSS Animations',
    description: 'GPU-accelerated scroll animations, no JavaScript overhead.',
  },
  {
    icon: Sparkles,
    title: 'Security Hardened',
    description: 'CSP, HSTS preload, and all security headers configured.',
  },
]

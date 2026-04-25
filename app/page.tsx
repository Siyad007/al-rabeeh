import VideoHero from '@/components/Hero/VideoHero'
import MenuSection from '@/components/Menu/MenuSection'
import LocationsSection from '@/components/Locations/LocationsSection'
import TestimonialsSection from '@/components/Testimonials/TestimonialsSection'

function SectionDivider() {
  return (
    <div className="relative py-48 lg:py-72">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-dark-900/[0.08] to-transparent" />
          <div className="w-3 h-3 rounded-full border-2 border-gold-500/40 shadow-[0_0_20px_rgba(212,165,116,0.4)]" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-dark-900/[0.08] to-transparent" />
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <main className="bg-black">
      <VideoHero />
      <SectionDivider />
      <MenuSection />
      <SectionDivider />
      <LocationsSection />
      <SectionDivider />
      <TestimonialsSection />
      <SectionDivider />
    </main>
  )
}

import Contact from '@/components/Contact'
import Hero from '@/components/Hero'

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-6">
      <section className="w-full max-w-2xl py-12">
        <Hero />
      </section>

      <section className="w-full max-w-2xl py-12 border-t mt-8">
        <Contact />
      </section>
    </div>
  )
}

export default HomePage
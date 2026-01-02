import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import WhatIDo from '@/components/WhatIDo'
import HowIWork from '@/components/HowIWork'
import Background from '@/components/Background'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <WhatIDo />
      <HowIWork />
      <Background />
      <Contact />

      <footer className="py-8 px-6 text-center text-sm text-secondary-text border-t border-gray-200">
        <p>
          &copy; {new Date().getFullYear()}{' '}
          <a
            href="https://olenaboichenko-portfolio.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            Olena Boichenko
          </a>
          . All rights reserved.
        </p>
      </footer>
    </main>
  )
}

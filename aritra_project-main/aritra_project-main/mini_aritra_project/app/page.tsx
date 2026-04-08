import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FeatureCard } from '@/components/FeatureCard';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-700 text-white py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Connecting Alumni & Students
              </h1>
              <p className="text-lg text-blue-100 leading-relaxed max-w-xl">
                Join the official network to connect, grow, and give back to the university community.
                Build meaningful relationships and advance your career through our vibrant alumni
                network.
              </p>
              <div className="flex gap-4 pt-4">
                <Link
                  href="/directory"
                  className="px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-blue-50 transition-colors"
                >
                  Join Network
                </Link>
                <Link
                  href="/directory"
                  className="px-8 py-3 border-2 border-white text-white font-bold rounded-full hover:bg-blue-700 transition-colors"
                >
                  Browse Directory
                </Link>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="bg-blue-500 bg-opacity-20 backdrop-blur rounded-2xl p-8 border border-blue-400 border-opacity-30">
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">22+</div>
                  <p className="text-blue-100 text-sm">Active Alumni</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">6</div>
                  <p className="text-blue-100 text-sm">Schools</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">2026</div>
                  <p className="text-blue-100 text-sm">Founded</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Join Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
              Why Join Our Network?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon="🤝"
                title="Networking"
                description="Connect with fellow alumni and build professional relationships that last a lifetime."
                href="/networking"
              />
              <FeatureCard
                icon="🎓"
                title="Mentorship"
                description="Get guidance from experienced alumni and help shape the future of our students."
                href="/mentorship"
              />
              <FeatureCard
                icon="💼"
                title="Career Support"
                description="Access job opportunities, internships, and career advice from our alumni community."
                href="/career-support"
              />
              <FeatureCard
                icon="📚"
                title="Events & Reunions"
                description="Stay updated on university events, reunions, and exclusive alumni gatherings."
                href="/events"
              />
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Connect?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of alumni in building meaningful relationships and advancing careers.
            </p>
            <Link
              href="/directory"
              className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-blue-50 transition-colors"
            >
              Explore the Directory
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

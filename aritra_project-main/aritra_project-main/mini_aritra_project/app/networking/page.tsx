import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function Networking() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Networking Opportunities</h1>
            <p className="text-lg text-blue-100">
              Connect with fellow alumni and build professional relationships that last a lifetime
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">🤝 Build Lasting Professional Relationships</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Our networking platform connects alumni from different schools, batches, and industries.
                Whether you're looking to expand your professional circle or find mentors, our community
                is here to help you succeed.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Connect with alumni across all K.R. Mangalam schools and batches</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Join industry-specific networking groups and communities</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Attend virtual and in-person networking events</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Share your professional journey and experiences</span>
                </li>
              </ul>
            </div>

            <div className="border-t pt-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Upcoming Networking Events</h2>
              <div className="grid gap-6">
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Spring Networking Mixer</h3>
                      <p className="text-gray-600 mb-3">
                        Join us for an evening of networking with alumni from various industries.
                      </p>
                      <p className="text-sm text-gray-500">📅 April 15, 2026 | 6:00 PM - 8:00 PM</p>
                    </div>
                    <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium whitespace-nowrap ml-4">
                      Upcoming
                    </span>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Industry Career Roundtable</h3>
                      <p className="text-gray-600 mb-3">
                        Professionals from tech, finance, and consulting share insights and career paths.
                      </p>
                      <p className="text-sm text-gray-500">📅 May 1, 2026 | 7:00 PM - 8:30 PM</p>
                    </div>
                    <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium whitespace-nowrap ml-4">
                      Upcoming
                    </span>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Alumni Success Stories</h3>
                      <p className="text-gray-600 mb-3">
                        Hear inspiring stories from alumni who've made a mark in their respective fields.
                      </p>
                      <p className="text-sm text-gray-500">📅 May 20, 2026 | 5:30 PM - 7:00 PM</p>
                    </div>
                    <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium whitespace-nowrap ml-4">
                      Upcoming
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-12 text-center">
              <p className="text-gray-600 mb-6">Ready to start networking?</p>
              <Link
                href="/directory"
                className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Explore Alumni Directory
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

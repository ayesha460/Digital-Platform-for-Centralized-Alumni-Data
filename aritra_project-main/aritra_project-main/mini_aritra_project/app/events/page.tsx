import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function Events() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Alumni Events & Reunions</h1>
            <p className="text-lg text-blue-100">
              Stay updated on university events, reunions, and exclusive alumni gatherings
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">📚 Join Our Alumni Community Events</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                We organize regular events and reunions to help alumni reconnect, celebrate their
                achievements, and build stronger bonds with the university community.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Annual alumni reunion celebrations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Networking events and mixers by batch year</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Guest lectures and speaker sessions from accomplished alumni</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>University milestone celebrations and convocations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Social activities and cultural events</span>
                </li>
              </ul>
            </div>

            <div className="border-t pt-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Upcoming Events</h2>
              <div className="space-y-6">
                <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-blue-50 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Spring Reunion 2026</h3>
                        <p className="text-gray-600 mt-1">
                          Celebrate with alumni from all batches and schools
                        </p>
                      </div>
                      <span className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium whitespace-nowrap">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">
                      Join us for our biggest reunion event of the year! Connect with classmates,
                      meet alumni from other batches, and celebrate our university's legacy.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><span className="font-semibold">📅 Date:</span> May 25-26, 2026</p>
                      <p><span className="font-semibold">📍 Location:</span> K.R. Mangalam University Campus, Delhi</p>
                      <p><span className="font-semibold">👥 Expected Attendees:</span> 500+ alumni</p>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-purple-50 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Batch 2020 Reunion</h3>
                        <p className="text-gray-600 mt-1">
                          6-year celebration and reconnection event
                        </p>
                      </div>
                      <span className="px-4 py-2 bg-purple-600 text-white rounded-full text-sm font-medium whitespace-nowrap">
                        Upcoming
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">
                      Class of 2020, it's time to celebrate 6 years since graduation! Share your
                      journey, reconnect with classmates, and celebrate your achievements.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><span className="font-semibold">📅 Date:</span> April 20, 2026</p>
                      <p><span className="font-semibold">📍 Location:</span> Hotel Grand, Delhi</p>
                      <p><span className="font-semibold">👥 Expected Attendees:</span> 150+ alumni</p>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-green-50 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Founder's Day Lecture</h3>
                        <p className="text-gray-600 mt-1">
                          Annual lecture by a distinguished alumnus
                        </p>
                      </div>
                      <span className="px-4 py-2 bg-green-600 text-white rounded-full text-sm font-medium whitespace-nowrap">
                        Upcoming
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">
                      Attend a special lecture from a renowned alumnus who will share their journey
                      and insights on success, entrepreneurship, and making a difference.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><span className="font-semibold">📅 Date:</span> June 1, 2026</p>
                      <p><span className="font-semibold">📍 Location:</span> University Auditorium</p>
                      <p><span className="font-semibold">👥 Expected Attendees:</span> 300+ alumni & students</p>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="bg-orange-50 px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Career Fair 2026</h3>
                        <p className="text-gray-600 mt-1">
                          Connect with employers and explore career opportunities
                        </p>
                      </div>
                      <span className="px-4 py-2 bg-orange-600 text-white rounded-full text-sm font-medium whitespace-nowrap">
                        Upcoming
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 mb-4">
                      Meet recruiters from leading companies and explore internship and job opportunities.
                      A great event for networking and learning about various industries.
                    </p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p><span className="font-semibold">📅 Date:</span> June 15, 2026</p>
                      <p><span className="font-semibold">📍 Location:</span> University Campus</p>
                      <p><span className="font-semibold">👥 Expected Attendees:</span> 400+ students & alumni</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Past Events</h2>
              <p className="text-gray-600 mb-6">
                Check out highlights from some of our recent successful events and reunions.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Fall Networking Mixer 2025</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    A successful event with over 200 alumni connecting across industries.
                  </p>
                  <p className="text-xs text-gray-500">November 2025</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Batch 2019 Reunion</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    A wonderful celebration with 180+ alumni from the class of 2019.
                  </p>
                  <p className="text-xs text-gray-500">September 2025</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Alumni Talk Series</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Monthly talks featuring successful alumni sharing their experiences.
                  </p>
                  <p className="text-xs text-gray-500">Monthly Event</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Summer Sports Tournament</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Annual sports event bringing together alumni for friendly competitions.
                  </p>
                  <p className="text-xs text-gray-500">July 2025</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-12 text-center">
              <p className="text-gray-600 mb-6">Don't miss out on upcoming events!</p>
              <Link
                href="/directory"
                className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Register Your Interest
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

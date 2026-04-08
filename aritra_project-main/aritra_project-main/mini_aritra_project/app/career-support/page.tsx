import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function CareerSupport() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Career Support</h1>
            <p className="text-lg text-blue-100">
              Advance your career with opportunities and resources from our alumni community
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">💼 Career Opportunities & Resources</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Our alumni network provides access to exclusive job opportunities, internships, and
                career resources to help you advance your professional journey.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Access to exclusive job postings from our alumni network</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Internship opportunities across various industries</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Resume and interview preparation resources</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Industry insights and career trend information</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">✓</span>
                  <span>Networking with professionals in your field of interest</span>
                </li>
              </ul>
            </div>

            <div className="border-t pt-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Featured Job Opportunities</h2>
              <div className="grid gap-6">
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Senior Software Engineer</h3>
                      <p className="text-gray-600">Tech Startup, Bangalore</p>
                    </div>
                    <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium whitespace-nowrap">
                      Open
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">
                    Join our growing engineering team and work on cutting-edge technologies. Experience with React and Node.js required.
                  </p>
                  <p className="text-sm text-gray-500">Posted by Aman Singh (SOET 2020)</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Product Manager Internship</h3>
                      <p className="text-gray-600">E-commerce Company, Delhi</p>
                    </div>
                    <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium whitespace-nowrap">
                      Open
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">
                    Exciting opportunity for students to learn product management in a fast-paced environment. No prior experience needed.
                  </p>
                  <p className="text-sm text-gray-500">Posted by Priya Sharma (SAED 2022)</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Business Analyst</h3>
                      <p className="text-gray-600">Consulting Firm, Noida</p>
                    </div>
                    <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium whitespace-nowrap">
                      Open
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">
                    We're looking for analytical minds to join our consulting team. Work on diverse projects across industries.
                  </p>
                  <p className="text-sm text-gray-500">Posted by Rajesh Kumar (SOMC 2019)</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Career Development Resources</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Resume Workshop</h3>
                  <p className="text-gray-600 mb-4">
                    Learn how to craft a compelling resume that stands out to recruiters.
                  </p>
                  <p className="text-sm text-gray-500">📅 April 20, 2026 | 6:00 PM</p>
                </div>

                <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Interview Preparation</h3>
                  <p className="text-gray-600 mb-4">
                    Get tips and practice for technical and behavioral interviews.
                  </p>
                  <p className="text-sm text-gray-500">📅 May 5, 2026 | 7:00 PM</p>
                </div>

                <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Salary Negotiation</h3>
                  <p className="text-gray-600 mb-4">
                    Understand how to negotiate better compensation and benefits.
                  </p>
                  <p className="text-sm text-gray-500">📅 May 12, 2026 | 6:30 PM</p>
                </div>

                <div className="bg-orange-50 rounded-lg p-6 border border-orange-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">LinkedIn Optimization</h3>
                  <p className="text-gray-600 mb-4">
                    Optimize your LinkedIn profile to attract recruiters and opportunities.
                  </p>
                  <p className="text-sm text-gray-500">📅 May 18, 2026 | 7:00 PM</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-12 text-center">
              <p className="text-gray-600 mb-6">Explore more opportunities and resources</p>
              <Link
                href="/directory"
                className="inline-block px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Connect with Alumni
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

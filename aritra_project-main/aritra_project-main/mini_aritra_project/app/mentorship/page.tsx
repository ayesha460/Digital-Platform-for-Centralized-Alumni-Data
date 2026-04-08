import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function Mentorship() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Mentorship Program</h1>
            <p className="text-lg text-blue-100">
              Learn from experienced alumni and guide the next generation of students
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">🎓 Get Guidance from Experienced Alumni</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                Our mentorship program connects students and recent graduates with experienced alumni who
                are passionate about sharing their knowledge and helping the next generation succeed in
                their careers and personal development.
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold mt-1">✓</span>
                  <span>One-on-one mentoring sessions with industry professionals</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold mt-1">✓</span>
                  <span>Career guidance and resume review from experienced mentors</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold mt-1">✓</span>
                  <span>Learn about different career paths and industries</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold mt-1">✓</span>
                  <span>Build long-lasting professional relationships</span>
                </li>
              </ul>
            </div>

            <div className="bg-purple-50 rounded-lg p-8 border border-purple-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">For Students</h3>
              <p className="text-gray-600 mb-4">
                Are you a student looking for guidance and mentorship? Here's how to get started:
              </p>
              <ol className="space-y-3 text-gray-600 list-decimal list-inside">
                <li>Create your profile in our network</li>
                <li>Browse available mentors based on your interests and career goals</li>
                <li>Send a mentorship request to an alumni who inspires you</li>
                <li>Schedule regular meetings and grow together</li>
              </ol>
            </div>

            <div className="bg-blue-50 rounded-lg p-8 border border-blue-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">For Alumni</h3>
              <p className="text-gray-600 mb-4">
                As an experienced professional, you can make a real impact by mentoring the next generation:
              </p>
              <ol className="space-y-3 text-gray-600 list-decimal list-inside">
                <li>Create or update your profile with your experience and expertise</li>
                <li>Set your availability and mentoring preferences</li>
                <li>Receive mentorship requests from interested students</li>
                <li>Share your knowledge and help shape future leaders</li>
              </ol>
            </div>

            <div className="border-t pt-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Success Stories</h2>
              <div className="grid gap-6">
                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <p className="text-gray-600 italic mb-4">
                    "My mentor helped me transition from engineering to product management. His guidance was invaluable
                    in making such a significant career change."
                  </p>
                  <p className="font-semibold text-gray-900">- Priya Sharma, SAED 2024</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <p className="text-gray-600 italic mb-4">
                    "Being a mentor has been as rewarding as being mentored. I'm proud to give back to the
                    university community and help students achieve their goals."
                  </p>
                  <p className="font-semibold text-gray-900">- Rajesh Kumar, SOMC 2020</p>
                </div>
              </div>
            </div>

            <div className="border-t pt-12 text-center">
              <p className="text-gray-600 mb-6">Ready to find your mentor or become one?</p>
              <Link
                href="/directory"
                className="inline-block px-8 py-3 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-700 transition-colors"
              >
                Explore Our Community
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

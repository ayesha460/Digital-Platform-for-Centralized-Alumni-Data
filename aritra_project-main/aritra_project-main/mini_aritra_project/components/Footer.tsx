import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">K.R. Mangalam Alumni</h3>
            <p className="text-sm text-gray-400">
              Connecting alumni and students through a vibrant network of opportunities and relationships.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/directory" className="hover:text-white transition-colors">
                  Directory
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/networking" className="hover:text-white transition-colors">
                  Networking
                </Link>
              </li>
              <li>
                <Link href="/mentorship" className="hover:text-white transition-colors">
                  Mentorship
                </Link>
              </li>
              <li>
                <Link href="/career-support" className="hover:text-white transition-colors">
                  Career Support
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <p className="text-sm text-gray-400">
              Email: alumni@krmangalam.edu
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Phone: +91-11-XXXX-XXXX
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8">
          <p className="text-sm text-gray-400 text-center">
            © 2026 K.R. Mangalam Alumni Network. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

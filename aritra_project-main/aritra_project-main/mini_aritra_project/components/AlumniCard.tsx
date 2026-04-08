import type { Alumni } from '@/data/alumni';

interface AlumniCardProps {
  alumni: Alumni;
}

export function AlumniCard({ alumni }: AlumniCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <h3 className="text-lg font-bold text-gray-900 mb-2">{alumni.name}</h3>
      <div className="space-y-2 text-sm">
        <p className="text-gray-600">
          <span className="font-medium text-gray-900">School:</span> {alumni.school}
        </p>
        <p className="text-gray-600">
          <span className="font-medium text-gray-900">Semester:</span> {alumni.semester}
        </p>
        <p className="text-gray-600 break-all">
          <span className="font-medium text-gray-900">Email:</span>{' '}
          <a href={`mailto:${alumni.email}`} className="text-blue-600 hover:underline">
            {alumni.email}
          </a>
        </p>
        <p className="text-gray-600">
          <span className="font-medium text-gray-900">Phone:</span> {alumni.phoneNo}
        </p>
      </div>
    </div>
  );
}

import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-6xl font-bold tracking-tight text-gray-900">
          Property Brochure Builder
        </h1>
        <p className="text-xl text-gray-600">
          Create stunning real estate brochures in minutes using data-driven Handlebars templates.
        </p>
        
        <div className="flex gap-4 justify-center pt-8">
          <Link 
            href="/properties/new" 
            className="px-8 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            Create New Property
          </Link>
          <Link 
            href="/properties" 
            className="px-8 py-3 rounded-lg bg-white border border-gray-300 text-gray-900 font-medium hover:bg-gray-50 transition"
          >
            Select Existing Property
          </Link>
        </div>
      </div>
    </main>
  );
}

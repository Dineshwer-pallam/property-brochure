"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Property = {
  id: string;
  title: string;
  price: number;
  address: string;
  createdAt: string;
};

export default function PropertiesListPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/properties')
      .then(res => res.json())
      .then(data => {
        setProperties(data);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between bg-white rounded-xl shadow p-6">
          <h1 className="text-2xl font-bold text-gray-900">Select a Property</h1>
          <Link href="/" className="text-sm font-medium text-blue-600 hover:text-blue-500">Back Home</Link>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          {loading ? (
            <p className="text-gray-500">Loading properties...</p>
          ) : properties.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No properties found.</p>
              <Link href="/properties/new" className="text-blue-600 font-medium hover:underline">Create your first property</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {properties.map(p => (
                <Link 
                  key={p.id} 
                  href={`/properties/${p.id}/templates`}
                  className="block p-4 border rounded-lg hover:border-blue-500 hover:shadow-md transition bg-gray-50 hover:bg-white"
                >
                  <h3 className="font-bold text-gray-900 truncate">{p.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{p.address}</p>
                  <p className="text-sm font-medium text-green-600 mt-2">${p.price.toLocaleString()}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

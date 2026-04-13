"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Template = {
  id: string;
  name: string;
  createdAt: string;
};

import { useParams } from 'next/navigation';

export default function TemplatesListPage() {
  const params = useParams();
  const propertyId = params.propertyId as string;
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/templates')
      .then(res => res.json())
      .then(data => {
        setTemplates(data);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between bg-white rounded-xl shadow p-6">
          <h1 className="text-2xl font-bold text-gray-900">Select a Base Template</h1>
          <Link href="/properties" className="text-sm font-medium text-blue-600 hover:text-blue-500">Change Property</Link>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          {loading ? (
            <p className="text-gray-500">Loading templates...</p>
          ) : templates.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No templates found.</p>
              <Link href="/editor" className="text-blue-600 font-medium hover:underline">Create a new template from scratch</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {templates.map(t => (
                <Link 
                  key={t.id} 
                  href={`/editor/${propertyId}/${t.id}`}
                  className="group block rounded-xl border border-gray-200 overflow-hidden hover:border-blue-500 hover:shadow-lg transition bg-white"
                >
                  <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center p-4">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-500">Template Preview</span>
                    </div>
                  </div>
                  <div className="p-4 border-t border-gray-100">
                    <h3 className="font-bold text-gray-900 truncate">{t.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

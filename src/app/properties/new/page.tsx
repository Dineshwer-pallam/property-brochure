"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const propertySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  propertyType: z.string().min(1, 'Type is required'),
  price: z.number().min(0, 'Price must be positive'),
  currency: z.string().default('USD'),
  bedrooms: z.number().min(0),
  bathrooms: z.number().min(0),
  area: z.number().min(0),
  areaUnit: z.string().default('sqft'),
  address: z.string().min(1, 'Address is required'),
  description: z.string().min(1, 'Description is required'),
  agentName: z.string().min(1, 'Agent name is required'),
  agentPhone: z.string().min(1, 'Agent phone is required'),
  agentEmail: z.string().optional(),
  companyName: z.string().optional()
});

export default function NewPropertyPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<z.infer<typeof propertySchema>>({
    resolver: zodResolver(propertySchema) as any,
    defaultValues: {
      currency: 'USD',
      areaUnit: 'sqft'
    }
  });

  const onSubmit = async (data: z.infer<typeof propertySchema>) => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, highlights: [] })
      });
      if (!res.ok) throw new Error('Failed to create property');
      
      const property = await res.json();
      router.push(`/properties/${property.id}/templates`);
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add Property Data</h1>
        
        {errorMsg && (
          <div className="mb-4 p-4 bg-red-50 text-red-600 rounded-lg">{errorMsg}</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input {...register('title')} type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Property Type</label>
              <select {...register('propertyType')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2">
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <input {...register('address')} type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Price (USD)</label>
              <input {...register('price', { valueAsNumber: true })} type="number" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Area (sqft)</label>
              <input {...register('area', { valueAsNumber: true })} type="number" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Bedrooms</label>
              <input {...register('bedrooms', { valueAsNumber: true })} type="number" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Bathrooms</label>
              <input {...register('bathrooms', { valueAsNumber: true })} type="number" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea {...register('description')} rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>
            
            <div className="sm:col-span-2 pt-4 border-t">
              <h3 className="text-lg font-medium">Agent Details</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Agent Name</label>
              <input {...register('agentName')} type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Agent Phone</label>
              <input {...register('agentPhone')} type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Company Name</label>
              <input {...register('companyName')} type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2" />
            </div>
          </div>

          <div className="pt-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => router.push('/')}
                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {loading ? 'Saving...' : 'Save Property'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { z } from 'zod';

const propertySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  propertyType: z.string(),
  price: z.number().min(0, 'Price must be positive'),
  currency: z.string().default('USD'),
  bedrooms: z.number().min(0),
  bathrooms: z.number().min(0),
  area: z.number().min(0),
  areaUnit: z.string().default('sqft'),
  address: z.string(),
  description: z.string(),
  highlights: z.array(z.string()).default([]),
  agentName: z.string(),
  agentPhone: z.string(),
  agentEmail: z.string().optional(),
  companyName: z.string().optional(),
  agentAddress: z.string().optional(),
  groundRent: z.string().optional(),
  serviceCharge: z.string().optional(),
  leaseYears: z.string().optional(),
  buildingInsurance: z.string().optional(),
  councilTaxBand: z.string().optional(),
  epcRating: z.string().optional(),
  rooms: z.array(z.object({
    name: z.string(),
    dimensions: z.string().optional(),
    description: z.string()
  })).default([])
});

export async function GET() {
  try {
    const properties = await prisma.property.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(properties);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch properties' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const body = propertySchema.parse(json);

    const property = await prisma.property.create({
      data: {
        ...body,
        agentEmail: body.agentEmail || '',
        companyName: body.companyName || '',
        agentAddress: body.agentAddress || '',
        groundRent: body.groundRent || '',
        serviceCharge: body.serviceCharge || '',
        leaseYears: body.leaseYears || '',
        buildingInsurance: body.buildingInsurance || '',
        councilTaxBand: body.councilTaxBand || '',
        epcRating: body.epcRating || '',
        highlights: JSON.stringify(body.highlights),
        rooms: JSON.stringify(body.rooms)
      }
    });

    return NextResponse.json(property, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: (error as any).errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to create property' }, { status: 500 });
  }
}

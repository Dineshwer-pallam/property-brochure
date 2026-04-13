import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import Handlebars from 'handlebars';
import puppeteer from 'puppeteer';

export async function POST(request: Request) {
  try {
    const { propertyId, htmlContent, cssContent } = await request.json();

    if (!propertyId || !htmlContent || !cssContent) {
      return NextResponse.json({ error: 'propertyId, htmlContent, and cssContent are required' }, { status: 400 });
    }

    const property = await prisma.property.findUnique({
      where: { id: propertyId }
    });

    if (!property) {
      return NextResponse.json({ error: 'Property not found' }, { status: 404 });
    }

    // Parse highlights and rooms back into arrays for template usage
    let parsedRooms = [];
    try {
      parsedRooms = JSON.parse(property.rooms || '[]');
    } catch(e) {}

    const parsedProperty = {
      ...property,
      highlights: JSON.parse(property.highlights || '[]'),
      rooms: parsedRooms
    };

    // Compile the HTML template with Handlebars
    const compiledTemplate = Handlebars.compile(htmlContent);
    const htmlWithData = compiledTemplate(parsedProperty);

    // Combine CSS and HTML
    const finalHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
              body { margin: 0; padding: 0; }
              ${cssContent}
          </style>
      </head>
      <body>
          ${htmlWithData}
      </body>
      </html>
    `;

    // Launch Puppeteer and generate PDF
    // Note: in a production serverless environment this might need a different puppeteer package (like @sparticuz/chromium)
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    // We set content and wait for networkidle0 so images etc have time to load
    await page.setContent(finalHtml, { waitUntil: 'networkidle0' });
    
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '0', right: '0', bottom: '0', left: '0' }
    });

    await browser.close();

    // Setup the response context for the PDF file
    const headers = new Headers();
    headers.set('Content-Type', 'application/pdf');
    headers.set('Content-Disposition', `attachment; filename="brochure-${property.id}.pdf"`);

    return new NextResponse(pdfBuffer as unknown as BodyInit, { status: 200, statusText: 'OK', headers });

  } catch (error) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}

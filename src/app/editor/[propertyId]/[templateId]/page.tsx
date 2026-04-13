"use client";

import { useEffect, useRef, useState } from 'react';
import grapesjs, { Editor } from 'grapesjs';
import webpagePlugin from 'grapesjs-preset-webpage';
import { useParams, useRouter } from 'next/navigation';

export default function BrochureEditorPage() {
  const params = useParams();
  const propertyId = params.propertyId as string;
  const templateId = params.templateId as string;
  
  const editorRef = useRef<HTMLDivElement>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let gjsEditor: Editor | null = null;
    let isMounted = true;

    // Load the base template
    fetch('/api/templates')
      .then(res => res.json())
      .then(data => {
        if (!isMounted) return;
        if (!editorRef.current) return;

        const template = data.find((t: any) => t.id === templateId);
        
        gjsEditor = grapesjs.init({
          container: editorRef.current,
          height: '100%',
          width: '100%',
          storageManager: false,
          plugins: [webpagePlugin],
        });

        // Set content after initialization to ensure plugins don't overwrite it
        if (template) {
          gjsEditor.setComponents(template.htmlContent || '');
          gjsEditor.setStyle(template.cssContent || '');
        }

        // Add Custom Real Estate Blocks
        const bm = gjsEditor.BlockManager;

        bm.add('re-rooms-loop', {
          label: 'Rooms Loop (Dynamic Array)',
          category: 'Real Estate Data',
          content: `
            <div style="column-count: 2; column-gap: 30px; width: 100%; font-family: Arial, sans-serif;">
              {{#each rooms}}
              <div style="break-inside: avoid; margin-bottom: 20px;">
                <h3 style="color: #ba2226; font-size: 16px; margin: 0 0 5px 0; font-weight: bold;">
                  {{name}} 
                  {{#if dimensions}}
                    <span style="font-size: 12px; color: #555; font-weight: normal;">({{dimensions}})</span>
                  {{/if}}
                </h3>
                <p style="font-size: 13px; line-height: 1.4; margin: 0; color: #333;">{{description}}</p>
              </div>
              {{/each}}
            </div>
          `
        });
        
        bm.add('re-title', {
          label: 'Property Title',
          category: 'Real Estate Data',
          content: '<h1 style="font-size: 36px; margin: 0 0 15px 0;">{{title}}</h1>',
        });
        
        bm.add('re-price', {
          label: 'Price Tag',
          category: 'Real Estate Data',
          content: '<div style="font-size: 28px; color: #2ecc71; font-weight: bold; margin-bottom: 20px;">${{price}}</div>',
        });

        bm.add('re-specs', {
          label: 'Specs Row',
          category: 'Real Estate Data',
           content: `
            <div style="display: flex; gap: 20px; padding: 15px 0; border-top: 1px solid #eee; border-bottom: 1px solid #eee; margin-bottom: 20px; font-family: sans-serif;">
              <div><strong>Beds:</strong> {{bedrooms}}</div>
              <div><strong>Baths:</strong> {{bathrooms}}</div>
              <div><strong>Area:</strong> {{area}} {{areaUnit}}</div>
              <div><strong>Type:</strong> {{propertyType}}</div>
            </div>
          `,
        });

        bm.add('re-agent', {
          label: 'Agent Card',
          category: 'Real Estate Data',
          content: `
            <div style="background: #f8f9fa; padding: 25px; border-radius: 12px; text-align: center; border: 1px solid #e9ecef; max-width: 300px;">
              <img src="https://placehold.co/120x120/2c3e50/ffffff?text=Agent" style="border-radius: 50%; width: 120px; height: 120px; object-fit: cover; margin-bottom: 15px; border: 3px solid #fff; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"/>
              <h3 style="margin: 0 0 5px 0; color: #2c3e50; font-size: 20px;">{{agentName}}</h3>
              <p style="margin: 0 0 5px 0; color: #7f8c8d;">{{agentPhone}}</p>
              <p style="margin: 0 0 15px 0; color: #7f8c8d;">{{agentEmail}}</p>
              <div style="font-weight: bold; color: #34495e; padding-top: 15px; border-top: 1px solid #dee2e6;">
                {{companyName}}
              </div>
            </div>
          `
        });

        bm.add('layout-2-col', {
          label: '2 Columns',
          category: 'Layout',
          content: `
            <div style="display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 20px;">
              <div style="flex: 1; min-width: 200px; padding: 10px; background: rgba(0,0,0,0.02); min-height: 50px;">Left Column</div>
              <div style="flex: 1; min-width: 200px; padding: 10px; background: rgba(0,0,0,0.02); min-height: 50px;">Right Column</div>
            </div>
          `
        });

        bm.add('layout-3-img', {
          label: 'Image Grid',
          category: 'Layout',
          content: `
            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 10px; margin-bottom: 20px; height: 400px;">
              <div style="background: url('https://placehold.co/800x600?text=Primary+Image') center/cover; border-radius: 8px;"></div>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                <div style="flex: 1; background: url('https://placehold.co/400x300?text=Image+2') center/cover; border-radius: 8px;"></div>
                <div style="flex: 1; background: url('https://placehold.co/400x300?text=Image+3') center/cover; border-radius: 8px;"></div>
              </div>
            </div>
          `
        });

        setEditor(gjsEditor);
        setLoading(false);
      });

    return () => {
      isMounted = false;
      if (gjsEditor) {
        gjsEditor.destroy();
      }
    };
  }, [templateId]);

  const handleDownloadPDF = async () => {
    if (!editor) return;
    setSaving(true);
    try {
      const htmlContent = editor.getHtml();
      const cssContent = editor.getCss();
      
      const res = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          propertyId: propertyId, 
          htmlContent, 
          cssContent 
        })
      });
      
      if (!res.ok) throw new Error('Failed to generate PDF');
      
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `brochure-${propertyId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('Error generating PDF');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <header className="h-[60px] bg-slate-900 text-white flex items-center justify-between px-6 shrink-0 relative z-50 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push(`/properties/${propertyId}/templates`)} className="text-sm text-slate-300 hover:text-white">← Back</button>
          <div className="text-xl font-bold border-l border-slate-700 pl-4 py-1">Brochure Editor</div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 overflow-x-auto max-w-lg">
            <span className="text-sm text-slate-300 shrink-0">Variables:</span>
            <code className="bg-slate-800 px-2 py-1 rounded text-xs shrink-0">{"{{title}}"}</code>
            <code className="bg-slate-800 px-2 py-1 rounded text-xs shrink-0">{"{{price}}"}</code>
            <code className="bg-slate-800 px-2 py-1 rounded text-xs shrink-0">{"{{groundRent}}"}</code>
            <code className="bg-slate-800 px-2 py-1 rounded text-xs shrink-0">{"{{epcRating}}"}</code>
            <code className="bg-slate-800 px-2 py-1 rounded text-xs shrink-0 whitespace-nowrap">{"{{#each rooms}}"}</code>
          </div>
          <button
            onClick={handleDownloadPDF}
            disabled={saving}
            className="ml-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-sm font-medium transition shadow-lg"
          >
            {saving ? 'Generating...' : 'Download PDF'}
          </button>
        </div>
      </header>
      <div className="flex flex-1 overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-white z-50 flex items-center justify-center">
            <p className="text-lg text-gray-500 animate-pulse">Loading Editor...</p>
          </div>
        )}
        <div id="gjs" ref={editorRef} className="w-full h-full" />
      </div>
    </div>
  );
}

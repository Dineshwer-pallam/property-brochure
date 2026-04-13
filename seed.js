const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Clearing existing templates...');
  await prisma.template.deleteMany();

  console.log('Seeding 5 Complex CRM Brochure Templates...');

  const templates = [
    {
      name: 'Luxury Dark (Advanced)',
      cssContent: `
        * { box-sizing: border-box; }
        body { background-color: #0f1015; margin: 0; padding: 0; color: #fff; font-family: 'Playfair Display', serif; }
        .hero { position: relative; width: 100%; height: 550px; background: url('https://placehold.co/1200x800/1a1c23/4a4e59?text=Hero+Image') center/cover; border-bottom: 4px solid #d4af37; }
        .hero-overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15,16,21,0) 0%, rgba(15,16,21,0.9) 100%); display: flex; flex-direction: column; justify-content: flex-end; padding: 50px; }
        .title { font-size: 48px; font-weight: 700; margin: 0; text-transform: uppercase; letter-spacing: 2px; }
        .price { font-size: 32px; color: #d4af37; font-family: 'Helvetica Neue', sans-serif; margin-top: 15px; font-weight: 300; }
        .specs-bar { display: flex; gap: 40px; margin-top: 30px; font-family: 'Helvetica Neue', sans-serif; color: #a0a5b1; padding-top: 20px; border-top: 1px solid rgba(212,175,55,0.3); }
        .spec-item { display: flex; flex-direction: column; gap: 5px; }
        .spec-label { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #d4af37; }
        .spec-value { font-size: 20px; color: #fff; }
        .main-content { display: flex; padding: 50px; gap: 50px; background: #15161c; }
        .left-col { flex: 2; }
        .right-col { flex: 1; }
        .section-title { font-size: 24px; color: #d4af37; border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
        .description { font-size: 16px; line-height: 1.8; color: #bbb; font-family: 'Helvetica Neue', sans-serif; text-align: justify; }
        .agent-card { background: #1a1c23; padding: 30px; border: 1px solid #333; text-align: center; border-radius: 4px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
        .agent-img { width: 100px; height: 100px; border-radius: 50%; border: 2px solid #d4af37; margin-bottom: 15px; object-fit: cover; }
        .agent-name { font-size: 20px; margin: 0 0 5px 0; color: #fff; }
        .agent-role { font-size: 12px; color: #d4af37; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 20px 0; }
        .agent-detail { font-size: 14px; color: #aaa; font-family: 'Helvetica Neue', sans-serif; margin: 5px 0; }
        .image-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 40px; }
        .grid-img { height: 200px; background: #222; border-radius: 4px; }
      `,
      htmlContent: `
        <div class="brochure">
          <div class="hero">
            <div class="hero-overlay">
              <h1 class="title">{{title}}</h1>
              <div class="price">\${{price}}</div>
              <div class="specs-bar">
                <div class="spec-item"><span class="spec-label">Bedrooms</span><span class="spec-value">{{bedrooms}}</span></div>
                <div class="spec-item"><span class="spec-label">Bathrooms</span><span class="spec-value">{{bathrooms}}</span></div>
                <div class="spec-item"><span class="spec-label">Total Area</span><span class="spec-value">{{area}} {{areaUnit}}</span></div>
              </div>
            </div>
          </div>
          <div class="main-content">
            <div class="left-col">
              <h2 class="section-title">The Property</h2>
              <p class="description">{{description}}</p>
              <div class="image-grid">
                <div class="grid-img" style="background: url('https://placehold.co/400x300/222/555') center/cover;"></div>
                <div class="grid-img" style="background: url('https://placehold.co/400x300/333/666') center/cover;"></div>
              </div>
            </div>
            <div class="right-col">
              <div class="agent-card">
                <img src="https://placehold.co/200x200/2c3e50/d4af37?text=Agent" class="agent-img" />
                <h3 class="agent-name">{{agentName}}</h3>
                <p class="agent-role">Exclusive Listing Agent</p>
                <div style="margin: 20px 0; border-top: 1px solid #333; padding-top: 20px;">
                  <p class="agent-detail">{{agentPhone}}</p>
                  <p class="agent-detail">{{agentEmail}}</p>
                </div>
                <div style="color:#d4af37; font-weight:bold; letter-spacing:1px; margin-top:20px;">{{companyName}}</div>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      name: 'Modern Minimal (Advanced)',
      cssContent: `
        * { box-sizing: border-box; }
        body { background-color: #fcfcfc; margin: 0; padding: 0; color: #2d3436; font-family: 'Inter', sans-serif; }
        .wrapper { max-width: 900px; margin: 40px auto; background: #fff; box-shadow: 0 20px 40px rgba(0,0,0,0.08); overflow: hidden; border-radius: 16px; }
        .header { display: flex; padding: 40px 50px; justify-content: space-between; align-items: flex-end; background: #fff; }
        .title { font-size: 32px; font-weight: 800; margin: 0 0 10px 0; line-height: 1.2; letter-spacing: -0.5px; }
        .address { color: #636e72; font-size: 15px; }
        .price-badge { background: #00cec9; color: #fff; padding: 10px 20px; border-radius: 30px; font-size: 24px; font-weight: 700; }
        .hero { height: 450px; background: url('https://placehold.co/1000x600/dfe6e9/636e72') center/cover; }
        .content { padding: 50px; display: flex; gap: 40px; }
        .main-col { flex: 2; }
        .side-col { flex: 1; }
        .desc { font-size: 15px; line-height: 1.8; color: #636e72; }
        .features-box { background: #f8f9fa; border-radius: 12px; padding: 30px; margin-bottom: 30px; }
        .feat-row { display: flex; justify-content: space-between; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 10px; }
        .feat-row:last-child { border: none; margin: 0; padding: 0; }
        .agent-name { font-weight: 700; font-size: 18px; margin: 0 0 5px 0;}
        .agent-contact { font-size: 14px; color: #b2bec3; margin: 0 0 5px 0;}
      `,
      htmlContent: `
        <div class="wrapper">
          <div class="header">
            <div>
              <h1 class="title">{{title}}</h1>
              <div class="address">{{address}}</div>
            </div>
            <div class="price-badge">\${{price}}</div>
          </div>
          <div class="hero"></div>
          <div class="content">
            <div class="main-col">
              <h3 style="margin-top:0; font-size:20px;">About this home</h3>
              <p class="desc">{{description}}</p>
            </div>
            <div class="side-col">
              <div class="features-box">
                <div class="feat-row"><span>Beds</span><strong>{{bedrooms}}</strong></div>
                <div class="feat-row"><span>Baths</span><strong>{{bathrooms}}</strong></div>
                <div class="feat-row"><span>Area</span><strong>{{area}} {{areaUnit}}</strong></div>
                <div class="feat-row"><span>Type</span><strong>{{propertyType}}</strong></div>
              </div>
              <div style="padding-top: 20px; border-top: 2px solid #eee;">
                <p style="font-size: 12px; text-transform: uppercase; color: #00cec9; font-weight:bold; letter-spacing:1px; margin-bottom:10px;">Listed By</p>
                <p class="agent-name">{{agentName}}</p>
                <p class="agent-contact">{{agentPhone}}</p>
                <p class="agent-contact">{{agentEmail}}</p>
                <p class="agent-contact" style="margin-top:10px; color:#2d3436; font-weight:bold;">{{companyName}}</p>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      name: 'Bold Magazine (Advanced)',
      cssContent: `
        * { box-sizing: border-box; }
        body { background-color: #fff; margin: 0; padding: 0; color: #000; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
        .page { width: 100%; min-height: 1040px; position: relative; background: #fff; display: flex; flex-direction: column; }
        .top-split { display: flex; height: 600px; }
        .split-left { flex: 1; padding: 60px; background: #e63946; color: #fff; display: flex; flex-direction: column; justify-content: center; }
        .split-right { flex: 1.5; background: url('https://placehold.co/800x1200/333/111') center/cover; }
        .title { font-size: 64px; font-weight: 900; text-transform: uppercase; margin: 0; line-height: 0.9; letter-spacing: -2px; }
        .price { font-size: 48px; font-weight: 700; margin: 30px 0; color: #fff; border-bottom: 4px solid #fff; display: inline-block; padding-bottom: 10px; }
        .bottom-section { padding: 60px; display: flex; gap: 40px; background: #f1faee; flex: 1; }
        .desc-col { flex: 2; }
        .desc { font-size: 16px; line-height: 1.8; color: #1d3557; }
        .info-col { flex: 1; border-left: 2px solid #a8dadc; padding-left: 40px; }
        .big-stat { font-size: 40px; font-weight: 900; color: #1d3557; line-height: 1; margin: 0; }
        .stat-label { font-size: 12px; text-transform: uppercase; font-weight: bold; color: #457b9d; margin-bottom: 20px; letter-spacing: 1px; }
      `,
      htmlContent: `
        <div class="page">
          <div class="top-split">
            <div class="split-left">
              <h1 class="title">{{title}}</h1>
              <div class="price">\${{price}}</div>
              <p style="font-size:18px; font-weight:bold; margin-top:20px;">{{address}}</p>
            </div>
            <div class="split-right"></div>
          </div>
          <div class="bottom-section">
            <div class="desc-col">
              <p class="desc">{{description}}</p>
            </div>
            <div class="info-col">
              <p class="big-stat">{{bedrooms}}</p>
              <p class="stat-label">Bedrooms</p>
              <p class="big-stat">{{bathrooms}}</p>
              <p class="stat-label">Bathrooms</p>
              <p class="big-stat">{{area}}</p>
              <p class="stat-label">{{areaUnit}}</p>
              
              <div style="margin-top: 50px; padding-top: 30px; border-top: 2px solid #a8dadc;">
                <p style="font-size: 16px; font-weight: bold; color: #e63946; margin:0;">{{agentName}}</p>
                <p style="font-size: 14px; margin: 5px 0 0 0;">{{agentPhone}}</p>
                <p style="font-size: 14px; font-weight: bold; margin: 15px 0 0 0;">{{companyName}}</p>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      name: 'Warm Elegant (Advanced)',
      cssContent: `
        * { box-sizing: border-box; }
        body { background-color: #f4f1ea; margin: 0; padding: 40px; color: #4a4138; font-family: 'Georgia', serif; }
        .border-wrap { border: 12px solid #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); padding: 50px; text-align: center; background: #fff; max-width: 900px; margin: 0 auto; position: relative; }
        .inner-border { border: 1px solid #dcd3c6; padding: 40px; }
        .hero { width: 100%; height: 350px; background: url('https://placehold.co/900x500/e0d6c8/4a4138') center/cover; margin-bottom: 40px; }
        .title { font-size: 42px; color: #8c7861; margin: 0 0 15px 0; font-weight: normal; font-style: italic; }
        .price { font-size: 24px; margin: 0 0 30px 0; letter-spacing: 2px; }
        .divider { width: 60px; height: 2px; background: #8c7861; margin: 0 auto 30px auto; }
        .specs { display: flex; justify-content: center; gap: 30px; font-size: 15px; color: #8c7861; margin-bottom: 40px; text-transform: uppercase; letter-spacing: 1px; }
        .desc { font-size: 16px; line-height: 2; margin: 0 auto 50px auto; max-width: 650px; text-align: justify; color: #665d53; }
        .agent { padding-top: 30px; border-top: 1px solid #eee; display: inline-block; text-align: center; }
      `,
      htmlContent: `
        <div class="border-wrap">
          <div class="inner-border">
            <h1 class="title">{{title}}</h1>
            <h2 class="price">\${{price}}</h2>
            <div class="hero"></div>
            <div class="divider"></div>
            <div class="specs">
              <span>{{bedrooms}} Beds</span>
              <span>•</span>
              <span>{{bathrooms}} Baths</span>
              <span>•</span>
              <span>{{area}} {{areaUnit}}</span>
            </div>
            <p class="desc">{{description}}</p>
            <div class="agent">
              <strong style="font-size: 18px; color: #8c7861;">{{agentName}}</strong><br>
              <span style="font-size:14px; margin-top:5px; display:inline-block;">{{agentPhone}} | {{agentEmail}}</span><br>
              <em style="margin-top:10px; display:inline-block; font-size: 14px;">{{companyName}}</em>
            </div>
          </div>
        </div>
      `
    },
    {
      name: 'Compact Professional (Advanced)',
      cssContent: `
        * { box-sizing: border-box; }
        body { background-color: #f1f5f9; margin: 0; padding: 40px; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; }
        .doc { background: #fff; max-width: 850px; margin: 0 auto; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); border-top: 10px solid #2563eb; }
        .header { display: flex; padding: 40px; justify-content: space-between; border-bottom: 1px solid #f1f5f9; }
        .title { font-size: 32px; font-weight: bold; margin: 0; color: #0f172a; }
        .price { font-size: 32px; color: #2563eb; font-weight: bold; margin: 0; }
        .main { display: flex; }
        .col-left { flex: 2; padding: 40px; border-right: 1px solid #f1f5f9; }
        .col-right { flex: 1; padding: 40px; background: #f8fafc; }
        .img-main { height: 250px; background: url('https://placehold.co/600x400/ccc/fff') center/cover; margin-bottom: 20px; border-radius: 4px; }
        .img-row { display: flex; gap: 10px; height: 120px; margin-bottom: 30px; }
        .img-sub { flex: 1; background: url('https://placehold.co/300x200/bbb/eee') center/cover; border-radius: 4px; }
        .desc { font-size: 15px; line-height: 1.7; color: #475569; }
        .specs-grid { display: flex; flex-direction: column; gap: 20px; margin-bottom: 40px; }
        .spec-item { display: flex; justify-content: space-between; border-bottom: 1px dashed #cbd5e1; padding-bottom: 5px; }
        .spec-label { font-size: 14px; color: #64748b; }
        .spec-val { font-size: 15px; font-weight: 600; color: #0f172a; }
        .agent-box { background: #fff; padding: 20px; border-radius: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
      `,
      htmlContent: `
        <div class="doc">
          <div class="header">
            <div>
              <h1 class="title">{{title}}</h1>
              <p style="margin:5px 0 0 0; color:#64748b; font-size: 16px;">{{address}}</p>
            </div>
            <div class="price">\${{price}}</div>
          </div>
          <div class="main">
            <div class="col-left">
              <div class="img-main"></div>
              <div class="img-row">
                <div class="img-sub"></div>
                <div class="img-sub"></div>
                <div class="img-sub"></div>
              </div>
              <h3 style="color:#0f172a; margin-top:0;">Property Overview</h3>
              <p class="desc">{{description}}</p>
            </div>
            <div class="col-right">
              <div class="specs-grid">
                <div class="spec-item"><span class="spec-label">Type</span><span class="spec-val">{{propertyType}}</span></div>
                <div class="spec-item"><span class="spec-label">Bedrooms</span><span class="spec-val">{{bedrooms}}</span></div>
                <div class="spec-item"><span class="spec-label">Bathrooms</span><span class="spec-val">{{bathrooms}}</span></div>
                <div class="spec-item"><span class="spec-label">Square Area</span><span class="spec-val">{{area}} {{areaUnit}}</span></div>
              </div>
              <div class="agent-box">
                <h4 style="margin:0 0 15px 0; color:#2563eb;">Contact Agent</h4>
                <div style="font-weight: bold; font-size: 16px; margin-bottom: 5px;">{{agentName}}</div>
                <div style="font-size: 14px; color: #475569; margin-bottom: 3px;">{{agentPhone}}</div>
                <div style="font-size: 14px; color: #475569; margin-bottom: 15px;">{{agentEmail}}</div>
                <div style="font-size: 13px; font-weight: bold; color: #0f172a; border-top: 1px solid #f1f5f9; padding-top: 10px;">{{companyName}}</div>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ];

  for (const t of templates) {
    await prisma.template.create({ data: t });
    console.log('Created template:', t.name);
  }

  // Ensure our property is still there or create a dummy one
  const count = await prisma.property.count();
  if (count === 0) {
    await prisma.property.create({
      data: {
        title: 'Modern Downtown Loft',
        propertyType: 'Apartment',
        price: 850000,
        currency: 'USD',
        bedrooms: 2,
        bathrooms: 2,
        area: 1500,
        areaUnit: 'sqft',
        address: 'Downtown Metro',
        description: 'Beautiful modern loft with city views.',
        highlights: JSON.stringify(['City Views', 'Rooftop']),
        agentName: 'Jane Smith',
        agentPhone: '555-9876',
        agentEmail: 'jane@example.com',
        companyName: 'Urban Real Estate',
      }
    });
  }

  console.log('Seeding finished.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

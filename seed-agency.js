const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Classic Agency (Multi-Page) template...');

  const agencyTemplate = {
    name: 'Classic Multi-Page Agency',
    cssContent: `
      * { box-sizing: border-box; }
      body { margin: 0; padding: 0; font-family: 'Arial', sans-serif; background: #e5e5e5;}
      
      /* A4 Page Definition */
      .a4-page {
        width: 210mm;
        height: 297mm;
        background: #ffffff;
        margin: 0 auto;
        position: relative;
        page-break-after: always;
        overflow: hidden;
      }
      
      @media print {
        body { background: #ffffff; margin: 0; }
        .a4-page { margin: 0; box-shadow: none; border: none; width: 100%; height: 100vh; }
      }

      /* PAGE 1: Cover */
      .cover-hero { height: 100%; width: 100%; background: url('https://placehold.co/1200x1600/ccc/fff?text=Primary+Property+Photo') center/cover; position: relative; }
      .agency-logo-box { position: absolute; bottom: 50px; right: 50px; background: #ab1a24; padding: 20px; width: 250px; text-align: center; color: #fff; font-weight: bold; border-right: 20px solid #0033a0; }
      .agency-name { font-size: 24px; text-transform: uppercase; letter-spacing: 1px; margin: 0; font-family: 'Times New Roman', serif; }

      /* PAGE 2: Details */
      .details-wrap { height: 100%; width: 100%; padding: 40px; border-left: 40px solid #ab1a24; border-bottom: 30px solid #ab1a24; display: flex; flex-direction: column; }
      .details-title { font-size: 26px; color: #111; margin: 0 0 20px 0; font-weight: normal; }
      .details-desc { font-size: 14px; line-height: 1.6; color: #333; margin-bottom: 30px; text-align: justify; }
      .details-price { text-align: center; font-size: 38px; font-weight: bold; margin: 20px 0; color: #000; }
      .viewing-info { text-align: center; color: #0033a0; font-weight: bold; margin-bottom: 40px; font-size: 15px; }
      
      .two-col-grid { display: flex; gap: 40px; flex: 1; }
      .col { flex: 1; }
      .room-header { color: #ab1a24; font-weight: bold; font-size: 16px; margin: 20px 0 5px 0; }
      .room-desc { font-size: 13px; line-height: 1.5; color: #333; margin: 0; }

      .footer-strip { position: absolute; bottom: -30px; left: -40px; right: 0; height: 30px; background: #ab1a24; display: flex; justify-content: space-around; align-items: center; color: #fff; font-size: 12px; }

      /* PAGE 3: Photo Grid */
      .grid-page { background: #ab1a24; padding: 30px; display: flex; flex-direction: column; gap: 20px; }
      .photo-grid-2x2 { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 20px; height: 100%; }
      .grid-image { background-color: #fff; background-size: cover; background-position: center; border: 2px solid #fff; }

      /* PAGE 4: Floorplan & Contact */
      .floorplan-page { display: flex; flex-direction: column; background: #fff; border-top: 40px solid #ab1a24; border-bottom: 40px solid #ab1a24; }
      .floorplan-img { flex: 1; background: url('https://placehold.co/800x600/f8f9fa/333?text=Floor+Plan') no-repeat center center; background-size: contain; margin: 40px; }
      .contact-block { background: #0033a0; color: #fff; padding: 30px 40px; display: flex; justify-content: space-between; align-items: center; }
      .disclaimer { font-size: 10px; line-height: 1.4; color: #aaa; max-width: 60%; text-align: justify; }
      .contact-details { text-align: right; }
      .contact-phone { font-size: 28px; font-weight: normal; margin: 5px 0; }
    `,
    htmlContent: `
      <!-- Page 1 -->
      <div class="a4-page">
        <div class="cover-hero">
          <div class="agency-logo-box">
            <h2 class="agency-name">{{companyName}}</h2>
          </div>
        </div>
      </div>

      <!-- Page 2 -->
      <div class="a4-page">
        <div class="details-wrap">
          <h1 class="details-title">{{title}}, {{address}}</h1>
          <p class="details-desc">{{description}} We are pleased to offer this fantastic property situated in a highly sought-after development. The accommodation boasts well-proportioned rooms and modern contemporary finishes. Allocated parking space is available.</p>
          
          <div class="details-price">Asking Price \${{price}}</div>
          
          <div class="viewing-info">
            Viewing arrangements<br>
            Viewing strictly by appointment through the agent<br>
            {{agentName}} | {{agentPhone}}
          </div>

          <div class="two-col-grid">
            <div class="col">
              <div class="room-header">The Building</div>
              <p class="room-desc">The property includes parking for one vehicle, a valuable feature allowing for easy access to surrounding amenities. This area is known for its lively atmosphere, cafes, and parks.</p>
              
              <div class="room-header">Kitchen / Lounge</div>
              <p class="room-desc">Range of wall and base units with worktops over. Cooker with hob and extractor fan. Integrated fridge/freezer and dishwasher. Tiled flooring in kitchen area. Wall mounted electric heater and access to the balcony.</p>
            </div>
            <div class="col">
              <div class="room-header">Bedroom One</div>
              <p class="room-desc">TV point. Ceiling light. Wall mounted electric heater. Fitted carpets, wooden framed UPVC windows. Access to the en-suite.</p>

              <div class="room-header">Bathroom</div>
              <p class="room-desc">Partially tiled. Bath with shower over. Low level W/C. Floating sink with mixer tap. Heated towel rail.</p>

              <div class="room-header">Externally</div>
              <p class="room-desc">Allocated Parking Space. Wrap around balcony accessed through the lounge.</p>
            </div>
          </div>
          
          <div class="footer-strip">
            <span>www.example.com</span>
            <span>www.rightmove.co.uk</span>
          </div>
        </div>
      </div>

      <!-- Page 3 -->
      <div class="a4-page grid-page">
        <div class="photo-grid-2x2">
          <div class="grid-image" style="background-image: url('https://placehold.co/600x400/ccc/777?text=Living+Area');"></div>
          <div class="grid-image" style="background-image: url('https://placehold.co/600x400/ddd/888?text=Kitchen');"></div>
          <div class="grid-image" style="background-image: url('https://placehold.co/600x400/eee/999?text=Bedroom');"></div>
          <div class="grid-image" style="background-image: url('https://placehold.co/600x400/fff/aaa?text=Bathroom');"></div>
        </div>
      </div>

      <!-- Page 4 -->
      <div class="a4-page floorplan-page">
        <div class="floorplan-img"></div>
        <div class="contact-block">
          <div class="disclaimer">
            These particulars are believed to be accurate but they are not guaranteed and do not form a contract. Neither {{companyName}} nor the vendor accept any responsibility in respect of these particulars, which are not intended to be statements or representations of fact. Any floorplans on this brochure are for illustrative purposes only and are not necessarily to scale.
          </div>
          <div class="contact-details">
            <div style="font-size: 14px;">{{address}}</div>
            <div class="contact-phone">{{agentPhone}}</div>
            <div style="font-size: 14px;">{{agentEmail}}</div>
          </div>
        </div>
      </div>
    `
  };

  try {
    const created = await prisma.template.create({ data: agencyTemplate });
    console.log('Successfully created template:', created.name);
  } catch(e) {
    console.error('Error creating template', e);
  } finally {
    await prisma.$disconnect();
  }
}

main();

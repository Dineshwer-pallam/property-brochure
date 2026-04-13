const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Master Agency Multi-Page (Matching Reference) template...');

  // Delete old ones so there's no clutter, but we don't really have to. Let's just create this one.
  const agencyTemplate = {
    name: 'Master Reference Agency Brochure',
    cssContent: `
      * { box-sizing: border-box; }
      body { margin: 0; padding: 0; font-family: Arial, sans-serif; background: #e5e5e5; }
      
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
        body { background: #ffffff; margin: 0; font-family: Arial, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact;}
        .a4-page { margin: 0; box-shadow: none; border: none; width: 100%; height: 100vh; }
      }

      .red-bg { background-color: #ba2226; color: #fff; }

      /* PAGE 1: Cover */
      .cover-hero { position: relative; height: 100%; width: 100%; }
      .hero-img { width: 100%; height: 90%; object-fit: cover; }
      .jf-logo-box { position: absolute; bottom: 85px; right: 0; width: 280px; height: 150px; background: #002366; display: flex; align-items: center; justify-content: center; border-left: 100px solid #ba2226; box-shadow: -10px 0px 30px rgba(0,0,0,0.3); }
      .jf-logo-text { color: white; font-family: "Times New Roman", serif; font-size: 32px; letter-spacing: -1px; text-transform: lowercase; }

      /* PAGE 2: Details */
      .page-wrap-red { height: 100%; width: 100%; border: 30px solid #ba2226; border-bottom: 25px solid #ba2226; padding: 40px; position: relative; display: flex; flex-direction: column; }
      .title-text { font-size: 24px; color: #000; font-weight: normal; margin: 0 0 20px 0; max-width: 95%; line-height: 1.3;}
      .desc-text { font-size: 13px; line-height: 1.4; margin-bottom: 30px; text-align: justify; }
      .asking-price { font-size: 36px; font-weight: bold; text-align: center; margin: 20px 0; }
      .viewing-box { text-align: center; color: #002366; font-weight: bold; font-size: 14px; margin-bottom: 30px; }

      .col-wrap { column-count: 2; column-gap: 30px; flex: 1; }
      .room-item { break-inside: avoid; margin-bottom: 15px; }
      .room-title { color: #ba2226; font-size: 14px; font-weight: bold; margin: 0 0 5px 0; }
      .room-desc { font-size: 12px; margin: 0; line-height: 1.3; }

      .footer-strip { position: absolute; bottom: 0; left: 0; right: 0; height: 25px; background: #ba2226; display: flex; justify-content: space-around; align-items: center; color: #fff; font-size: 13px; }

      /* PAGE 3: Additional */
      .add-info { font-size: 13px; line-height: 1.5; margin-bottom: 20px; }
      .disclaimer { font-size: 12px; text-align: justify; margin-top: 30px; }
      .footer-email { text-align: center; color: #fff; position: absolute; bottom: 0; left: 0; right: 0; background: #ba2226; padding: 10px; font-size: 16px; }

      /* PAGE 4 & 6: Photo Grid */
      .grid-page-red { background: #ba2226; padding: 40px; height: 100%; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 20px; }
      .grid-photo { background-color: #fff; width: 100%; height: 100%; object-fit: cover; }

      /* PAGE 5: Floorplan */
      .floorplan-wrap { height: 100%; border-top: 60px solid #ba2226; display: flex; flex-direction: column; background: #fff;}
      .floorplan-img { flex: 1; object-fit: contain; margin: 20px; max-height: calc(100% - 150px);}
      .contact-footer { background: #002366; color: #fff; padding: 20px 40px; display: flex; justify-content: space-between; align-items: center; height: 150px;}
      .legal-small { font-size: 9px; line-height: 1.3; max-width: 60%; color: #ccc;}
      .contact-big { text-align: right; }
      .contact-phone-big { font-size: 26px; }
    `,
    htmlContent: `
      <!-- Page 1: Cover -->
      <div class="a4-page">
        <div class="cover-hero">
          <img src="http://localhost:3000/images/living_room.png" class="hero-img" />
          <div class="jf-logo-box">
            <span class="jf-logo-text">{{companyName}}</span>
          </div>
        </div>
      </div>

      <!-- Page 2: Details -->
      <div class="a4-page">
        <div class="page-wrap-red">
          <h1 class="title-text">{{title}}, {{address}}</h1>
          <p class="desc-text">{{description}}</p>
          <div class="asking-price">Asking Price \${{price}}</div>
          
          <div class="viewing-box">
            Viewing arrangements<br>
            Viewing strictly by appointment through the agent<br>
            {{agentAddress}} {{agentPhone}}
          </div>

          <div class="col-wrap">
            {{#each rooms}}
            <div class="room-item">
              <div class="room-title">{{name}} {{#if dimensions}}<span style="font-size:11px; font-weight:normal; color:#666;">({{dimensions}})</span>{{/if}}</div>
              <p class="room-desc">{{description}}</p>
            </div>
            {{/each}}
          </div>
          
          <div class="footer-strip">
            <span>www.example.com</span>
            <span>www.rightmove.co.uk</span>
          </div>
        </div>
      </div>

      <!-- Page 3: Additional & Disclaimer -->
      <div class="a4-page">
        <div style="padding: 40px;">
          <div class="room-title" style="font-size:16px;">Additional Information</div>
          <div class="add-info">
            Ground rent - £{{groundRent}}<br>
            Lease - {{leaseYears}}<br>
            Service charges - £{{serviceCharge}}<br>
            Building Insurance - £{{buildingInsurance}}<br>
            Council Tax Band {{councilTaxBand}}<br>
            EPC Rating - {{epcRating}}<br>
            Managing Agent - {{agentName}}
          </div>

          <div class="room-title" style="font-size:16px; margin-top:40px;">Agents Notes</div>
          <div class="add-info">To be able to purchase a property in the United Kingdom all agents have a legal requirement to conduct Identity checks on all customers involved in the transaction to fulfil their obligations under Anti Money Laundering regulations.</div>

          <div class="room-title" style="font-size:16px; margin-top:40px;">Disclaimer</div>
          <div class="disclaimer">IMPORTANT NOTE TO PURCHASERS: The lease, ground rent and service charges should all be checked via the solicitors for clarification. We endeavour to make our sales particulars accurate and reliable, however, they do not constitute or form part of an offer or any contract and none is to be relied upon as statements of representation or fact. The services, systems and appliances listed in this specification have not been tested by us and no guarantee as to their operating ability or efficiency is given. All measurements have been taken as guide to prospective buyers only, and are not precise.</div>
        </div>
        <div class="footer-email">
          Email: {{agentEmail}}
        </div>
      </div>

      <!-- Page 4: Photo Grid -->
      <div class="a4-page">
        <div class="grid-page-red">
           <img src="http://localhost:3000/images/living_room.png" class="grid-photo" />
           <img src="http://localhost:3000/images/kitchen.png" class="grid-photo" />
           <img src="http://localhost:3000/images/bedroom.png" class="grid-photo" />
           <img src="http://localhost:3000/images/living_room.png" class="grid-photo" />
        </div>
      </div>

      <!-- Page 5: Floorplan -->
      <div class="a4-page">
        <div class="floorplan-wrap">
          <img src="http://localhost:3000/images/floorplan.png" class="floorplan-img" />
          <div class="contact-footer">
            <div class="legal-small">
              These particulars are believed to be accurate but they are not guaranteed and do not form a contract. Neither {{companyName}} nor the vendor or lessor accept any responsibility in respect of these particulars, which are not intended to be statements or representations of fact... Any floorplans on this brochure are for illustrative purposes only and are not necessarily to scale.<br><br>
              Offices at: Chorlton, Didsbury, Disley, Hale, Glossop, Macclesfield, Manchester Deansgate
            </div>
            <div class="contact-big">
              <div>{{agentAddress}}</div>
              <div class="contact-phone-big">{{agentPhone}}</div>
              <div>{{agentEmail}}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Page 6: Photo Grid -->
      <div class="a4-page">
        <div class="grid-page-red">
           <img src="http://localhost:3000/images/bathroom.png" class="grid-photo" />
           <img src="http://localhost:3000/images/bedroom.png" class="grid-photo" />
           <img src="http://localhost:3000/images/bathroom.png" class="grid-photo" />
           <img src="http://localhost:3000/images/kitchen.png" class="grid-photo" />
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

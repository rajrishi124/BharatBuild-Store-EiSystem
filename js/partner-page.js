/* =====================================================================
   BharatBuild Store — Standalone Partner Page Logic
   ==================================================================== */

'use strict';

const PARTNERS_DATA = {
  "Carpenter": {
    icon: "👷",
    displayName: "👷 Carpenter",
    profiles: [
      {
        name: "Rajesh Sharma",
        specialty: "Modular Kitchens & Cabinetry",
        exp: "10+ Years",
        phone: "+91 98765 43210",
        email: "rajesh.woodworks@gmail.com",
        skills: "Specializes in custom high-finish wood cabinetry, modern modular kitchen installations, and wardrobe systems."
      },
      {
        name: "Amit Vishwakarma",
        specialty: "Furniture Repair & Flooring",
        exp: "6 Years",
        phone: "+91 87654 32109",
        email: "amit.carpenters@gmail.com",
        skills: "Experienced in solid wood furniture repairs, laminate wood flooring installation, door framing, and general joinery."
      }
    ]
  },
  "Plumber": {
    icon: "🔧",
    displayName: "🔧 Plumber",
    profiles: [
      {
        name: "Sunil Kumar",
        specialty: "Sanitary Fittings & Fault Repair",
        exp: "8 Years",
        phone: "+91 76543 21098",
        email: "sunil.plumb@gmail.com",
        skills: "Expertise in luxury bathroom fittings, pipe leak detection, water pump installations, and household drainage systems."
      },
      {
        name: "Vijay Prasad",
        specialty: "Commercial Piping & Plumbing",
        exp: "12 Years",
        phone: "+91 65432 10987",
        email: "vijay.pipes@gmail.com",
        skills: "Specializes in high-pressure commercial piping, water heating system setups, and multi-story building drainage blueprints."
      }
    ]
  },
  "Electrician": {
    icon: "⚡",
    displayName: "⚡ Electrician",
    profiles: [
      {
        name: "Ramesh Yadav",
        specialty: "Home Wiring & Smart Switches",
        exp: "9 Years",
        phone: "+91 95432 10987",
        email: "ramesh.power@gmail.com",
        skills: "Certified wireman for full house conduit installations, inverter/UPS connections, and smart home automation wiring."
      },
      {
        name: "Anil Roy",
        specialty: "Appliance Repairs & Fault Finding",
        exp: "5 Years",
        phone: "+91 85432 10986",
        email: "anil.yadav@gmail.com",
        skills: "Specialist in identifying short circuits, DB board distribution, AC wiring, and outdoor lighting installations."
      }
    ]
  },
  "Interior Designer": {
    icon: "🎨",
    displayName: "🎨 Interior Designer",
    profiles: [
      {
        name: "Neha Sen",
        specialty: "Minimalist Residential Space",
        exp: "7 Years",
        phone: "+91 75432 10985",
        email: "neha.design@gmail.com",
        skills: "Expert in spatial planning, modern lighting design, material selection, color consultation, and modular layouts."
      },
      {
        name: "Vikram Malhotra",
        specialty: "Commercial Space Consultant",
        exp: "11 Years",
        phone: "+91 65432 10984",
        email: "vikram.spaces@gmail.com",
        skills: "Specializes in modern ergonomic office spaces, retail outlet layouts, false ceilings, and acoustic partitions."
      }
    ]
  },
  "Mason": {
    icon: "🧱",
    displayName: "🧱 Mason / Bricklayer",
    profiles: [
      {
        name: "Ram Lal",
        specialty: "Structural Concrete & Bricks",
        exp: "15 Years",
        phone: "+91 94321 09876",
        email: "ramlal.masons@gmail.com",
        skills: "Highly experienced in brickwork, concrete column casting, plastering, structural foundations, and load-bearing walls."
      },
      {
        name: "Gopal Singh",
        specialty: "Flooring, Granite & Tiles",
        exp: "8 Years",
        phone: "+91 84321 09875",
        email: "gopal.stone@gmail.com",
        skills: "Specializes in luxury marble flooring installation, granite kitchen counters, bathroom tiling, and wall stone cladding."
      }
    ]
  },
  "Architect": {
    icon: "🏠",
    displayName: "🏠 Architect",
    profiles: [
      {
        name: "Ar. Shalini Mehta",
        specialty: "Residential Layouts & Vaastu",
        exp: "10 Years",
        phone: "+91 74321 09874",
        email: "shalini.arch@gmail.com",
        skills: "B.Arch registered designer. Expertise in villa designs, municipal drawings approval, structure calculation, and Vaastu layouts."
      },
      {
        name: "Ar. Rohan Kapoor",
        specialty: "Sustainable & Steel Buildings",
        exp: "6 Years",
        phone: "+91 64321 09873",
        email: "rohan.greenarch@gmail.com",
        skills: "M.Arch Green Architect. Expert in eco-friendly building designs, structural steel planning, and modern energy-efficient layouts."
      }
    ]
  },
  "Glass & Aluminium": {
    icon: "🪟",
    displayName: "🪟 Glass & Aluminium Contractor",
    profiles: [
      {
        name: "Mohammad Tariq",
        specialty: "Sliding Windows & Facades",
        exp: "9 Years",
        phone: "+91 93210 98765",
        email: "tariq.glass@gmail.com",
        skills: "Specializes in soundproof double-glazed sliding windows, structural glass facades, and glass shower cabins."
      },
      {
        name: "Karan Johar",
        specialty: "UPVC Frames & Partition Grids",
        exp: "7 Years",
        phone: "+91 83210 98764",
        email: "karan.glaze@gmail.com",
        skills: "Experienced in UPVC window installations, metal-reinforced partition grids, and aluminium grid ceiling frameworks."
      }
    ]
  },
  "Painter": {
    icon: "🖌️",
    displayName: "🖌️ Painter",
    profiles: [
      {
        name: "Deepak Raj",
        specialty: "Decorative Textures & Polishing",
        exp: "8 Years",
        phone: "+91 73210 98763",
        email: "deepak.paints@gmail.com",
        skills: "Master in texture paints, stencil design application, luxury royal finishes, and wooden furniture melamine polishing."
      },
      {
        name: "Sanjay Gupta",
        specialty: "Exterior Waterproof Coatings",
        exp: "12 Years",
        phone: "+91 63210 98762",
        email: "sanjay.paintworks@gmail.com",
        skills: "Specializes in waterproofing treatments, exterior wall weathercoat application, damp-proofing, and high-rise painting."
      }
    ]
  },
  "Steel Fabrication": {
    icon: "🔩",
    displayName: "🔩 Steel & Fabrication Contractor",
    profiles: [
      {
        name: "Baldev Singh",
        specialty: "Gates, Grills & Steel Trusses",
        exp: "14 Years",
        phone: "+91 92109 87654",
        email: "baldev.steel@gmail.com",
        skills: "Expertise in MS main gates, SS stair railings, balcony safety grills, and factory steel structural shed fabrication."
      },
      {
        name: "Prem Kumar",
        specialty: "Designer Metal Safety Grills",
        exp: "8 Years",
        phone: "+91 82109 87653",
        email: "prem.grillworks@gmail.com",
        skills: "Specializes in ornamental window grills, designer sheet fabrication, custom metal gates, and safety doors."
      }
    ]
  },
  "Landscaping": {
    icon: "🌳",
    displayName: "🌳 Landscaping & Garden Designer",
    profiles: [
      {
        name: "Meera Nair",
        specialty: "Terrace Gardens & Lawn Setup",
        exp: "7 Years",
        phone: "+91 72109 87652",
        email: "meera.garden@gmail.com",
        skills: "Specialist in roof garden setups, artificial lawns, vertical green walls, drip irrigation layouts, and plant curation."
      },
      {
        name: "Rajesh Pillai",
        specialty: "Pavers & Garden Features",
        exp: "10 Years",
        phone: "+91 62109 87651",
        email: "rajesh.green@gmail.com",
        skills: "Expertise in paving stones patterns layout, garden water fountains design, stone pathways design, and exterior garden lights."
      }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const sidebarEl = document.getElementById('partner-categories-list');
  const gridEl = document.getElementById('partner-profiles-grid');
  const titleEl = document.getElementById('current-trade-title');

  let activeTrade = 'Carpenter';

  // Render Sidebar buttons
  function renderSidebar() {
    sidebarEl.innerHTML = Object.keys(PARTNERS_DATA).map(key => {
      const p = PARTNERS_DATA[key];
      return `
        <li>
          <button class="partner-cat-btn ${key === activeTrade ? 'active' : ''}" data-trade="${key}">
            ${p.displayName}
          </button>
        </li>`;
    }).join('');

    // Bind sidebar clicks
    sidebarEl.querySelectorAll('.partner-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const selectedTrade = btn.getAttribute('data-trade');
        window.location.hash = selectedTrade;
      });
    });
  }

  // Render Profiles for the active trade
  function renderProfiles() {
    const tradeData = PARTNERS_DATA[activeTrade];
    if (!tradeData) return;

    titleEl.innerHTML = `${tradeData.displayName}`;

    gridEl.innerHTML = tradeData.profiles.map(p => `
      <div class="partner-card">
        <div class="partner-card-header">
          <div>
            <span class="partner-name">${p.name}</span>
            <div class="partner-specialty">${p.specialty}</div>
          </div>
          <span class="partner-exp-badge">${p.exp} Exp</span>
        </div>
        <ul class="partner-details-list">
          <li>
            <span>📞</span>
            <a href="tel:${p.phone.replace(/\s+/g, '')}">${p.phone}</a>
          </li>
          <li>
            <span>✉️</span>
            <a href="mailto:${p.email}">${p.email}</a>
          </li>
          <li>
            <div class="partner-status">
              <span class="partner-status-dot"></span>
              <span>Available for projects</span>
            </div>
          </li>
        </ul>
        <div class="partner-skills">
          ${p.skills}
        </div>
      </div>`).join('');
  }

  // Handle URL hashes to select trades
  function handleHash() {
    const hash = (window.location.hash || '#Carpenter').replace('#', '').trim();
    
    // Normalize hash back to data keys
    const decodedHash = decodeURIComponent(hash);
    if (PARTNERS_DATA[decodedHash]) {
      activeTrade = decodedHash;
    } else {
      activeTrade = 'Carpenter';
    }

    renderSidebar();
    renderProfiles();
  }

  // Listen to hash changes
  window.addEventListener('hashchange', handleHash);
  
  // Initial run
  handleHash();
});

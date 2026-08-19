/* =====================================================================
   BharatBuild Store — Shared Product Data
   ===================================================================== */

'use strict';

const PRODUCTS_DATA = {
  Cement: [
    {
      _id: 'cem1',
      title: 'UltraTech OPC 53 Grade',
      desc: 'Premium Portland Ordinary Portland Cement (OPC) 53 Grade for high-strength structural concrete. Ideal for foundations, columns, slabs and beams requiring maximum compressive strength.',
      retailPrice: 420,
      offerPrice: 380,
      imageUrl: 'images/cement/ce1.jpg',
      inStock: true,
      category: 'Cement'
    },
    {
      _id: 'cem2',
      title: 'ACC Gold OPC 43',
      desc: 'ACC Gold Portland Cement 43 Grade with superior workability and setting properties. Best suited for general construction, plastering, and masonry work.',
      retailPrice: 390,
      offerPrice: null,
      imageUrl: 'images/cement/ce3.jpeg',
      inStock: true,
      category: 'Cement'
    },
    {
      _id: 'cem3',
      title: 'Ambuja Cement Plus',
      desc: 'Ambuja Plus offers superior strength and long-term durability. Its unique formulation provides excellent resistance to sulphate attack and adverse weather conditions.',
      retailPrice: 410,
      offerPrice: 375,
      imageUrl: 'images/cement/ce2.jpg',
      inStock: true,
      category: 'Cement'
    },
    {
      _id: 'cem4',
      title: 'Shree Ultra PPC',
      desc: 'Portland Pozzolana Cement for durability in aggressive environments. Ideal for bridges, dams, water retaining structures and marine construction.',
      retailPrice: 400,
      offerPrice: null,
      imageUrl: 'images/cement/ce4.jpg',
      inStock: false,
      category: 'Cement'
    }
  ],
  TMT: [
    {
      _id: 'tmt1',
      title: 'TATA Tiscon Fe550D 10mm',
      desc: 'TATA Tiscon Fe-550D grade TMT bars 10mm diameter. Earthquake-resistant with superior ductility, higher yield strength and excellent bendability for complex structures.',
      retailPrice: 5800,
      offerPrice: 5500,
      imageUrl: 'images/tmt/tmt1.jpg',
      inStock: true,
      category: 'TMT'
    },
    {
      _id: 'tmt2',
      title: 'Kamdhenu TMT Fe500 12mm',
      desc: 'Kamdhenu TMT Fe500 grade 12mm diameter bars. High tensile strength with excellent corrosion resistance. Trusted by contractors across Bihar for over a decade.',
      retailPrice: 5600,
      offerPrice: null,
      imageUrl: 'images/tmt/tmt2.jpeg',
      inStock: true,
      category: 'TMT'
    },
    {
      _id: 'tmt3',
      title: 'Jindal Panther 16mm',
      desc: 'Jindal Panther 16mm TMT bars are known for high yield strength and uniform rib pattern for superior bonding with concrete. CRS grade available for coastal zones.',
      retailPrice: 5900,
      offerPrice: 5650,
      imageUrl: 'images/tmt/tmt3.jpeg',
      inStock: true,
      category: 'TMT'
    },
    {
      _id: 'tmt4',
      title: 'SAIL TMT Fe415 8mm',
      desc: 'SAIL TMT 8mm Fe415 grade bars manufactured by Steel Authority of India. Ideal for small-scale residential construction and column reinforcement work.',
      retailPrice: 5400,
      offerPrice: null,
      imageUrl: 'images/tmt/tmt4.jpeg',
      inStock: false,
      category: 'TMT'
    }
  ],
  Sand: [
    {
      _id: 'snd1',
      title: 'Fine River Sand (M-Sand)',
      desc: 'Premium fine-grade river sand with consistent granularity and cleanliness. Perfect for plastering, flooring, tile-work and concrete mixing for structural applications.',
      retailPrice: 4500,
      offerPrice: 4200,
      imageUrl: 'images/sand/sand1.jpg',
      inStock: true,
      category: 'Sand'
    },
    {
      _id: 'snd2',
      title: 'Coarse Construction Sand',
      desc: 'Washed and graded coarse sand ideal for foundation work, heavy-duty concrete production and masonry. Sourced from certified river beds for quality assurance.',
      retailPrice: 4200,
      offerPrice: null,
      imageUrl: 'images/sand/sand2.jpeg',
      inStock: true,
      category: 'Sand'
    },
    {
      _id: 'snd3',
      title: 'Plaster Sand (P-Sand)',
      desc: 'Ultra-fine plaster sand with excellent binding properties and zero silt content. Delivers smooth, crack-free wall finishes for premium interior and exterior plastering.',
      retailPrice: 4800,
      offerPrice: 4400,
      imageUrl: 'images/sand/sand3.jpeg',
      inStock: true,
      category: 'Sand'
    }
  ],
  Stone: [
    {
      _id: 'stn1',
      title: 'Crushed Granite 20mm',
      desc: 'Machine-crushed granite aggregate 20mm grade for high-strength concrete production. Superior durability and angular shape ensures excellent interlocking with cement paste.',
      retailPrice: 3800,
      offerPrice: 3500,
      imageUrl: 'images/stone/stone1.jpeg',
      inStock: true,
      category: 'Stone'
    },
    {
      _id: 'stn2',
      title: 'Stone Chips 10mm',
      desc: 'Fine 10mm stone chips for plastering aggregates, decorative concrete finishes and garden paths. Consistent shape and size for predictable concrete mix design.',
      retailPrice: 3500,
      offerPrice: null,
      imageUrl: 'images/stone/stone2.jpeg',
      inStock: true,
      category: 'Stone'
    },
    {
      _id: 'stn3',
      title: 'Quartzite Ballast',
      desc: 'High-quality quartzite ballast for road base layers, railway bed stabilization and heavy construction foundations. Excellent load-bearing capacity and weather resistance.',
      retailPrice: 4000,
      offerPrice: 3700,
      imageUrl: 'images/stone/stone3.jpeg',
      inStock: false,
      category: 'Stone'
    }
  ],
  Bricks: [
    {
      _id: 'brk1',
      title: 'Red Clay Bricks (Standard)',
      desc: 'Premium red clay bricks with high compressive strength and consistent dimensions. Ideal for load-bearing walls, partition walls and any structural masonry application.',
      retailPrice: 7500,
      offerPrice: 7000,
      imageUrl: 'images/bricks/brick1.jpeg',
      inStock: true,
      category: 'Bricks'
    },
    {
      _id: 'brk2',
      title: 'Fly Ash Bricks',
      desc: 'Eco-friendly fly ash bricks with uniform size and smooth surface finish. Lightweight, energy-efficient alternative to clay bricks with superior water resistance.',
      retailPrice: 6500,
      offerPrice: null,
      imageUrl: 'images/bricks/brick2.jpeg',
      inStock: true,
      category: 'Bricks'
    },
    {
      _id: 'brk3',
      title: 'AAC Blocks 600x200x150mm',
      desc: 'Autoclaved Aerated Concrete blocks for modern lightweight construction. Provides excellent thermal insulation, acoustic performance and fire resistance for premium builds.',
      retailPrice: 9000,
      offerPrice: 8200,
      imageUrl: 'images/bricks/brick3.jpeg',
      inStock: true,
      category: 'Bricks'
    },
    {
      _id: 'brk4',
      title: 'Wire Cut Bricks',
      desc: 'Machine-manufactured wire-cut bricks with precise dimensions and high density. Superior for premium masonry work where exact sizing and uniform appearance is required.',
      retailPrice: 8000,
      offerPrice: null,
      imageUrl: 'images/bricks/brick4.jpeg',
      inStock: false,
      category: 'Bricks'
    }
  ],
  Accessories: [
    {
      _id: 'acc1',
      title: 'Dr. Fixit Waterproof Compound',
      desc: 'Integral waterproofing compound for concrete and mortar mixes. Provides robust protection against water ingress in rooftops, basements, bathrooms and water tanks.',
      retailPrice: 350,
      offerPrice: 310,
      imageUrl: 'images/accessories/acc1.jpeg',
      inStock: true,
      category: 'Accessories'
    },
    {
      _id: 'acc2',
      title: 'Binding Wire (GI Wire)',
      desc: 'Galvanized iron binding wire for tying TMT rebars in reinforcement cages. High tensile strength, rust-resistant coating ensures reliable holding throughout construction.',
      retailPrice: 85,
      offerPrice: null,
      imageUrl: 'images/accessories/acc2.jpeg',
      inStock: true,
      category: 'Accessories'
    },
    {
      _id: 'acc3',
      title: 'Construction Nails (1kg)',
      desc: 'Mild steel wire nails for formwork shuttering and general site carpentry. Available in multiple sizes. Bright finish for smooth driving and secure holding.',
      retailPrice: 95,
      offerPrice: 80,
      imageUrl: 'images/accessories/acc3.jpg',
      inStock: true,
      category: 'Accessories'
    },
    {
      _id: 'acc4',
      title: 'PVC Conduit Pipe (1m)',
      desc: 'Rigid PVC conduit pipes for embedded electrical wiring channels in construction. Fire-retardant, UV-stabilized and impact-resistant for long-term reliability.',
      retailPrice: 45,
      offerPrice: null,
      imageUrl: 'images/accessories/acc4.jpeg',
      inStock: true,
      category: 'Accessories'
    }
  ],
  Paint: [
    {
      _id: 'pnt1',
      title: 'Asian Paints Apex Ultima (20L)',
      desc: 'Premium exterior emulsion paint with advanced anti-algal formula and dirt pick-up resistance. Provides rich sheen finish and long-lasting protection against extreme weather.',
      retailPrice: 6400,
      offerPrice: 5999,
      imageUrl: 'images/paint/paint1.jpeg',
      inStock: true,
      category: 'Paint'
    },
    {
      _id: 'pnt2',
      title: 'Berger Easy Clean Luxury Interior (20L)',
      desc: 'Highly washable luxury interior emulsion with Cross-Link technology. Allows easy removal of tough household stains like ink, crayon, and grease without damaging the paint film.',
      retailPrice: 5800,
      offerPrice: null,
      imageUrl: 'images/paint/paint2.jpg',
      inStock: true,
      category: 'Paint'
    },
    {
      _id: 'pnt3',
      title: 'Nerolac Impressions Eco Clean (20L)',
      desc: 'Ultra-premium interior emulsion offering high sheen and excellent washability. Low VOC and low odor formulation for a healthy, eco-friendly home environment.',
      retailPrice: 6200,
      offerPrice: 5750,
      imageUrl: 'images/paint/paint3.jpeg',
      inStock: true,
      category: 'Paint'
    },
    {
      _id: 'pnt4',
      title: 'Dulux Velvet Touch Pearl Glo (20L)',
      desc: 'Super luxury interior wall paint that gives your walls a soft, glowing pearl-like finish. Extremely smooth velvet texture with high stain resistance.',
      retailPrice: 7200,
      offerPrice: 6800,
      imageUrl: 'images/paint/paint4.jpg',
      inStock: true,
      category: 'Paint'
    },
    {
      _id: 'pnt5',
      title: 'Asian Paints TruCare Acrylic Wall Primer (20L)',
      desc: 'Superior quality water-based wall primer for interior and exterior application. Promotes excellent adhesion and enhances the coverage and longevity of topcoat emulsions.',
      retailPrice: 2400,
      offerPrice: 2150,
      imageUrl: 'images/paint/paint5.jpeg',
      inStock: false,
      category: 'Paint'
    }
  ]
};

const UNIT_MAP = {
  Cement: 'bag',
  TMT: 'quintal',
  Sand: 'tractor',
  Stone: 'tractor',
  Bricks: 'tractor',
  Accessories: 'unit',
  Paint: 'bucket'
};

function findProduct(id) {
  for (const cat of Object.values(PRODUCTS_DATA)) {
    const p = cat.find(item => item._id === id);
    if (p) return p;
  }
  return null;
}

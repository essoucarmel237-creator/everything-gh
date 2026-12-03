const PRODUCTS = [
  {
    id: 1,
    name: "Besowa Barrier Serum",
    category: "Skincare",
    price: 100,
    hue: 345,
    featured: true,
    image: "serum.jpg",
    description: "Hydrating daily serum with niacinamide for a soft, luminous glow."
  },
  {
    id: 2,
    name: "Rose water cloud cleanser",
    category: "Skincare",
    price: 150,
    hue: 350,
    featured: false,
    image: "cleanser.jpg",
    description: "Gentle gel-to-foam cleanser that leaves skin fresh and comfortable."
  },
  {
    id: 3,
    name: "Velvet Berry Lip Oil",
    category: "Makeup",
    price: 40,
    hue: 355,
    featured: true,
    image: "Lip gloss.jpg",
    description: "Glossy non-sticky lip oil with a sheer wine-rose tint and jojoba oil."
  },
  {
    id: 4,
    name: "Soft Flush Blush",
    category: "Makeup",
    price: 80,
    hue: 355,
    featured: true,
    image: "blush.jpg",
    description: "Blendable cream cheek tint for an effortless, rosy daytime look."
  },
  {
    id: 5,
    name: "Vanilla Amber Eau de Parfum",
    category: "Perfumes",
    price: 200,
    hue: 22,
    featured: true,
    image: "perfume vanilla.jpg",
    description: "Warm sweet vanilla layered with soft amber and a hint of spice."
  },
  {
    id: 6,
    name: "Petal Musk body mist",
    category: "Perfumes",
    price: 70,
    hue: 330,
    featured: true,
    image: "body mist.jpg",
    description: "Light, romantic floral-musk mist ideal for layering all day."
  },
  {
    id: 7,
    name: "Cocoa Milk Glow lotion",
    category: "Body care",
    price: 200,
    hue: 22,
    featured: true,
    image: "body lotion.jpg",
    description: "Rich whipped body lotion that melts into skin for lasting softness."
  },
  {
    id: 8,
    name: "Brown Sugar Glow Scrub",
    category: "Body care",
    price: 100,
    hue: 28,
    featured: false,
    image: "Brown sugar scrub.jpg",
    description: "Smoothing sugar polish to buff away dry patches before moisturizing."
  }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + n.toFixed(2);
}

function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `;
}

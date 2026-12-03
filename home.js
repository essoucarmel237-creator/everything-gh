document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  if (featured) {
    featured.innerHTML = PRODUCTS
      .filter(p => p.featured)
      .slice(0, 4)
      .map(productCard)
      .join("");
  }

  const cats = document.getElementById("category-grid");
  if (cats) {
    cats.innerHTML = CATEGORIES.map(cat => {
      const sample = PRODUCTS.find(p => p.category === cat);
      const count = PRODUCTS.filter(p => p.category === cat).length;
      const hue = sample ? sample.hue : 340;
      return `
        <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${hue}">
          <span class="category-name">${cat}</span>
          <span class="category-count">${count} items</span>
        </a>
      `;
    }).join("");
  }
});
const CARS = [
  { id: "bmw-m5", name: "BMW M5", price: 1300000, img: "image/bmw-m5.png", platform: ["new", "certified"], area: "maitama", year: 2024, km: "900 km", spec: "Twin-turbo V8", tone: "Executive performance" },
  { id: "bmw-5", name: "BMW 5 Series", price: 1350000, img: "image/5-series.png", platform: ["used", "certified"], area: "wuse", year: 2023, km: "8,400 km", spec: "Luxury sedan", tone: "Refined daily drive" },
  { id: "c63s", name: "Mercedes C63S", price: 800000, img: "image/c63.png", platform: ["used"], area: "garki", year: 2022, km: "11,600 km", spec: "AMG performance", tone: "Aggressive and elegant" },
  { id: "lambo-h", name: "Lamborghini Huracan", price: 2500000, img: "image/lambo.png", platform: ["new", "certified"], area: "maitama", year: 2024, km: "1,200 km", spec: "V10 exotic", tone: "Show-stopping presence" },
  { id: "supra", name: "Toyota Supra", price: 2000000, img: "image/supra.png", platform: ["new"], area: "jabi", year: 2024, km: "450 km", spec: "Turbo coupe", tone: "Driver-focused thrill" },
  { id: "ferrari-f", name: "Ferrari F8", price: 3000000, img: "image/ferrari.png", platform: ["certified"], area: "asokoro", year: 2023, km: "2,100 km", spec: "Supercar flagship", tone: "Ultra-premium statement" }
];

function fmtPrice(value) {
  return "\u20A6" + new Intl.NumberFormat("en-NG").format(value);
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function setActiveNav() {
  const page = document.body.dataset.page;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.dataset.nav === page) {
      link.classList.add("is-active");
    }
  });
}

function buildCard(car) {
  const badge = car.platform.includes("new") ? "New" : car.platform.includes("certified") ? "Certified" : "Used";
  const condition = car.platform.map(titleCase).join(" • ");
  const message = `https://wa.me/2347046557627?text=Hi%20I%27m%20interested%20in%20the%20${encodeURIComponent(car.name)}%20listed%20for%20${encodeURIComponent(fmtPrice(car.price))}`;

  return `
    <article class="card reveal">
      <span class="badge">${badge}</span>
      <div class="media">
        <img src="${car.img}" alt="${car.name}" loading="lazy" onerror="this.style.opacity='0.2'; this.style.filter='blur(2px)';" />
      </div>
      <div class="card-copy">
        <div class="card-topline">
          <div>
            <h3>${car.name}</h3>
            <p>${condition} • ${titleCase(car.area)} • ${car.tone}</p>
          </div>
          <div class="price">${fmtPrice(car.price)}</div>
        </div>
        <div class="spec-row">
          <span>${car.year}</span>
          <span>${car.km}</span>
          <span>${car.spec}</span>
        </div>
        <div class="card-actions">
          <span class="card-tag">Ready for inquiry</span>
          <a class="buy" href="${message}" target="_blank" rel="noreferrer">Buy / Chat</a>
        </div>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const root = document.getElementById("featuredCars");
  if (root) {
    root.innerHTML = CARS.slice(0, 3).map(buildCard).join("");
  }
}

function renderInventory() {
  const root = document.getElementById("carList");
  if (!root) {
    return;
  }

  const q = (document.getElementById("q").value || "").toLowerCase().trim();
  const sort = document.getElementById("sort").value;
  const platform = document.getElementById("platform").value;
  const area = document.getElementById("area").value;
  const summary = document.getElementById("resultsSummary");

  let cars = CARS.filter((car) => {
    const matchesQuery = car.name.toLowerCase().includes(q) || car.id.includes(q);
    const matchesPlatform = platform === "all" || car.platform.includes(platform);
    const matchesArea = area === "all" || car.area === area;
    return matchesQuery && matchesPlatform && matchesArea;
  });

  if (sort === "price-asc") {
    cars.sort((a, b) => a.price - b.price);
  }
  if (sort === "price-desc") {
    cars.sort((a, b) => b.price - a.price);
  }

  if (summary) {
    summary.textContent = `${cars.length} vehicle${cars.length === 1 ? "" : "s"} available`;
  }

  if (!cars.length) {
    root.innerHTML = `
      <div class="empty-state reveal">
        <h3>No matching cars found</h3>
        <p>Try another search term, area, or condition to widen your results.</p>
      </div>
    `;
    return;
  }

  root.innerHTML = cars.map(buildCard).join("");
}

setActiveNav();
renderFeatured();
renderInventory();

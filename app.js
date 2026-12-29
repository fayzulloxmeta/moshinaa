/* =========================================================
   AVTO MARKET — APPLICATION LOGIC (app.js)
   ========================================================= */

const STORAGE_KEYS = {
  FAVORITES: "avtoMarket_favorites_v1",
  CART: "avtoMarket_cart_v1",
  ORDERS: "avtoMarket_orders_v1",
  ADDRESS: "avtoMarket_address_v1"
};

function makeFallbackSvg(label) {
  const safe = String(label).replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#141418"/><stop offset="100%" stop-color="#282315"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><rect x="28" y="28" width="744" height="444" rx="18" fill="none" stroke="#D4AF37" stroke-opacity="0.45" stroke-width="2"/><text x="400" y="235" text-anchor="middle" fill="#f0d26a" font-family="Arial,sans-serif" font-size="38" font-weight="700">${safe}</text><text x="400" y="282" text-anchor="middle" fill="#b8b8c2" font-family="Arial,sans-serif" font-size="20">AVTO MARKET</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const cars = [
  {
    id: "AUTO-001", brand: "Chevrolet", model: "Cobalt", name: "Chevrolet Cobalt",
    price: 13800, year: 2024, mileage: "18 000 km", engine: "1.5 L", hp: 106,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "Sedan", category: "Sedan",
    color: "Oq (Summit White)", seats: 5, sunroof: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Chevrolet_Cobalt_sedan_--_03-16-2012.JPG?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "ABS", "Airbag", "Elektr oynalar"]
  },
  {
    id: "AUTO-002", brand: "Chevrolet", model: "Malibu 2", name: "Chevrolet Malibu 2",
    price: 27500, year: 2023, mileage: "24 500 km", engine: "2.0 L Turbo", hp: 253,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "Sedan", category: "Sedan",
    color: "Qora metallik", seats: 5, sunroof: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Chevrolet_Malibu_LT_%28IX%2C_Facelift%29_%E2%80%93_f_02112024.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-003", brand: "Chevrolet", model: "Onix", name: "Chevrolet Onix",
    price: 16200, year: 2024, mileage: "11 200 km", engine: "1.2 L Turbo", hp: 132,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "Sedan", category: "Sedan",
    color: "Qora metallik", seats: 5, sunroof: true,
    image: "https://chevrolet.uz/assets/images/onix/gallery/01.jpg",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-004", brand: "Chevrolet", model: "Tracker", name: "Chevrolet Tracker",
    price: 21400, year: 2024, mileage: "9 400 km", engine: "1.2 L Turbo", hp: 132,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "SUV", category: "SUV",
    color: "Ko‘k metallik", seats: 5, sunroof: true,
    image: "https://chevrolet.uz/assets/images/tracker/tracker-ads.avif",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-005", brand: "Chevrolet", model: "Equinox", name: "Chevrolet Equinox",
    price: 33900, year: 2024, mileage: "14 000 km", engine: "2.0 L Turbo", hp: 252,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "SUV", category: "SUV",
    color: "To‘q ko‘k", seats: 5, sunroof: true,
    image: "https://www.chevrolet.com/content/dam/chevrolet/na/us/english/index/vehicles/2027/suvs/equinox/mov/h2h/equinox-h2h-mov-v2.png?imwidth=1920",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-006", brand: "Chevrolet", model: "Captiva", name: "Chevrolet Captiva",
    price: 25800, year: 2023, mileage: "21 000 km", engine: "1.5 L Turbo", hp: 147,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "SUV", category: "Oilaviy",
    color: "Oq", seats: 7, sunroof: true,
    image: "https://chevrolet.uz/assets/images/captiva/colors/77U.png",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-007", brand: "Chevrolet", model: "Traverse", name: "Chevrolet Traverse",
    price: 54000, year: 2023, mileage: "19 500 km", engine: "3.6 L V6", hp: 310,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "SUV", category: "Oilaviy",
    color: "Kulrang", seats: 7, sunroof: true,
    image: "https://www.chevrolet.com/content/dam/chevrolet/na/us/english/index/suvs/2027-traverse/mh/2027-traverse-masthead-s-v02.png?imwidth=1920",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-008", brand: "Chevrolet", model: "Tahoe", name: "Chevrolet Tahoe",
    price: 82000, year: 2024, mileage: "8 200 km", engine: "5.3 L V8", hp: 355,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "SUV", category: "Premium",
    color: "Qora", seats: 7, sunroof: true,
    image: "https://www.chevrolet.com/content/dam/chevrolet/na/us/english/index/suvs/2027-tahoe/mh/v3/tahoe-mh-xs-v03.png?imwidth=1920",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-009", brand: "Chevrolet", model: "Damas 3", name: "Chevrolet Damas 3",
    price: 9200, year: 2025, mileage: "1 500 km", engine: "0.8 L", hp: 38,
    fuel: "Benzin", transmission: "Mexanika", bodyType: "Miniven", category: "Oilaviy",
    color: "Oq", seats: 7, sunroof: false,
    image: "https://chevrolet.uz/assets/images/damas-2/exterior-damas.jpg",
    features: ["ABS", "Elektr oynalar"]
  },
  {
    id: "AUTO-010", brand: "Chevrolet", model: "Lacetti", name: "Chevrolet Lacetti",
    price: 12400, year: 2022, mileage: "46 000 km", engine: "1.5 L", hp: 106,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "Sedan", category: "Sedan",
    color: "Kumushrang", seats: 5, sunroof: true,
    image: "https://rentcar.uz/_next/image?url=https%3A%2F%2Fapi.rentcar.uz%2F1105%2Fjpeg-optimizer_JAM08946.jpeg&w=3840&q=75",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-011", brand: "BMW", model: "M5", name: "BMW M5",
    price: 138000, year: 2025, mileage: "3 100 km", engine: "4.4 L V8 Biturbo", hp: 625,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "Sport Sedan", category: "Sport",
    color: "Mat kulrang", seats: 5, sunroof: true,
    image: "https://bmw.scene7.com/is/image/BMW/DL24_000214235_horizontal_OPC-Retouched-2:3to2?fmt=webp-alpha&wid=2560&fit=constrain%2C1&attachment=true",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-012", brand: "BMW", model: "X5", name: "BMW X5",
    price: 96000, year: 2024, mileage: "12 300 km", engine: "3.0 L TwinPower", hp: 381,
    fuel: "Gibrid", transmission: "Avtomat", bodyType: "SUV", category: "SUV",
    color: "Grafit kulrang", seats: 5, sunroof: true,
    image: "https://media.whatcar.com/sites/default/files/image/bmw-x5-rear-cornering_1.jpg",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-013", brand: "Mercedes-Benz", model: "E-Class", name: "Mercedes-Benz E-Class",
    price: 78500, year: 2024, mileage: "10 600 km", engine: "2.0 L Mild-Hybrid", hp: 258,
    fuel: "Gibrid", transmission: "Avtomat", bodyType: "Sedan", category: "Premium",
    color: "Qora", seats: 5, sunroof: true,
    image: "https://www.mercedes-benz.com.au/content/dam/australia/passengercars/buy/e300-night-edition-front-view.jpeg?im=Resize,width=1014",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-014", brand: "Mercedes-Benz", model: "S-Class", name: "Mercedes-Benz S-Class",
    price: 152000, year: 2024, mileage: "6 800 km", engine: "3.0 L Inline-6", hp: 435,
    fuel: "Gibrid", transmission: "Avtomat", bodyType: "Sedan", category: "Premium",
    color: "Qora", seats: 5, sunroof: true,
    image: "https://www.mbusa.com/content/dam/mb-nafta/us/myco/my27/s-sedan/byo-options/2027-S-SEDAN-HC.jpg",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-015", brand: "Mercedes-Benz", model: "G63 AMG", name: "Mercedes-Benz G63 AMG",
    price: 235000, year: 2025, mileage: "2 400 km", engine: "4.0 L V8 Biturbo", hp: 585,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "SUV", category: "Sport",
    color: "Qora", seats: 5, sunroof: true,
    image: "https://www.mercedes-benz.com.sg/content/dam/hq/passengercars/cars/g-class/w465-pi/amg/spa-highlights/05-2025/images/mercedes-amg-g-class-w465-spa-highlights-manufaktur-2400x2400-05-2025.jpg",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-016", brand: "Toyota", model: "Camry", name: "Toyota Camry",
    price: 38500, year: 2025, mileage: "5 200 km", engine: "2.5 L Hybrid", hp: 225,
    fuel: "Gibrid", transmission: "Avtomat", bodyType: "Sedan", category: "Sedan",
    color: "Marvarid oq", seats: 5, sunroof: true,
    image: "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/192443/camry-exterior-right-front-three-quarter-15.png?isig=0&q=80&q=80",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-017", brand: "Toyota", model: "Land Cruiser", name: "Toyota Land Cruiser",
    price: 112000, year: 2024, mileage: "13 000 km", engine: "3.5 L V6 Twin-Turbo", hp: 415,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "SUV", category: "Premium",
    color: "Oq", seats: 7, sunroof: true,
    image: "https://scene7.toyota.eu/is/image/toyotaeurope/LCR0101_26_WEB:Large-Landscape?ts=1796811076211&resMode=sharp2&op_usm=1.75,0.3,2,0&fmt=png-alpha",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-018", brand: "Hyundai", model: "Sonata", name: "Hyundai Sonata",
    price: 31200, year: 2024, mileage: "15 800 km", engine: "2.5 L", hp: 191,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "Sedan", category: "Sedan",
    color: "Kulrang metallik", seats: 5, sunroof: true,
    image: "https://s7d1.scene7.com/is/image/hyundai/2025-sonata-vlp-hero-1920-2560?wid=2560&qlt=85,0&fmt=webp",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-019", brand: "Kia", model: "K5", name: "Kia K5",
    price: 32500, year: 2024, mileage: "12 900 km", engine: "2.5 L Turbo", hp: 290,
    fuel: "Benzin", transmission: "Avtomat", bodyType: "Sedan", category: "Sport",
    color: "Kulrang", seats: 5, sunroof: true,
    image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTaTZMHmYIgL_mzLpRBDCNAq7Yl06RSYNM5oQIN-HiOUkoqcwjfVF_gLg36TReJ7MB59m_BM4otKvtG11c",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  },
  {
    id: "AUTO-020", brand: "BYD", model: "Song Plus", name: "BYD Song Plus",
    price: 29800, year: 2026, mileage: "1 100 km", engine: "EV / DM-i", hp: 218,
    fuel: "Elektromobil", transmission: "Avtomat", bodyType: "SUV", category: "Elektromobil",
    color: "Oq", seats: 5, sunroof: true,
    image: "https://dam.alfuttaim.com/dx/api/dam/v1/collections/a8b907ff-8836-4448-847c-e2375f815065/items/6a6e0452-ca39-4a28-a320-466d851844ec/renditions/e6e9e63f-852a-4191-b497-622ef0053322?binary=true&mformat=true",
    features: ["Konditsioner", "Multimedia", "Bluetooth", "Kamera", "Parktronik", "ABS", "Airbag", "Elektr oynalar", "Lyuk"]
  }
];

// Ixtiyoriy: har bir mashina uchun tayyor .glb fayl manzili (bo'lsa GLTFLoader yuklaydi)
const CAR_GLB_MODELS = {
  // Masalan: "AUTO-011": "./models/bmw-m5.glb",
  // "AUTO-015": "./models/g63.glb"
};

let favorites = loadStorage(STORAGE_KEYS.FAVORITES, []);
let cart = loadStorage(STORAGE_KEYS.CART, []);
let selectedCategory = "all";
let selectedPurchaseCarId = null;
let mapInstance = null;
let companyMarker = null;

function loadStorage(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function formatUSD(amount) {
  return "$" + Number(amount).toLocaleString("en-US");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  document.getElementById("toastText").textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function pulseBadge(id) {
  const badge = document.getElementById(id);
  if (!badge) return;
  badge.style.transform = "scale(1.35)";
  setTimeout(() => { badge.style.transform = "scale(1)"; }, 220);
}

function searchCars(list) {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.brand.toLowerCase().includes(q) ||
      c.model.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q)
  );
}

function filterCars(list) {
  const brand = document.getElementById("brandFilter").value;
  const preset = document.getElementById("pricePresetFilter").value;
  const year = document.getElementById("yearFilter").value;
  const fuel = document.getElementById("fuelFilter").value;
  const transmission = document.getElementById("transmissionFilter").value;
  const type = document.getElementById("typeFilter").value;
  const maxRange = Number(document.getElementById("maxPriceRange").value);

  return list.filter((c) => {
    if (selectedCategory !== "all" && c.category !== selectedCategory) return false;
    if (brand !== "all" && c.brand !== brand) return false;
    if (year !== "all" && c.year !== Number(year)) return false;
    if (fuel !== "all" && c.fuel !== fuel) return false;
    if (transmission !== "all" && c.transmission !== transmission) return false;
    if (type !== "all" && c.bodyType !== type && c.category !== type) return false;
    if (c.price > maxRange) return false;

    if (preset === "cheapest" && c.price > 15000) return false;
    if (preset === "mid" && (c.price < 15000 || c.price > 50000)) return false;
    if (preset === "high" && (c.price < 50000 || c.price > 120000)) return false;
    if (preset === "most-expensive" && c.price < 120000) return false;

    return true;
  });
}

function sortCars(list) {
  const mode = document.getElementById("sortFilter").value;
  const copy = [...list];
  if (mode === "price-asc") return copy.sort((a, b) => a.price - b.price);
  if (mode === "price-desc") return copy.sort((a, b) => b.price - a.price);
  if (mode === "year-desc") return copy.sort((a, b) => b.year - a.year);
  if (mode === "year-asc") return copy.sort((a, b) => a.year - b.year);
  return copy;
}

function renderCars() {
  const grid = document.getElementById("carsGrid");
  const meta = document.getElementById("resultsMeta");
  const filtered = sortCars(filterCars(searchCars(cars)));

  meta.textContent = `${filtered.length} ta avtomobil topildi (jami ${cars.length} ta)`;

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-cars glass-card">
        <i class="fa-solid fa-car-burst"></i>
        <h3>Kechirasiz, avtomobil topilmadi</h3>
        <p style="color:var(--muted); margin-top:6px;">Boshqa kalit so‘z yoki filtrlarni sinab ko‘ring.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((car, index) => {
      const isFav = favorites.includes(car.id);
      const fallback = makeFallbackSvg(car.name);
      return `
        <article class="car-card" style="animation-delay:${Math.min(index * 45, 360)}ms">
          <div class="car-media">
            <img src="${car.image}" alt="${car.name}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" />
            <span class="car-id-badge">${car.id}</span>
            <button class="fav-heart-btn ${isFav ? "active" : ""}" onclick="toggleFavorite('${car.id}', this)" title="Sevimlilar">
              <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
            </button>
            <span class="car-price-badge">${formatUSD(car.price)}</span>
          </div>
          <div class="car-body">
            <div class="car-top">
              <h3>${car.name}</h3>
              <span class="car-type-pill">${car.category}</span>
            </div>
            <div class="car-specs">
              <span><i class="fa-regular fa-calendar"></i> ${car.year}</span>
              <span><i class="fa-solid fa-road"></i> ${car.mileage}</span>
              <span><i class="fa-solid fa-engine"></i> ${car.engine}</span>
              <span><i class="fa-solid fa-gas-pump"></i> ${car.fuel}</span>
              <span><i class="fa-solid fa-gears"></i> ${car.transmission}</span>
              <span><i class="fa-solid fa-car-side"></i> ${car.bodyType}</span>
            </div>
            <div class="car-actions">
              <button class="btn btn-dark btn-sm" onclick="openCarDetails('${car.id}')">Batafsil</button>
              <button class="btn btn-gold btn-sm" onclick="openPurchaseModal('${car.id}')">Sotib olish</button>
              <button class="btn btn-outline-gold btn-sm" onclick="addToCart('${car.id}')" title="Savatchaga qo‘shish">
                <i class="fa-solid fa-cart-plus"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openCarDetails(id) {
  const car = cars.find((c) => c.id === id);
  if (!car) return;
  const fallback = makeFallbackSvg(car.name);

  document.getElementById("detailsModalContent").innerHTML = `
    <span class="tag">${car.id} • ${car.category}</span>
    <img src="${car.image}" alt="${car.name}" class="details-hero-img" onerror="this.onerror=null;this.src='${fallback}';" />
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <h2>${car.name}</h2>
      <strong style="font-size:1.5rem; color:var(--gold-bright);">${formatUSD(car.price)}</strong>
    </div>

    <div class="details-grid">
      <div class="detail-item"><span>Ishlab chiqarilgan yili</span><strong>${car.year}</strong></div>
      <div class="detail-item"><span>Yurgan masofasi</span><strong>${car.mileage}</strong></div>
      <div class="detail-item"><span>Dvigatel hajmi</span><strong>${car.engine}</strong></div>
      <div class="detail-item"><span>Ot kuchi</span><strong>${car.hp} ot kuchi</strong></div>
      <div class="detail-item"><span>Yoqilg‘i turi</span><strong>${car.fuel}</strong></div>
      <div class="detail-item"><span>Uzatmalar qutisi</span><strong>${car.transmission}</strong></div>
      <div class="detail-item"><span>Rang</span><strong>${car.color}</strong></div>
      <div class="detail-item"><span>Kuzov turi</span><strong>${car.bodyType}</strong></div>
      <div class="detail-item"><span>O‘rindiqlar soni</span><strong>${car.seats} ta</strong></div>
    </div>

    <h4 style="margin-bottom:8px;">Qo‘shimcha qulayliklar va funksiyalar</h4>
    <div class="features-tags">
      ${car.features.map((f) => `<span class="feature-chip"><i class="fa-solid fa-check"></i> ${f}</span>`).join("")}
      <span class="feature-chip">${car.sunroof ? "Lyuk mavjud" : "Lyuk mavjud emas"}</span>
    </div>

    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <button class="btn btn-gold" onclick="closeModal('detailsModal'); openPurchaseModal('${car.id}');">
        <i class="fa-solid fa-bag-shopping"></i> Sotib olish
      </button>
      <button class="btn btn-outline-gold" onclick="addToCart('${car.id}')">
        <i class="fa-solid fa-cart-plus"></i> Savatchaga qo‘shish
      </button>
      <button class="btn btn-dark" onclick="closeModal('detailsModal'); openModal('garage3dModal'); init3dGarage('${car.id}');">
        <i class="fa-solid fa-cube"></i> 3D’da ko‘rish
      </button>
    </div>
  `;

  openModal("detailsModal");
}

function openPurchaseModal(id) {
  const car = cars.find((c) => c.id === id);
  if (!car) return;
  selectedPurchaseCarId = car.id;
  const fallback = makeFallbackSvg(car.name);

  document.getElementById("purchaseCarPreview").innerHTML = `
    <img src="${car.image}" alt="${car.name}" onerror="this.onerror=null;this.src='${fallback}';" />
    <div>
      <strong>${car.name}</strong>
      <div style="font-size:0.82rem; color:var(--gold-bright);">ID: ${car.id} • ${formatUSD(car.price)}</div>
    </div>
  `;

  document.getElementById("buyerNameError").textContent = "";
  document.getElementById("buyerPhoneError").textContent = "";
  openModal("purchaseModal");
}

function submitOrder(e) {
  e.preventDefault();
  const car = cars.find((c) => c.id === selectedPurchaseCarId);
  const nameInput = document.getElementById("buyerName");
  const phoneInput = document.getElementById("buyerPhone");
  const noteInput = document.getElementById("buyerNote");
  const nameErr = document.getElementById("buyerNameError");
  const phoneErr = document.getElementById("buyerPhoneError");

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  let valid = true;

  nameErr.textContent = "";
  phoneErr.textContent = "";

  if (name.length < 2) {
    nameErr.textContent = "Iltimos, xaridor ismini kiriting (kamida 2 harf).";
    valid = false;
  }
  if (phone.replace(/\D/g, "").length < 9) {
    phoneErr.textContent = "Iltimos, to‘g‘ri telefon raqamini kiriting.";
    valid = false;
  }
  if (!valid || !car) return;

  const orders = loadStorage(STORAGE_KEYS.ORDERS, []);
  orders.push({
    orderId: "ORD-" + Date.now().toString().slice(-6),
    carId: car.id,
    carName: car.name,
    price: car.price,
    buyerName: name,
    buyerPhone: phone,
    note: noteInput.value.trim(),
    status: "local_only_no_backend",
    createdAt: new Date().toISOString()
  });
  saveStorage(STORAGE_KEYS.ORDERS, orders);

  document.getElementById("purchaseForm").reset();
  closeModal("purchaseModal");
  showToast(`BUYURTMANGIZ MUVAFFAQIYATLI QABUL QILINDI! (${car.name} — ${car.id}, lokal saqlandi)`);
}

function addToFavorites(id) {
  if (!favorites.includes(id)) {
    favorites.push(id);
    saveStorage(STORAGE_KEYS.FAVORITES, favorites);
    showToast("Sevimlilarga qo‘shildi.");
    pulseBadge("favCount");
  }
  updateBadges();
  renderCars();
  renderFavorites();
}

function removeFromFavorites(id) {
  favorites = favorites.filter((item) => item !== id);
  saveStorage(STORAGE_KEYS.FAVORITES, favorites);
  showToast("Sevimlilardan olib tashlandi.");
  pulseBadge("favCount");
  updateBadges();
  renderCars();
  renderFavorites();
}

function toggleFavorite(id, btnEl) {
  if (btnEl) {
    btnEl.classList.remove("pulse");
    void btnEl.offsetWidth;
    btnEl.classList.add("pulse");
  }
  if (favorites.includes(id)) removeFromFavorites(id);
  else addToFavorites(id);
}

function renderFavorites() {
  const container = document.getElementById("favoritesList");
  const favCars = cars.filter((c) => favorites.includes(c.id));

  if (!favCars.length) {
    container.innerHTML = `<p style="color:var(--muted);">Hozircha sevimli avtomobillar yo‘q.</p>`;
    return;
  }

  container.innerHTML = favCars
    .map((c) => {
      const fallback = makeFallbackSvg(c.name);
      return `
        <div class="drawer-item">
          <img src="${c.image}" alt="${c.name}" onerror="this.onerror=null;this.src='${fallback}';" />
          <div>
            <strong>${c.name}</strong>
            <div style="font-size:0.78rem; color:var(--muted);">${c.id} • ${formatUSD(c.price)}</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-gold btn-sm" onclick="closeModal('favoritesModal'); openPurchaseModal('${c.id}');">Ol</button>
            <button class="btn btn-dark btn-sm" onclick="removeFromFavorites('${c.id}')"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `;
    })
    .join("");
}

function addToCart(id) {
  if (!cart.includes(id)) {
    cart.push(id);
    saveStorage(STORAGE_KEYS.CART, cart);
    showToast("Avtomobil savatchaga qo‘shildi.");
    pulseBadge("cartCount");
  } else {
    showToast("Bu avtomobil allaqachon savatchada bor.");
  }
  updateBadges();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item !== id);
  saveStorage(STORAGE_KEYS.CART, cart);
  showToast("Savatchadan olib tashlandi.");
  pulseBadge("cartCount");
  updateBadges();
  renderCart();
}

function renderCart() {
  const listEl = document.getElementById("cartList");
  const footerEl = document.getElementById("cartFooter");
  const cartCars = cars.filter((c) => cart.includes(c.id));

  if (!cartCars.length) {
    listEl.innerHTML = `<p style="color:var(--muted);">Savatcha bo‘sh.</p>`;
    footerEl.innerHTML = "";
    return;
  }

  listEl.innerHTML = cartCars
    .map((c) => {
      const fallback = makeFallbackSvg(c.name);
      return `
        <div class="drawer-item">
          <img src="${c.image}" alt="${c.name}" onerror="this.onerror=null;this.src='${fallback}';" />
          <div>
            <strong>${c.name}</strong>
            <div style="font-size:0.78rem; color:var(--muted);">${c.id} • ${formatUSD(c.price)}</div>
          </div>
          <button class="btn btn-dark btn-sm" onclick="removeFromCart('${c.id}')">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;
    })
    .join("");

  const total = cartCars.reduce((sum, c) => sum + c.price, 0);
  footerEl.innerHTML = `
    <div>
      <small style="color:var(--muted); display:block;">Jami narx</small>
      <strong style="font-size:1.2rem; color:var(--gold-bright);">${formatUSD(total)}</strong>
    </div>
    <button class="btn btn-gold btn-sm" onclick="closeModal('cartModal'); openPurchaseModal('${cartCars[0].id}');">
      Rasmiylashtirish
    </button>
  `;
}

function updateBadges() {
  document.getElementById("favCount").textContent = favorites.length;
  document.getElementById("cartCount").textContent = cart.length;
}

function openModal(id) {
  document.getElementById(id).classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  document.body.style.overflow = "";
}

function initCompanyMap() {
  if (!document.getElementById("companyMap") || typeof L === "undefined") return;
  const savedAddr = localStorage.getItem(STORAGE_KEYS.ADDRESS) || "Toshkent sh., Amir Temur shoh ko‘chasi, 108";
  document.getElementById("companyAddressLabel").textContent = savedAddr;

  const coords = [41.3275, 69.2817];
  mapInstance = L.map("companyMap").setView(coords, 14);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap"
  }).addTo(mapInstance);

  companyMarker = L.marker(coords).addTo(mapInstance).bindPopup(`<strong>AVTO MARKET</strong><br/>${savedAddr}`).openPopup();
}

function bindRipples() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const wave = document.createElement("span");
    wave.className = "ripple-wave";
    wave.style.width = wave.style.height = `${size}px`;
    wave.style.left = `${e.clientX - rect.left - size / 2}px`;
    wave.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(wave);
    setTimeout(() => wave.remove(), 620);
  });
}

/* =========================================================
   3D GARAGE (GLTF LOADER + ROOM ENVIRONMENT + SALON)
   ========================================================= */
let garage3dState = {
  initialized: false,
  scene: null,
  camera: null,
  renderer: null,
  carGroup: null,
  bodyMat: null,
  lightMeshes: [],
  autoRotate: true,
  headlightsOn: true,
  viewMode: "exterior",
  isDragging: false,
  prevX: 0,
  prevY: 0,
  rotY: 0.72,
  rotX: 0.2,
  zoom: 7.0,
  targetRotY: 0.72,
  targetRotX: 0.2,
  targetZoom: 7.0,
  swapScale: 1,
  rafId: null,
  currentCarId: cars[0].id
};

function getCar3dProportions(car) {
  const isGClass = car.model.toLowerCase().includes("g63");
  const isSuv = car.category === "SUV" || car.bodyType.toLowerCase().includes("suv") || car.seats >= 7;
  const isSport = car.category === "Sport" && !isGClass;
  const isVan = car.bodyType.toLowerCase().includes("miniven");
  return {
    isGClass,
    isSuv,
    isSport,
    isVan,
    length: isVan ? 3.9 : isGClass ? 4.65 : isSport ? 4.65 : isSuv ? 4.75 : 4.55,
    width: isVan ? 1.66 : isSport ? 2.04 : 1.96,
    wheelRadius: isVan ? 0.34 : isGClass || isSuv ? 0.45 : 0.39
  };
}

function colorFromCarName(car) {
  const c = car.color.toLowerCase();
  if (c.includes("qora")) return "#1b1e24";
  if (c.includes("oq")) return "#eef1f6";
  if (c.includes("ko‘k") || c.includes("kok")) return "#174b87";
  if (c.includes("kumush") || c.includes("kulrang") || c.includes("grafit")) return "#767d89";
  return "#d4af37";
}

function makePlateTexture(text) {
  const { THREE } = window;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f4f6f9";
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = "#111";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 252, 60);
  ctx.fillStyle = "#111";
  ctx.font = "bold 26px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 34);
  ctx.fillStyle = "#0099b5";
  ctx.fillRect(220, 6, 30, 52);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 12px Arial";
  ctx.fillText("UZ", 235, 34);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildRealisticWheel(radius, width, chromeMat, tireMat, rotorMat, caliperMat) {
  const { THREE } = window;
  const wg = new THREE.Group();

  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 32), tireMat);
  tire.rotation.x = Math.PI / 2;
  tire.castShadow = true;
  wg.add(tire);

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.68, radius * 0.68, width + 0.015, 24), chromeMat);
  rim.rotation.x = Math.PI / 2;
  wg.add(rim);

  const innerHole = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.56, radius * 0.56, width + 0.02, 20), tireMat);
  innerHole.rotation.x = Math.PI / 2;
  wg.add(innerHole);

  const rotor = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.44, radius * 0.44, width - 0.02, 18), rotorMat);
  rotor.rotation.x = Math.PI / 2;
  wg.add(rotor);

  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, width * 0.65), caliperMat);
  caliper.position.set(radius * 0.34, 0.06, 0);
  wg.add(caliper);

  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.56, 0.055, width + 0.028), chromeMat);
    spoke.rotation.z = angle;
    spoke.position.set(Math.cos(angle) * radius * 0.28, Math.sin(angle) * radius * 0.28, 0);
    wg.add(spoke);
  }

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, width + 0.04, 14), chromeMat);
  hub.rotation.x = Math.PI / 2;
  wg.add(hub);

  return wg;
}

function build3dCarModel(car) {
  const { THREE } = window;
  const group = new THREE.Group();
  const p = getCar3dProportions(car);
  const w = p.width;

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(colorFromCarName(car)),
    metalness: 0.85,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.4
  });
  garage3dState.bodyMat = bodyMat;

  const darkTrimMat = new THREE.MeshStandardMaterial({ color: "#141519", metalness: 0.45, roughness: 0.55 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: "#d9dce2", metalness: 0.96, roughness: 0.12 });
  const goldMat = new THREE.MeshStandardMaterial({ color: "#d4af37", metalness: 0.92, roughness: 0.16 });
  const tireMat = new THREE.MeshStandardMaterial({ color: "#121316", roughness: 0.9 });
  const rotorMat = new THREE.MeshStandardMaterial({ color: "#8f959e", metalness: 0.88, roughness: 0.28 });
  const caliperMat = new THREE.MeshStandardMaterial({ color: "#c41e1e", metalness: 0.5, roughness: 0.3 });

  const baseY = p.wheelRadius - 0.04;

  const shape = new THREE.Shape();
  if (p.isGClass) {
    shape.moveTo(-2.22, 0.1);
    shape.lineTo(2.15, 0.1);
    shape.lineTo(2.24, 0.34);
    shape.lineTo(2.22, 0.82);
    shape.lineTo(0.95, 0.88);
    shape.lineTo(0.75, 1.48);
    shape.lineTo(-1.95, 1.48);
    shape.lineTo(-2.12, 0.88);
    shape.lineTo(-2.24, 0.3);
  } else if (p.isSuv) {
    shape.moveTo(-2.28, 0.12);
    shape.lineTo(2.2, 0.12);
    shape.lineTo(2.3, 0.36);
    shape.lineTo(2.16, 0.74);
    shape.lineTo(1.05, 0.82);
    shape.lineTo(0.42, 1.38);
    shape.lineTo(-1.62, 1.36);
    shape.lineTo(-2.18, 0.82);
    shape.lineTo(-2.3, 0.3);
  } else if (p.isVan) {
    shape.moveTo(-1.9, 0.08);
    shape.lineTo(1.88, 0.08);
    shape.lineTo(1.94, 0.55);
    shape.lineTo(1.65, 1.48);
    shape.lineTo(-1.82, 1.48);
    shape.lineTo(-1.95, 0.6);
  } else {
    shape.moveTo(-2.22, 0.08);
    shape.lineTo(2.18, 0.08);
    shape.lineTo(2.28, 0.28);
    shape.lineTo(2.15, 0.56);
    shape.lineTo(1.05, 0.66);
    shape.lineTo(0.32, 1.12);
    shape.lineTo(-0.98, 1.1);
    shape.lineTo(-1.72, 0.68);
    shape.lineTo(-2.22, 0.6);
    shape.lineTo(-2.28, 0.24);
  }
  shape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: w - 0.16,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.07,
    bevelThickness: 0.07
  });
  bodyGeo.center();
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.position.y = baseY + (p.isGClass ? 0.72 : p.isSuv ? 0.66 : p.isVan ? 0.76 : 0.52);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  const skirt = new THREE.Mesh(new THREE.BoxGeometry(p.length - 0.2, 0.12, w + 0.01), darkTrimMat);
  skirt.position.set(0, baseY + 0.06, 0);
  group.add(skirt);

  if (car.sunroof) {
    const sunroof = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, w * 0.52), darkTrimMat);
    sunroof.position.set(-0.22, bodyMesh.position.y + (p.isGClass ? 0.8 : p.isSuv ? 0.72 : 0.62), 0);
    group.add(sunroof);
  }

  if (p.isSport) {
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, w * 0.86), darkTrimMat);
    spoiler.position.set(-p.length * 0.45, bodyMesh.position.y + 0.18, 0);
    spoiler.rotation.z = 0.14;
    group.add(spoiler);
  }

  if (p.isGClass) {
    const spareTire = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 24), bodyMat);
    spareTire.rotation.z = Math.PI / 2;
    spareTire.position.set(-p.length * 0.5 - 0.08, baseY + 0.64, 0);
    group.add(spareTire);
  }

  [-1, 1].forEach((side) => {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.11, 0.24), bodyMat);
    mirror.position.set(0.74, bodyMesh.position.y + 0.24, side * (w * 0.52));
    group.add(mirror);
  });

  [-0.05, -0.95].forEach((hx) => {
    [-1, 1].forEach((side) => {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.04), chromeMat);
      handle.position.set(hx, bodyMesh.position.y + 0.05, side * (w * 0.5 - 0.01));
      group.add(handle);
    });
  });

  const frontX = p.length * 0.5 - 0.01;
  const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.26, w * 0.52), darkTrimMat);
  grilleFrame.position.set(frontX, baseY + 0.34, 0);
  group.add(grilleFrame);
  for (let i = -4; i <= 4; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.2, 0.025), goldMat);
    slat.position.set(frontX + 0.005, baseY + 0.34, i * 0.1);
    group.add(slat);
  }

  const plateMat = new THREE.MeshStandardMaterial({ map: makePlateTexture("01 A 777 AA") });
  const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.11, 0.48), plateMat);
  frontPlate.position.set(frontX + 0.04, baseY + 0.16, 0);
  group.add(frontPlate);
  const rearPlate = frontPlate.clone();
  rearPlate.position.set(-frontX - 0.03, baseY + 0.26, 0);
  group.add(rearPlate);

  const headLightMat = new THREE.MeshStandardMaterial({
    color: garage3dState.headlightsOn ? "#fff8d6" : "#383b44",
    emissive: garage3dState.headlightsOn ? "#ffd86b" : "#000000",
    emissiveIntensity: garage3dState.headlightsOn ? 2.4 : 0
  });
  const tailLightMat = new THREE.MeshStandardMaterial({
    color: garage3dState.headlightsOn ? "#ff2a2a" : "#4a1b1b",
    emissive: garage3dState.headlightsOn ? "#e01a1a" : "#000000",
    emissiveIntensity: garage3dState.headlightsOn ? 2.0 : 0
  });
  garage3dState.lightMeshes = [headLightMat, tailLightMat];

  [-w * 0.36, w * 0.36].forEach((zPos) => {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.11, 0.4), headLightMat);
    lamp.position.set(frontX - 0.03, baseY + 0.4, zPos);
    group.add(lamp);
  });
  const tailBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, w * 0.84), tailLightMat);
  tailBar.position.set(-frontX + 0.02, baseY + 0.46, 0);
  group.add(tailBar);

  [-0.58, 0.58].forEach((z) => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 14), chromeMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(-frontX - 0.03, baseY + 0.12, z);
    group.add(pipe);
  });

  // Interior salon details
  const leatherMat = new THREE.MeshStandardMaterial({ color: "#2d2219", roughness: 0.72 });
  const dashMat = new THREE.MeshStandardMaterial({ color: "#15171c", roughness: 0.55 });
  const screenMat = new THREE.MeshStandardMaterial({
    color: "#1b2838",
    emissive: "#2f80ed",
    emissiveIntensity: 0.9
  });

  const floorY = baseY + 0.24;
  const dashX = 0.58;
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.3, w - 0.38), dashMat);
  dash.position.set(dashX, floorY + 0.32, 0);
  group.add(dash);

  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.18, 0.42), screenMat);
  screen.position.set(dashX - 0.18, floorY + 0.44, 0);
  group.add(screen);

  const steeringWheel = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 12, 24), goldMat);
  steeringWheel.rotation.y = Math.PI / 2;
  steeringWheel.position.set(dashX - 0.28, floorY + 0.42, 0.42);
  group.add(steeringWheel);

  [-0.42, 0.42].forEach((zSeat) => {
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.46), leatherMat);
    cushion.position.set(0.05, floorY + 0.16, zSeat);
    group.add(cushion);

    const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.46, 0.44), leatherMat);
    backrest.position.set(-0.14, floorY + 0.42, zSeat);
    backrest.rotation.z = 0.14;
    group.add(backrest);

    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.22), leatherMat);
    headrest.position.set(-0.18, floorY + 0.72, zSeat);
    group.add(headrest);
  });

  const wheelX = p.length * 0.31;
  const wheelZ = w * 0.5;
  [
    [wheelX, p.wheelRadius, wheelZ],
    [wheelX, p.wheelRadius, -wheelZ],
    [-wheelX, p.wheelRadius, wheelZ],
    [-wheelX, p.wheelRadius, -wheelZ]
  ].forEach(([x, y, z]) => {
    const wheel = buildRealisticWheel(p.wheelRadius, 0.32, chromeMat, tireMat, rotorMat, caliperMat);
    wheel.position.set(x, y, z);
    group.add(wheel);

    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(p.wheelRadius + 0.08, 0.055, 10, 24, Math.PI),
      darkTrimMat
    );
    arch.position.set(x, y, z > 0 ? z + 0.02 : z - 0.02);
    group.add(arch);
  });

  return group;
}

function populate3dSelect(list) {
  const select = document.getElementById("garage3dCarSelect");
  if (!select) return;
  if (!list.length) {
    select.innerHTML = `<option value="">Mashina topilmadi</option>`;
    return;
  }
  select.innerHTML = list
    .map((c) => `<option value="${c.id}">${c.id} — ${c.name} (${c.year})</option>`)
    .join("");
}

function update3dBadge(car) {
  const badge = document.getElementById("garage3dCarBadge");
  if (!badge || !car) return;
  badge.innerHTML = `<strong>${car.name}</strong> &bull; ${car.year} &bull; ${car.hp} hp &bull; ${formatUSD(car.price)} ${garage3dState.viewMode === "interior" ? "• <span style='color:#fff'>SALON</span>" : ""}`;
}

function set3dViewMode(mode) {
  garage3dState.viewMode = mode;
  const extBtn = document.getElementById("viewExteriorBtn");
  const intBtn = document.getElementById("viewInteriorBtn");
  if (extBtn && intBtn) {
    extBtn.className = mode === "exterior" ? "btn btn-gold btn-sm" : "btn btn-dark btn-sm";
    intBtn.className = mode === "interior" ? "btn btn-gold btn-sm" : "btn btn-dark btn-sm";
  }

  if (mode === "interior") {
    garage3dState.autoRotate = false;
    garage3dState.targetZoom = 1.5;
    garage3dState.targetRotY = 0.08;
    garage3dState.targetRotX = 0.08;
  } else {
    garage3dState.targetZoom = 7.0;
    garage3dState.targetRotY = 0.72;
    garage3dState.targetRotX = 0.2;
  }
  const car = cars.find((c) => c.id === garage3dState.currentCarId) || cars[0];
  update3dBadge(car);
}

function init3dGarage(initialCarId) {
  const wrap = document.getElementById("garage3dCanvasWrap");
  if (!wrap || typeof window.THREE === "undefined") return;

  populate3dSelect(cars);

  if (!garage3dState.initialized) {
    const { THREE } = window;
    const width = wrap.clientWidth || 880;
    const height = wrap.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    wrap.appendChild(renderer.domElement);

    if (THREE.RoomEnvironment) {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pmrem.dispose();
    }

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const keyLight = new THREE.DirectionalLight(0xfff4cf, 2.2);
    keyLight.position.set(6, 10, 7);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 1.3);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xaac8ff, 0.9);
    fillLight.position.set(-6, 3, 6);
    scene.add(fillLight);

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(4.8, 64),
      new THREE.MeshStandardMaterial({ color: "#121216", metalness: 0.65, roughness: 0.28 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.PolarGridHelper(4.8, 8, 4, 48, 0xd4af37, 0x262630);
    grid.position.y = 0.01;
    scene.add(grid);

    garage3dState.scene = scene;
    garage3dState.camera = camera;
    garage3dState.renderer = renderer;
    garage3dState.initialized = true;

    renderer.domElement.addEventListener("pointerdown", (e) => {
      garage3dState.isDragging = true;
      garage3dState.prevX = e.clientX;
      garage3dState.prevY = e.clientY;
    });
    window.addEventListener("pointerup", () => { garage3dState.isDragging = false; });
    window.addEventListener("pointermove", (e) => {
      if (!garage3dState.isDragging) return;
      garage3dState.targetRotY += (e.clientX - garage3dState.prevX) * 0.01;
      garage3dState.targetRotX = Math.max(-0.15, Math.min(0.95, garage3dState.targetRotX + (e.clientY - garage3dState.prevY) * 0.008));
      garage3dState.prevX = e.clientX;
      garage3dState.prevY = e.clientY;
    });
    renderer.domElement.addEventListener("wheel", (e) => {
      e.preventDefault();
      garage3dState.targetZoom = Math.max(1.2, Math.min(12, garage3dState.targetZoom + e.deltaY * 0.005));
    }, { passive: false });
  }

  const targetId = initialCarId || garage3dState.currentCarId || cars[0].id;
  load3dCar(targetId);
  const select = document.getElementById("garage3dCarSelect");
  if (select) select.value = targetId;
  animate3dGarage();
}

function load3dCar(carId) {
  const car = cars.find((c) => c.id === carId);
  const { scene, THREE } = { scene: garage3dState.scene, THREE: window.THREE };
  if (!scene || !car) return;

  garage3dState.currentCarId = car.id;
  if (garage3dState.carGroup) scene.remove(garage3dState.carGroup);

  const glbUrl = CAR_GLB_MODELS[car.id];
  if (glbUrl && THREE && typeof THREE.GLTFLoader === "function") {
    const loader = new THREE.GLTFLoader();
    loader.load(
      glbUrl,
      (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 4.6 / maxDim;
        model.scale.setScalar(scale);
        box.setFromObject(model);
        const center = new THREE.Vector3();
        box.getCenter(center);
        model.position.sub(center);
        model.position.y += (box.max.y - box.min.y) * 0.5;
        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        garage3dState.carGroup = model;
        garage3dState.swapScale = 0.85;
        scene.add(model);
        update3dBadge(car);
      },
      undefined,
      () => {
        garage3dState.carGroup = build3dCarModel(car);
        garage3dState.swapScale = 0.72;
        scene.add(garage3dState.carGroup);
        update3dBadge(car);
      }
    );
    return;
  }

  garage3dState.carGroup = build3dCarModel(car);
  garage3dState.swapScale = 0.72;
  garage3dState.carGroup.scale.setScalar(garage3dState.swapScale);
  scene.add(garage3dState.carGroup);

  const picker = document.getElementById("garage3dColorPicker");
  if (picker) picker.value = colorFromCarName(car);
  update3dBadge(car);
}

function animate3dGarage() {
  cancelAnimationFrame(garage3dState.rafId);
  const tick = () => {
    garage3dState.rafId = requestAnimationFrame(tick);
    if (garage3dState.autoRotate && !garage3dState.isDragging && garage3dState.viewMode === "exterior") {
      garage3dState.targetRotY += 0.006;
    }

    garage3dState.rotY += (garage3dState.targetRotY - garage3dState.rotY) * 0.09;
    garage3dState.rotX += (garage3dState.targetRotX - garage3dState.rotX) * 0.09;
    garage3dState.zoom += (garage3dState.targetZoom - garage3dState.zoom) * 0.09;

    if (garage3dState.carGroup && garage3dState.swapScale < 1) {
      garage3dState.swapScale += (1 - garage3dState.swapScale) * 0.14;
      garage3dState.carGroup.scale.setScalar(garage3dState.swapScale);
    }

    const { camera, renderer, scene, zoom, rotX, rotY, viewMode } = garage3dState;
    if (!camera || !renderer || !scene) return;

    if (viewMode === "interior") {
      camera.position.set(
        -0.55 + Math.sin(rotY) * 0.35,
        1.22 + rotX * 0.25,
        0.16 + Math.cos(rotY) * 0.35
      );
      camera.lookAt(1.05, 0.98, 0.0);
    } else {
      camera.position.set(
        Math.sin(rotY) * Math.cos(rotX) * zoom,
        Math.sin(rotX) * zoom + 0.65,
        Math.cos(rotY) * Math.cos(rotX) * zoom
      );
      camera.lookAt(0, 0.85, 0);
    }
    renderer.render(scene, camera);
  };
  tick();
}

function bindEvents() {
  bindRipples();

  document.getElementById("searchInput").addEventListener("input", renderCars);
  ["brandFilter", "pricePresetFilter", "yearFilter", "fuelFilter", "transmissionFilter", "typeFilter", "sortFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderCars);
  });

  const range = document.getElementById("maxPriceRange");
  range.addEventListener("input", () => {
    document.getElementById("maxPriceLabel").textContent = formatUSD(range.value);
    renderCars();
  });

  document.getElementById("resetAllBtn").addEventListener("click", () => {
    selectedCategory = "all";
    document.querySelectorAll(".cat-card").forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
    document.getElementById("searchInput").value = "";
    ["brandFilter", "pricePresetFilter", "yearFilter", "fuelFilter", "transmissionFilter", "typeFilter"].forEach((id) => {
      document.getElementById(id).value = "all";
    });
    document.getElementById("sortFilter").value = "default";
    range.value = 250000;
    document.getElementById("maxPriceLabel").textContent = "$250,000";
    renderCars();
  });

  document.querySelectorAll(".cat-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedCategory = btn.dataset.category;
      document.querySelectorAll(".cat-card").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCars();
      document.getElementById("cars").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("openFavoritesBtn").addEventListener("click", () => {
    renderFavorites();
    openModal("favoritesModal");
  });

  document.getElementById("openCartBtn").addEventListener("click", () => {
    renderCart();
    openModal("cartModal");
  });

  document.getElementById("open3dGarageBtn")?.addEventListener("click", () => {
    openModal("garage3dModal");
    init3dGarage();
  });

  document.getElementById("garage3dSearchInput")?.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    const matched = !q
      ? cars
      : cars.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.brand.toLowerCase().includes(q) ||
            c.model.toLowerCase().includes(q) ||
            c.id.toLowerCase().includes(q)
        );
    populate3dSelect(matched);
    if (matched.length) {
      const first = matched[0];
      document.getElementById("garage3dCarSelect").value = first.id;
      load3dCar(first.id);
    }
  });

  document.getElementById("garage3dCarSelect")?.addEventListener("change", (e) => {
    if (e.target.value) load3dCar(e.target.value);
  });

  document.getElementById("viewExteriorBtn")?.addEventListener("click", () => set3dViewMode("exterior"));
  document.getElementById("viewInteriorBtn")?.addEventListener("click", () => set3dViewMode("interior"));

  document.getElementById("toggleAutoRotateBtn")?.addEventListener("click", () => {
    garage3dState.autoRotate = !garage3dState.autoRotate;
    showToast(garage3dState.autoRotate ? "3D avto-aylanish yoqildi." : "3D avto-aylanish to‘xtatildi.");
  });

  document.getElementById("toggleHeadlightsBtn")?.addEventListener("click", () => {
    garage3dState.headlightsOn = !garage3dState.headlightsOn;
    const [headMat, tailMat] = garage3dState.lightMeshes;
    if (headMat) {
      headMat.color.set(garage3dState.headlightsOn ? "#fff8d6" : "#383b44");
      headMat.emissive.set(garage3dState.headlightsOn ? "#ffd86b" : "#000000");
      headMat.emissiveIntensity = garage3dState.headlightsOn ? 2.4 : 0;
    }
    if (tailMat) {
      tailMat.color.set(garage3dState.headlightsOn ? "#ff2a2a" : "#4a1b1b");
      tailMat.emissive.set(garage3dState.headlightsOn ? "#e01a1a" : "#000000");
      tailMat.emissiveIntensity = garage3dState.headlightsOn ? 2.0 : 0;
    }
  });

  document.getElementById("garage3dColorPicker")?.addEventListener("input", (e) => {
    if (garage3dState.bodyMat) {
      garage3dState.bodyMat.color.set(e.target.value);
    }
  });

  document.getElementById("purchaseForm").addEventListener("submit", submitOrder);

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach((m) => closeModal(m.id));
    }
  });

  document.getElementById("editAddressBtn").addEventListener("click", () => {
    const current = document.getElementById("companyAddressLabel").textContent;
    const nextAddr = prompt("Yangi manzilni kiriting:", current);
    if (nextAddr && nextAddr.trim()) {
      const clean = nextAddr.trim();
      localStorage.setItem(STORAGE_KEYS.ADDRESS, clean);
      document.getElementById("companyAddressLabel").textContent = clean;
      if (companyMarker) companyMarker.setPopupContent(`<strong>AVTO MARKET</strong><br/>${clean}`).openPopup();
      showToast("Manzil yangilandi.");
    }
  });

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  hamburger.addEventListener("click", () => navMenu.classList.toggle("open"));
  navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navMenu.classList.remove("open")));

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  const scrollProgress = document.getElementById("scrollProgress");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${Math.min((y / docHeight) * 100, 100)}%`;
    }

    navbar.classList.toggle("scrolled", y > 24);
    backToTop.classList.toggle("visible", y > 450);

    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      if (y >= top && y < top + height) {
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${sec.id}`));
      }
    });
  });

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("visible")),
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

window.addEventListener("DOMContentLoaded", () => {
  updateBadges();
  renderCars();
  initCompanyMap();
  bindEvents();
  requestAnimationFrame(() => {
    const hero = document.querySelector(".hero");
    if (hero) hero.classList.add("hero-ready");
  });
  setTimeout(() => document.getElementById("preloader").classList.add("done"), 350);
});
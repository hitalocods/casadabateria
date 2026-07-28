/**
 * Casa das Baterias — Application Logic
 * Interactive Vehicle Battery Finder, Catalog Modals, Cart Management, Mobile Nav
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. VEHICLE DATABASE
  // ==========================================
  const vehicleData = {
    carro: {
      "Fiat": ["Palio", "Uno", "Strada", "Toro", "Onix / Mobis", "Cronos", "Pulse", "Fastback", "Siena"],
      "Volkswagen": ["Gol", "Polo", "Fox", "Saveiro", "T-Cross", "Nivus", "Virtus", "Jetta", "Amarok"],
      "Chevrolet": ["Onix", "Prisma", "S10", "Tracker", "Spin", "Cruze", "Celta", "Montana", "Equinox"],
      "Ford": ["Ka", "Fiesta", "EcoSport", "Ranger", "Focus", "Territory", "Maverick"],
      "Toyota": ["Corolla", "Hilux", "Etios", "Yaris", "SW4", "Corolla Cross", "RAV4"],
      "Honda": ["Civic", "HR-V", "Fit", "City", "WR-V", "CR-V"],
      "Hyundai": ["HB20", "Creta", "Tucson", "IX35", "HB20S", "Santa Fe"],
      "Renault": ["Kwids", "Sandero", "Logan", "Duster", "Captur", "Master", "Oroch"],
      "Jeep": ["Renegade", "Compass", "Commander"]
    },
    moto: {
      "Honda": ["CG 160 Titan / Fan", "Biz 125", "NXR 160 Bros", "XRE 300 / 190", "CB 300R / Twister", "Pop 110i", "PCX 150"],
      "Yamaha": ["YBR 125 / Factor", "Fazer 250", "Crosser 150", "Lander 250", "MT-03", "NMAX 160"],
      "BMW": ["G 310 GS", "F 850 GS", "R 1250 GS"],
      "Kawasaki": ["Ninja 300 / 400", "Z400", "Z900"]
    },
    pesado: {
      "Mercedes-Benz": ["Accelo", "Atego", "Actros", "Axor", "Sprinter"],
      "Volvo": ["FH 460 / 540", "VM 270 / 330", "FMX"],
      "Scania": ["R 450 / 540", "G 410", "P 360"],
      "Volkswagen / MAN": ["Constellation", "Delivery", "Worker"]
    },
    estacionaria: {
      "SMS / Legrand": ["Nobreak Manager III", "Nobreak Sinus Triad", "Estacionária 12V 45Ah"],
      "APC": ["Smart-UPS 1500VA", "Back-UPS 700VA"],
      "Intelbras": ["Nobreak DNB 1.5kVA", "Nobreak Gate"]
    }
  };

  // Battery Catalog Recommendation Database
  const batteryCatalog = [
    {
      id: "moura-60ah",
      brand: "Moura",
      brandKey: "moura",
      name: "Bateria Moura 60Ah M60AD",
      ah: "60Ah",
      cca: "460A",
      warranty: "24 meses",
      price: "R$ 489,00",
      installments: "12x R$ 44,90",
      img: "assets/brand_moura.png",
      types: ["carro"]
    },
    {
      id: "heliar-60ah",
      brand: "Heliar",
      brandKey: "heliar",
      name: "Bateria Heliar 60Ah HG60DD",
      ah: "60Ah",
      cca: "480A",
      warranty: "24 meses",
      price: "R$ 479,00",
      installments: "12x R$ 43,90",
      img: "assets/brand_heliar.png",
      types: ["carro"]
    },
    {
      id: "pioneiro-60ah",
      brand: "Pioneiro",
      brandKey: "pioneiro",
      name: "Bateria Pioneiro 60Ah F60D",
      ah: "60Ah",
      cca: "440A",
      warranty: "18 meses",
      price: "R$ 419,00",
      installments: "12x R$ 38,50",
      img: "assets/brand_pioneiro.png",
      types: ["carro"]
    },
    {
      id: "cral-60ah",
      brand: "Cral",
      brandKey: "cral",
      name: "Bateria Cral 60Ah CL60D",
      ah: "60Ah",
      cca: "430A",
      warranty: "18 meses",
      price: "R$ 399,00",
      installments: "12x R$ 36,90",
      img: "assets/brand_cral.png",
      types: ["carro"]
    },
    {
      id: "zetta-60ah",
      brand: "Zetta",
      brandKey: "zetta",
      name: "Bateria Zetta 60Ah Z60D (Linha Moura)",
      ah: "60Ah",
      cca: "420A",
      warranty: "18 meses",
      price: "R$ 379,00",
      installments: "12x R$ 34,90",
      img: "assets/brand_zetta.png",
      types: ["carro"]
    },
    {
      id: "moura-moto-5ah",
      brand: "Moura",
      brandKey: "moura",
      name: "Bateria Moto Moura 5Ah MA5-D",
      ah: "5Ah",
      cca: "70A",
      warranty: "12 meses",
      price: "R$ 179,00",
      installments: "6x R$ 32,50",
      img: "assets/brand_moura.png",
      types: ["moto"]
    },
    {
      id: "pioneiro-pesada-150ah",
      brand: "Pioneiro",
      brandKey: "pioneiro",
      name: "Bateria Pioneiro 150Ah P150D",
      ah: "150Ah",
      cca: "950A",
      warranty: "15 meses",
      price: "R$ 890,00",
      installments: "12x R$ 81,90",
      img: "assets/brand_pioneiro.png",
      types: ["pesado"]
    }
  ];

  // ==========================================
  // 2. DYNAMIC DROPDOWNS
  // ==========================================
  const vehicleTypeSelect = document.getElementById('vehicleType');
  const vehicleBrandSelect = document.getElementById('vehicleBrand');
  const vehicleModelSelect = document.getElementById('vehicleModel');
  const batterySearchForm = document.getElementById('batterySearchForm');

  if (vehicleTypeSelect && vehicleBrandSelect && vehicleModelSelect) {

    // When vehicle type changes -> populate brands
    vehicleTypeSelect.addEventListener('change', (e) => {
      const type = e.target.value;
      vehicleBrandSelect.innerHTML = '<option value="" disabled selected>Selecione a marca</option>';
      vehicleModelSelect.innerHTML = '<option value="" disabled selected>Selecione o modelo</option>';
      vehicleModelSelect.disabled = true;

      if (type && vehicleData[type]) {
        const brands = Object.keys(vehicleData[type]);
        brands.forEach(brand => {
          const opt = document.createElement('option');
          opt.value = brand;
          opt.textContent = brand;
          vehicleBrandSelect.appendChild(opt);
        });
        vehicleBrandSelect.disabled = false;
      } else {
        vehicleBrandSelect.disabled = true;
      }
    });

    // When brand changes -> populate models
    vehicleBrandSelect.addEventListener('change', (e) => {
      const type = vehicleTypeSelect.value;
      const brand = e.target.value;
      vehicleModelSelect.innerHTML = '<option value="" disabled selected>Selecione o modelo</option>';

      if (type && brand && vehicleData[type] && vehicleData[type][brand]) {
        const models = vehicleData[type][brand];
        models.forEach(model => {
          const opt = document.createElement('option');
          opt.value = model;
          opt.textContent = model;
          vehicleModelSelect.appendChild(opt);
        });
        vehicleModelSelect.disabled = false;
      } else {
        vehicleModelSelect.disabled = true;
      }
    });

    // Handle Form Submit -> Open Search Result Modal
    batterySearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = vehicleTypeSelect.value;
      const brand = vehicleBrandSelect.value;
      const model = vehicleModelSelect.value;

      if (!type || !brand || !model) return;

      openSearchResultModal(type, brand, model);
    });
  }

  // ==========================================
  // 3. SEARCH RESULT MODAL
  // ==========================================
  const searchResultModal = document.getElementById('searchResultModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const searchModalSub = document.getElementById('searchModalSub');
  const searchModalResults = document.getElementById('searchModalResults');

  function openSearchResultModal(type, brand, model) {
    searchModalSub.textContent = `Veículo selecionado: ${brand} ${model} (${type.toUpperCase()})`;
    searchModalResults.innerHTML = '';

    // Filter batteries matching type
    const matches = batteryCatalog.filter(b => b.types.includes(type) || type === 'carro');

    matches.forEach(item => {
      const card = document.createElement('div');
      card.className = 'rec-battery-card';
      const waMsg = encodeURIComponent(`Olá, vi a recomendação no site para o veículo *${brand} ${model}* e tenho interesse na *${item.name}* (${item.price}).`);
      
      card.innerHTML = `
        <img src="${item.img}" alt="${item.name}" class="rec-battery-img">
        <div>
          <h4 class="rec-battery-name">${item.name}</h4>
          <div class="rec-battery-specs">
            <span><strong>Amperagem:</strong> ${item.ah}</span>
            <span><strong>Garantia:</strong> ${item.warranty}</span>
            <span><strong>CCA:</strong> ${item.cca}</span>
          </div>
        </div>
        <div style="text-align: right;">
          <div class="rec-battery-price">${item.price}</div>
          <small style="color: #64748b; font-size: 0.75rem;">${item.installments}</small>
          <div style="margin-top: 0.5rem; display: flex; gap: 0.5rem; justify-content: flex-end;">
            <button class="btn btn-yellow add-cart-btn" style="padding: 0.5rem 0.75rem; font-size: 0.8rem;" data-id="${item.id}">
              <i class="fa-solid fa-cart-plus"></i>
            </button>
            <a href="https://wa.me/55899994326376?text=${waMsg}" target="_blank" class="btn btn-navy" style="padding: 0.5rem 0.85rem; font-size: 0.8rem;">
              <i class="fa-brands fa-whatsapp"></i> Pedir
            </a>
          </div>
        </div>
      `;
      searchModalResults.appendChild(card);
    });

    searchResultModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Attach add to cart handlers inside modal
    document.querySelectorAll('.add-cart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        incrementCart();
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Adicionado';
        btn.style.backgroundColor = '#22C55E';
        btn.style.color = '#FFF';
        setTimeout(() => {
          btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i>';
          btn.style.backgroundColor = '';
          btn.style.color = '';
        }, 1500);
      });
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      searchResultModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  searchResultModal.addEventListener('click', (e) => {
    if (e.target === searchResultModal) {
      searchResultModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ==========================================
  // 4. CATALOG MODAL ("VER TODOS OS PRODUTOS")
  // ==========================================
  const catalogModal = document.getElementById('catalogModal');
  const btnVerTodos = document.getElementById('btnVerTodos');
  const catalogCloseBtn = document.getElementById('catalogCloseBtn');
  const catalogGrid = document.getElementById('catalogGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');

  function renderCatalog(filterKey = 'todos') {
    if (!catalogGrid) return;
    catalogGrid.innerHTML = '';

    const items = filterKey === 'todos' 
      ? batteryCatalog 
      : batteryCatalog.filter(b => b.brandKey === filterKey);

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'brand-card';
      card.style.flexDirection = 'column';
      card.style.alignItems = 'flex-start';
      card.style.padding = '1.25rem';
      
      const waMsg = encodeURIComponent(`Olá, gostaria de pedir a bateria *${item.name}* (${item.price}).`);

      card.innerHTML = `
        <img src="${item.img}" alt="${item.name}" style="height: 50px; margin-bottom: 0.75rem; object-fit: contain;">
        <h4 style="font-family: var(--font-headline); font-size: 1rem; color: var(--navy-primary); margin-bottom: 0.25rem;">${item.name}</h4>
        <p style="font-size: 0.825rem; color: #64748b; margin-bottom: 0.75rem;">Garantia: ${item.warranty} | ${item.cca} CCA</p>
        <div style="margin-top: auto; width: 100%; display: flex; justify-content: space-between; align-items: center;">
          <span style="font-weight: 800; font-size: 1.1rem; color: var(--navy-primary);">${item.price}</span>
          <a href="https://wa.me/55899994326376?text=${waMsg}" target="_blank" class="btn btn-yellow" style="padding: 0.4rem 0.75rem; font-size: 0.75rem;">
            <i class="fa-brands fa-whatsapp"></i> Comprar
          </a>
        </div>
      `;
      catalogGrid.appendChild(card);
    });
  }

  if (btnVerTodos) {
    btnVerTodos.addEventListener('click', () => {
      renderCatalog('todos');
      catalogModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (catalogCloseBtn) {
    catalogCloseBtn.addEventListener('click', () => {
      catalogModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  catalogModal.addEventListener('click', (e) => {
    if (e.target === catalogModal) {
      catalogModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderCatalog(tab.dataset.filter);
    });
  });

  // Clicking on brand cards in grid filters catalog and opens modal!
  document.querySelectorAll('.brand-card[data-brand]').forEach(card => {
    card.addEventListener('click', () => {
      const brandName = card.dataset.brand.toLowerCase();
      // Set active tab
      filterTabs.forEach(t => {
        if (t.dataset.filter === brandName) {
          t.classList.add('active');
        } else {
          t.classList.remove('active');
        }
      });
      renderCatalog(brandName);
      catalogModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // "SAIBA MAIS" button smooth scroll to contact
  const btnSaibaMais = document.getElementById('btnSaibaMais');
  if (btnSaibaMais) {
    btnSaibaMais.addEventListener('click', () => {
      const target = document.getElementById('contato');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ==========================================
  // 5. CART BADGE MANAGEMENT
  // ==========================================
  let cartCount = 0;
  const cartBadge = document.getElementById('cartBadge');
  const cartBtn = document.getElementById('cartBtn');

  function incrementCart() {
    cartCount++;
    if (cartBadge) {
      cartBadge.textContent = cartCount;
      cartBadge.style.transform = 'scale(1.3)';
      setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
    }
  }

  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      if (cartCount === 0) {
        alert("Seu carrinho está vazio. Selecione o modelo do seu veículo ou escolha uma bateria no nosso catálogo!");
      } else {
        const waMsg = encodeURIComponent(`Olá, selecionei ${cartCount} item(ns) no site da Casa das Baterias e gostaria de concluir meu pedido!`);
        window.open(`https://wa.me/55899994326376?text=${waMsg}`, '_blank');
      }
    });
  }

  // ==========================================
  // 6. MOBILE NAVIGATION DRAWER
  // ==========================================
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
  const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');

  function toggleMobileMenu(open) {
    if (open) {
      mobileMenuOverlay.classList.add('active');
      mobileMenuDrawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      mobileMenuOverlay.classList.remove('active');
      mobileMenuDrawer.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (mobileMenuToggle) mobileMenuToggle.addEventListener('click', () => toggleMobileMenu(true));
  if (mobileMenuClose) mobileMenuClose.addEventListener('click', () => toggleMobileMenu(false));
  if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', () => toggleMobileMenu(false));

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(false));
  });

  // ==========================================
  // 7. ACTIVE NAVIGATION ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset + 150;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

});

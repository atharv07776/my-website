// ============================================================================
// APP LOGIC: EcoRoots & FloraPulse
// Project Team: Atharv Kr. Pandey (Team Leader), Manvesh Pratap Rao, Deepansh, Ankit Kumar, Aditya Singh, Azeem Khan
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 1. STATE MANAGEMENT
  const state = {
    currentCity: "delhi",
    matcherSelection: {
      space: "balcony",
      sunlight: "full-sun",
      maintenance: "low",
      superpower: "oxygen"
    },
    catalogFilters: {
      search: "",
      category: "all",
      superpower: "all",
      tag: "all"
    },
    activeSlideIndex: 0,
    leafletMap: null,
    chartInstance: null,
    completedChecklist: new Set()
  };

  // ============================================================================
  // 2. LIVE ENVIRONMENTAL & AQI DASHBOARD
  // ============================================================================
  const citySelect = document.getElementById('citySelect');
  const tickerCityName = document.getElementById('tickerCityName');
  const tickerAqiValue = document.getElementById('tickerAqiValue');
  const tickerTempValue = document.getElementById('tickerTempValue');

  const dashAqiNumber = document.getElementById('dashAqiNumber');
  const dashStatusBadge = document.getElementById('dashStatusBadge');
  const dashAqiBar = document.getElementById('dashAqiBar');
  const dashWeatherText = document.getElementById('dashWeatherText');
  const dashTempText = document.getElementById('dashTempText');
  const dashPm25 = document.getElementById('dashPm25');
  const dashPm10 = document.getElementById('dashPm10');
  const dashCo2 = document.getElementById('dashCo2');
  const dashCanopy = document.getElementById('dashCanopy');
  const dashPriorityPollutant = document.getElementById('dashPriorityPollutant');
  const dashRecommendation = document.getElementById('dashRecommendation');
  const dashTopPicksList = document.getElementById('dashTopPicksList');

  function updateCityDashboard(cityKey) {
    const data = CITIES_DATA[cityKey];
    if (!data) return;

    state.currentCity = cityKey;

    // Ticker
    if (tickerCityName) tickerCityName.textContent = data.name;
    if (tickerAqiValue) {
      tickerAqiValue.textContent = `${data.aqi} (${data.status.split('/')[0].trim()})`;
      tickerAqiValue.className = data.aqi > 200 ? "text-rose-400 font-bold" : (data.aqi > 100 ? "text-amber-400 font-bold" : "text-emerald-400 font-bold");
    }
    if (tickerTempValue) tickerTempValue.textContent = `${data.temp}°C`;

    // Dashboard Cards
    if (dashAqiNumber) dashAqiNumber.textContent = data.aqi;
    if (dashStatusBadge) {
      dashStatusBadge.textContent = data.status;
      dashStatusBadge.className = `text-xs font-bold px-3 py-1 rounded-full border ${data.statusColor}`;
    }
    if (dashAqiBar) {
      const percentage = Math.min(100, Math.round((data.aqi / 350) * 100));
      dashAqiBar.style.width = `${percentage}%`;
    }
    if (dashWeatherText) dashWeatherText.textContent = data.weather;
    if (dashTempText) dashTempText.textContent = `${data.temp}°C`;
    if (dashPm25) dashPm25.innerHTML = `${data.pm25} <span class="text-xs font-normal text-slate-400">µg/m³</span>`;
    if (dashPm10) dashPm10.innerHTML = `${data.pm10} <span class="text-xs font-normal text-slate-400">µg/m³</span>`;
    if (dashCo2) dashCo2.innerHTML = `${data.co2} <span class="text-xs font-normal text-slate-400">ppm</span>`;
    if (dashCanopy) dashCanopy.textContent = `${data.canopyCover}%`;
    if (dashPriorityPollutant) dashPriorityPollutant.textContent = data.priorityPollutant;
    if (dashRecommendation) dashRecommendation.textContent = data.recommendation;

    // Top picks chips
    if (dashTopPicksList) {
      dashTopPicksList.innerHTML = '';
      data.topPicks.forEach(plantId => {
        const plant = NATIVE_PLANTS_DATABASE.find(p => p.id === plantId);
        if (plant) {
          const btn = document.createElement('button');
          btn.className = "px-3 py-1 rounded-lg text-xs font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 transition flex items-center gap-1.5 cursor-pointer";
          btn.innerHTML = `<i data-lucide="leaf" class="w-3 h-3"></i> <span>${plant.commonName.split('/')[0].trim()}</span>`;
          btn.onclick = () => openPlantModal(plant.id);
          dashTopPicksList.appendChild(btn);
        }
      });
      if (window.lucide) lucide.createIcons();
    }

    // Update Chart
    updateChartData(data.aqi, data.canopyCover);
  }

  if (citySelect) {
    citySelect.addEventListener('change', (e) => {
      updateCityDashboard(e.target.value);
    });
  }

  // ============================================================================
  // 3. CHART.JS ENVIRONMENTAL TREND CHART
  // ============================================================================
  function initChart() {
    const ctx = document.getElementById('aqiTrendChart');
    if (!ctx) return;

    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
    const currentAqi = CITIES_DATA["delhi"].aqi;

    state.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Ambient AQI',
            data: [currentAqi - 30, currentAqi - 15, currentAqi + 20, currentAqi - 5, currentAqi + 12, currentAqi - 10, currentAqi],
            borderColor: '#f59e0b',
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            fill: true,
            tension: 0.35,
            borderWidth: 2,
            pointRadius: 3
          },
          {
            label: 'Native Canopy Deficit %',
            data: [65, 64, 66, 65, 63, 64, 62],
            borderColor: '#10b981',
            borderDash: [4, 4],
            backgroundColor: 'transparent',
            tension: 0.2,
            borderWidth: 1.5,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              boxWidth: 12,
              font: { size: 10 },
              color: '#94a3b8'
            }
          },
          tooltip: {
            backgroundColor: '#0f172a',
            titleColor: '#f1f5f9',
            bodyColor: '#34d399',
            borderColor: '#334155',
            borderWidth: 1
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255,255,255,0.05)' },
            ticks: { color: '#64748b', font: { size: 10 } }
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.05)' },
            ticks: { color: '#64748b', font: { size: 10 } }
          }
        }
      }
    });
  }

  function updateChartData(baseAqi, canopy) {
    if (!state.chartInstance) return;
    const chart = state.chartInstance;
    const variation = [
      Math.round(baseAqi * 0.9),
      Math.round(baseAqi * 0.95),
      Math.round(baseAqi * 1.05),
      Math.round(baseAqi * 0.98),
      Math.round(baseAqi * 1.02),
      Math.round(baseAqi * 0.96),
      baseAqi
    ];
    chart.data.datasets[0].data = variation;
    chart.data.datasets[0].borderColor = baseAqi > 200 ? '#f43f5e' : (baseAqi > 100 ? '#f59e0b' : '#10b981');
    chart.update();
  }

  // ============================================================================
  // 4. SMART PLANT MATCHER / WIZARD
  // ============================================================================
  function setupQuizGroup(containerId, stateKey) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const buttons = container.querySelectorAll('.quiz-btn');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.matcherSelection[stateKey] = btn.getAttribute('data-val');
      });
    });
  }

  setupQuizGroup('groupSpace', 'space');
  setupQuizGroup('groupSunlight', 'sunlight');
  setupQuizGroup('groupMaintenance', 'maintenance');
  setupQuizGroup('groupSuperpower', 'superpower');

  const btnComputeMatch = document.getElementById('btnComputeMatch');
  const matchCardsGrid = document.getElementById('matchCardsGrid');

  function calculateMatches() {
    const { space, sunlight, maintenance, superpower } = state.matcherSelection;

    const scoredPlants = NATIVE_PLANTS_DATABASE.map(plant => {
      let score = 0;
      let reasons = [];

      // Space check (weight: 40)
      if (plant.spaceRequired.includes(space)) {
        score += 40;
        reasons.push(`Perfect for ${space.toUpperCase()} space constraints`);
      } else {
        score += 5;
      }

      // Sunlight check (weight: 25)
      if (plant.sunlight === sunlight) {
        score += 25;
        reasons.push(`Thrives under ${sunlight.replace('-', ' ')} exposure`);
      } else if (plant.sunlight === "full-sun" && sunlight === "partial-sun") {
        score += 15;
      } else {
        score += 5;
      }

      // Maintenance check (weight: 15)
      if (plant.maintenance === maintenance) {
        score += 15;
        reasons.push(`Matches your ${maintenance} maintenance preference`);
      } else {
        score += 8;
      }

      // Superpower check (weight: 20)
      if (plant.superpower === superpower) {
        score += 20;
        reasons.push(`Delivers optimal ${superpower.replace('-', ' ')} impact`);
      } else {
        score += 10;
      }

      return {
        ...plant,
        matchScore: Math.min(99, score),
        primaryReason: reasons[0] || "Resilient indigenous companion"
      };
    });

    // Sort descending by matchScore
    scoredPlants.sort((a, b) => b.matchScore - a.matchScore);
    const topThree = scoredPlants.slice(0, 3);

    renderMatchCards(topThree);
  }

  function renderMatchCards(plants) {
    if (!matchCardsGrid) return;
    matchCardsGrid.innerHTML = '';

    plants.forEach((plant, index) => {
      const card = document.createElement('div');
      card.className = "glass-card p-5 rounded-2xl border flex flex-col justify-between relative overflow-hidden transition transform hover:-translate-y-1";
      card.style.borderColor = index === 0 ? "rgba(52, 211, 153, 0.6)" : "rgba(255, 255, 255, 0.1)";

      card.innerHTML = `
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${index === 0 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-300'}">
              #${index + 1} Best Choice
            </span>
            <span class="text-sm font-black font-heading text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-lg border border-emerald-800">
              ${plant.matchScore}% Match
            </span>
          </div>

          <div class="relative h-36 rounded-xl overflow-hidden mb-3 border border-slate-700">
            <img src="${plant.image}" alt="${plant.commonName}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            <span class="absolute bottom-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900/90 text-emerald-300 border border-emerald-500/30">
              ${plant.badge}
            </span>
          </div>

          <h4 class="font-heading font-black text-lg text-white">${plant.commonName}</h4>
          <div class="text-xs font-medium text-emerald-400 italic mb-2">${plant.botanicalName} (${plant.hindiName})</div>
          
          <p class="text-xs text-slate-300 leading-relaxed mb-4">
            ${plant.primaryReason}. ${plant.desc.substring(0, 85)}...
          </p>

          <div class="grid grid-cols-2 gap-2 text-[11px] bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 mb-4">
            <div><span class="text-slate-400">Sun:</span> <strong class="text-white">${plant.sunlight.replace('-', ' ')}</strong></div>
            <div><span class="text-slate-400">Care:</span> <strong class="text-white">${plant.maintenance}</strong></div>
            <div><span class="text-slate-400">Oxygen:</span> <span class="text-emerald-400">${plant.oxygenOutput.slice(0, 6)}</span></div>
            <div><span class="text-slate-400">Height:</span> <strong class="text-white">${plant.matureHeight.split(' ')[0]}m</strong></div>
          </div>
        </div>

        <button onclick="openPlantModal('${plant.id}')" class="w-full py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center justify-center gap-1.5 shadow-md shadow-emerald-900/30">
          <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
          <span>View Planting Blueprint</span>
        </button>
      `;

      matchCardsGrid.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();
  }

  if (btnComputeMatch) {
    btnComputeMatch.addEventListener('click', () => {
      calculateMatches();
      showToast("🌿 Match computed based on your ecological parameters!");
      // Smooth scroll to match results
      const resultsEl = document.getElementById('matchResultsContainer');
      if (resultsEl) {
        resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // ============================================================================
  // 5. NATIVE PLANT CATALOG & SEARCH ENGINE
  // ============================================================================
  const plantsGrid = document.getElementById('plantsGrid');
  const plantSearchInput = document.getElementById('plantSearchInput');
  const filterCategory = document.getElementById('filterCategory');
  const filterSuperpower = document.getElementById('filterSuperpower');
  const btnResetFilters = document.getElementById('btnResetFilters');
  const plantsCountText = document.getElementById('plantsCountText');

  function renderCatalog() {
    if (!plantsGrid) return;

    const searchTerm = state.catalogFilters.search.toLowerCase().trim();
    const category = state.catalogFilters.category;
    const superpower = state.catalogFilters.superpower;
    const tag = state.catalogFilters.tag;

    const filtered = NATIVE_PLANTS_DATABASE.filter(plant => {
      // Search
      const matchesSearch = !searchTerm || 
        plant.commonName.toLowerCase().includes(searchTerm) ||
        plant.botanicalName.toLowerCase().includes(searchTerm) ||
        plant.hindiName.toLowerCase().includes(searchTerm) ||
        plant.desc.toLowerCase().includes(searchTerm);

      // Category
      const matchesCategory = category === 'all' || plant.category === category;

      // Superpower
      const matchesSuperpower = superpower === 'all' || plant.superpower === superpower;

      // Tag filter
      let matchesTag = true;
      if (tag === 'balcony') matchesTag = plant.spaceRequired.includes('balcony');
      else if (tag === 'low-water') matchesTag = plant.waterNeed.toLowerCase().includes('low') || plant.waterNeed.toLowerCase().includes('minimal');
      else if (tag === 'street') matchesTag = plant.spaceRequired.includes('street');
      else if (tag === 'indoor') matchesTag = plant.category === 'indoor' || plant.spaceRequired.includes('indoor');

      return matchesSearch && matchesCategory && matchesSuperpower && matchesTag;
    });

    plantsGrid.innerHTML = '';

    if (plantsCountText) {
      plantsCountText.textContent = `Showing ${filtered.length} of ${NATIVE_PLANTS_DATABASE.length} Native Plants`;
    }

    if (filtered.length === 0) {
      plantsGrid.innerHTML = `
        <div class="col-span-full text-center py-12 glass-card rounded-2xl border border-slate-800">
          <i data-lucide="trees" class="w-12 h-12 text-slate-500 mx-auto mb-3"></i>
          <p class="text-slate-300 font-semibold">No native plants matched your specific filters.</p>
          <button id="btnEmptyReset" class="mt-3 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition">
            Clear Filters
          </button>
        </div>
      `;
      const btnEmptyReset = document.getElementById('btnEmptyReset');
      if (btnEmptyReset) {
        btnEmptyReset.addEventListener('click', resetAllFilters);
      }
      if (window.lucide) lucide.createIcons();
      return;
    }

    filtered.forEach(plant => {
      const card = document.createElement('div');
      card.className = "glass-card p-4 rounded-2xl border border-slate-800/80 flex flex-col justify-between group";

      card.innerHTML = `
        <div>
          <!-- Thumbnail Image -->
          <div class="relative h-44 rounded-xl overflow-hidden mb-3 border border-slate-700">
            <img src="${plant.image}" alt="${plant.commonName}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            
            <span class="absolute top-2.5 right-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/90 text-emerald-300 border border-emerald-500/40">
              ${plant.category.toUpperCase()}
            </span>

            <span class="absolute bottom-2 left-2 text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800/80">
              ${plant.badge}
            </span>
          </div>

          <!-- Titles -->
          <h4 class="font-heading font-black text-lg text-white group-hover:text-emerald-400 transition">${plant.commonName}</h4>
          <div class="text-xs font-medium text-emerald-400 italic mb-2">${plant.botanicalName} (${plant.hindiName})</div>
          
          <p class="text-xs text-slate-300 line-clamp-2 mb-3">
            ${plant.desc}
          </p>

          <!-- Quick Metrics Bar -->
          <div class="space-y-1.5 text-[11px] bg-slate-900/70 p-2.5 rounded-xl border border-slate-800 mb-4">
            <div class="flex justify-between">
              <span class="text-slate-400">Oxygen Output:</span>
              <span class="text-emerald-400 font-bold">${plant.oxygenOutput.slice(0, 6)}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Carbon Sink:</span>
              <span class="text-teal-400 font-bold">${plant.carbonSink.slice(0, 6)}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-slate-400">Water Need:</span>
              <span class="text-slate-300">${plant.waterNeed.split(' ')[0]}</span>
            </div>
          </div>
        </div>

        <button onclick="openPlantModal('${plant.id}')" class="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white transition flex items-center justify-center gap-1.5 border border-slate-700">
          <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
          <span>Planting Blueprint & Care</span>
        </button>
      `;

      plantsGrid.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();
  }

  function resetAllFilters() {
    state.catalogFilters.search = "";
    state.catalogFilters.category = "all";
    state.catalogFilters.superpower = "all";
    state.catalogFilters.tag = "all";

    if (plantSearchInput) plantSearchInput.value = "";
    if (filterCategory) filterCategory.value = "all";
    if (filterSuperpower) filterSuperpower.value = "all";

    document.querySelectorAll('.quick-tag-btn').forEach(btn => {
      btn.classList.remove('bg-emerald-700', 'text-white');
      btn.classList.add('bg-slate-800', 'text-slate-400');
    });

    renderCatalog();
  }

  if (plantSearchInput) {
    plantSearchInput.addEventListener('input', (e) => {
      state.catalogFilters.search = e.target.value;
      renderCatalog();
    });
  }

  if (filterCategory) {
    filterCategory.addEventListener('change', (e) => {
      state.catalogFilters.category = e.target.value;
      renderCatalog();
    });
  }

  if (filterSuperpower) {
    filterSuperpower.addEventListener('change', (e) => {
      state.catalogFilters.superpower = e.target.value;
      renderCatalog();
    });
  }

  if (btnResetFilters) {
    btnResetFilters.addEventListener('click', resetAllFilters);
  }

  // Quick tag buttons
  document.querySelectorAll('.quick-tag-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tag = btn.getAttribute('data-filter');
      if (state.catalogFilters.tag === tag) {
        state.catalogFilters.tag = "all";
        btn.classList.remove('bg-emerald-700', 'text-white');
        btn.classList.add('bg-slate-800', 'text-slate-400');
      } else {
        document.querySelectorAll('.quick-tag-btn').forEach(b => {
          b.classList.remove('bg-emerald-700', 'text-white');
          b.classList.add('bg-slate-800', 'text-slate-400');
        });
        btn.classList.add('bg-emerald-700', 'text-white');
        btn.classList.remove('bg-slate-800', 'text-slate-400');
        state.catalogFilters.tag = tag;
      }
      renderCatalog();
    });
  });

  // ============================================================================
  // 6. INTERACTIVE PLANTING GUIDE CHECKLIST & CONFETTI
  // ============================================================================
  const checklistItems = document.querySelectorAll('.checklist-item');
  const checklistProgressText = document.getElementById('checklistProgressText');

  checklistItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      const icon = item.querySelector('.check-icon i');
      if (state.completedChecklist.has(index)) {
        state.completedChecklist.delete(index);
        item.classList.remove('checked');
        if (icon) icon.classList.add('opacity-0');
      } else {
        state.completedChecklist.add(index);
        item.classList.add('checked');
        if (icon) icon.classList.remove('opacity-0');
      }

      const count = state.completedChecklist.size;
      if (checklistProgressText) {
        checklistProgressText.textContent = `${count} / 5 Completed`;
      }

      // If all 5 completed => Confetti celebration!
      if (count === 5 && window.confetti) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10b981', '#34d399', '#f59e0b', '#059669']
        });
        showToast("🎉 Outstanding! Your sapling has 95%+ survival probability!");
      }
    });
  });

  // ============================================================================
  // 7. LEAFLET INTERACTIVE ECO-MAP
  // ============================================================================
  function initLeafletMap() {
    const mapEl = document.getElementById('map');
    if (!mapEl) return;

    // Centered on Central India
    state.leafletMap = L.map('map', {
      center: [22.5, 78.9],
      zoom: 5,
      zoomControl: true,
      scrollWheelZoom: false
    });

    // Dark sleek tile layer (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; FloraPulse Project',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(state.leafletMap);

    // Custom Icon generator
    function createEcoIcon(color) {
      return L.divIcon({
        className: 'custom-eco-pin',
        html: `
          <div style="background-color: ${color}; width: 26px; height: 26px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 0 12px ${color}; display: flex; align-items: center; justify-content: center; font-size: 11px;">
            🌱
          </div>
        `,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      });
    }

    // Add markers from MAP_ECO_ZONES
    MAP_ECO_ZONES.forEach(zone => {
      const marker = L.marker([zone.lat, zone.lng], {
        icon: createEcoIcon(zone.color)
      }).addTo(state.leafletMap);

      const popupContent = `
        <div style="padding: 4px;">
          <strong style="color: #34d399; font-size: 13px;">${zone.name}</strong>
          <div style="font-size: 11px; color: #cbd5e1; margin-top: 3px;">AQI: <b style="color: #f59e0b">${zone.aqi}</b></div>
          <div style="font-size: 10px; color: #94a3b8; margin-top: 2px;">Climate: ${zone.climate.split(':')[0]}</div>
        </div>
      `;

      marker.bindPopup(popupContent);

      marker.on('click', () => {
        updateMapDossier(zone);
      });
    });

    // Quick map buttons
    document.querySelectorAll('.map-quick-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lat = parseFloat(btn.getAttribute('data-lat'));
        const lng = parseFloat(btn.getAttribute('data-lng'));
        const zoom = parseInt(btn.getAttribute('data-zoom'));
        if (state.leafletMap) {
          state.leafletMap.flyTo([lat, lng], zoom, { duration: 1.5 });
        }
      });
    });
  }

  function updateMapDossier(zone) {
    const dossierName = document.getElementById('dossierName');
    const dossierAqiBadge = document.getElementById('dossierAqiBadge');
    const dossierClimate = document.getElementById('dossierClimate');
    const dossierSoilRain = document.getElementById('dossierSoilRain');
    const dossierChallenge = document.getElementById('dossierChallenge');
    const dossierTrees = document.getElementById('dossierTrees');

    if (dossierName) dossierName.textContent = zone.name;
    if (dossierAqiBadge) dossierAqiBadge.textContent = `AQI ${zone.aqi}`;
    if (dossierClimate) dossierClimate.textContent = zone.climate;
    if (dossierSoilRain) dossierSoilRain.textContent = `${zone.annualRainfall} • ${zone.soilType}`;
    if (dossierChallenge) dossierChallenge.textContent = zone.ecologicalChallenge;

    if (dossierTrees) {
      dossierTrees.innerHTML = '';
      zone.recommendedTrees.forEach(treeName => {
        const badge = document.createElement('span');
        badge.className = "text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800";
        badge.textContent = treeName;
        dossierTrees.appendChild(badge);
      });
    }
  }

  // ============================================================================
  // 8. VIRTUAL TREE IMPACT CALCULATOR
  // ============================================================================
  const sliderTrees = document.getElementById('sliderTrees');
  const sliderYears = document.getElementById('sliderYears');
  const calcTreesCount = document.getElementById('calcTreesCount');
  const calcYearsCount = document.getElementById('calcYearsCount');

  const statCo2 = document.getElementById('statCo2');
  const statO2 = document.getElementById('statO2');
  const statCooling = document.getElementById('statCooling');
  const statBirds = document.getElementById('statBirds');

  function calculateImpact() {
    const trees = parseInt(sliderTrees ? sliderTrees.value : 15);
    const years = parseInt(sliderYears ? sliderYears.value : 5);

    if (calcTreesCount) calcTreesCount.textContent = `${trees} Trees`;
    if (calcYearsCount) calcYearsCount.textContent = `${years} Years`;

    // Calculations based on forestry metrics
    const co2Kg = Math.round(trees * years * 20); // ~20 kg CO2 / year / tree
    const o2Liters = Math.round(trees * years * 116.8); // oxygen output
    const coolingDeg = (Math.min(4.2, (trees * 0.05) * (1 + years * 0.08))).toFixed(1);
    const birdsSpecies = Math.min(65, Math.round(trees * 0.8 + years * 1.5));

    if (statCo2) statCo2.innerHTML = `${co2Kg.toLocaleString()} <span class="text-sm font-normal text-slate-400">kg</span>`;
    if (statO2) statO2.innerHTML = `${o2Liters.toLocaleString()} <span class="text-sm font-normal text-slate-400">Liters</span>`;
    if (statCooling) statCooling.innerHTML = `-${coolingDeg} <span class="text-sm font-normal text-slate-400">°C</span>`;
    if (statBirds) statBirds.innerHTML = `${birdsSpecies}+ <span class="text-sm font-normal text-slate-400">Species</span>`;

    // Update certificate preview data
    const certTreesPledged = document.getElementById('certTreesPledged');
    const certCo2 = document.getElementById('certCo2');
    const certO2 = document.getElementById('certO2');

    if (certTreesPledged) certTreesPledged.textContent = `${trees} Native Saplings`;
    if (certCo2) certCo2.textContent = `${co2Kg.toLocaleString()} kg CO2 Absorbed`;
    if (certO2) certO2.textContent = `${o2Liters.toLocaleString()} Liters Clean O2`;
  }

  if (sliderTrees) sliderTrees.addEventListener('input', calculateImpact);
  if (sliderYears) sliderYears.addEventListener('input', calculateImpact);

  const btnPledgeCertificate = document.getElementById('btnPledgeCertificate');
  const pledgeModal = document.getElementById('pledgeModal');
  const btnClosePledgeModal = document.getElementById('btnClosePledgeModal');

  if (btnPledgeCertificate && pledgeModal) {
    btnPledgeCertificate.addEventListener('click', () => {
      pledgeModal.classList.remove('hidden');
      if (window.confetti) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.5 }
        });
      }
    });
  }

  if (btnClosePledgeModal && pledgeModal) {
    btnClosePledgeModal.addEventListener('click', () => {
      pledgeModal.classList.add('hidden');
    });
  }

  // ============================================================================
  // 9. PRESENTATION SLIDESHOW MODE
  // ============================================================================
  const presentationModal = document.getElementById('presentationModal');
  const btnOpenPresentationTop = document.getElementById('btnOpenPresentationTop');
  const btnOpenPresentationHero = document.getElementById('btnOpenPresentationHero');
  const btnOpenPresentationFooter = document.getElementById('btnOpenPresentationFooter');
  const btnOpenPresentationMobile = document.getElementById('btnOpenPresentationMobile');
  const btnClosePresentation = document.getElementById('btnClosePresentation');

  const btnPrevSlide = document.getElementById('btnPrevSlide');
  const btnNextSlide = document.getElementById('btnNextSlide');
  const slideTag = document.getElementById('slideTag');
  const slideTitle = document.getElementById('slideTitle');
  const slideSubtitle = document.getElementById('slideSubtitle');
  const slideContent = document.getElementById('slideContent');
  const slideDotsContainer = document.getElementById('slideDotsContainer');

  function openPresentation() {
    if (!presentationModal) return;
    presentationModal.classList.remove('hidden');
    renderSlide(state.activeSlideIndex);
  }

  function closePresentation() {
    if (!presentationModal) return;
    presentationModal.classList.add('hidden');
  }

  function renderSlide(index) {
    if (!PRESENTATION_SLIDES[index]) return;
    state.activeSlideIndex = index;
    const slide = PRESENTATION_SLIDES[index];

    if (slideTag) slideTag.textContent = slide.tag;
    if (slideTitle) slideTitle.textContent = slide.title;
    if (slideSubtitle) slideSubtitle.textContent = slide.subtitle;
    if (slideContent) slideContent.innerHTML = slide.content;

    // Dots
    if (slideDotsContainer) {
      slideDotsContainer.innerHTML = '';
      PRESENTATION_SLIDES.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = `w-2.5 h-2.5 rounded-full transition ${i === index ? 'bg-emerald-400 w-6' : 'bg-slate-700 hover:bg-slate-600'}`;
        dot.onclick = () => renderSlide(i);
        slideDotsContainer.appendChild(dot);
      });
    }

    // Prev / Next button states
    if (btnPrevSlide) btnPrevSlide.disabled = index === 0;
    if (btnNextSlide) {
      btnNextSlide.innerHTML = index === PRESENTATION_SLIDES.length - 1 ? 
        `Finish Pitch <i data-lucide="check" class="w-4 h-4 ml-1"></i>` : 
        `Next <i data-lucide="chevron-right" class="w-4 h-4 ml-1"></i>`;
    }

    if (window.lucide) lucide.createIcons();
  }

  [btnOpenPresentationTop, btnOpenPresentationHero, btnOpenPresentationFooter, btnOpenPresentationMobile].forEach(btn => {
    if (btn) btn.addEventListener('click', openPresentation);
  });

  if (btnClosePresentation) btnClosePresentation.addEventListener('click', closePresentation);

  if (btnPrevSlide) {
    btnPrevSlide.addEventListener('click', () => {
      if (state.activeSlideIndex > 0) {
        renderSlide(state.activeSlideIndex - 1);
      }
    });
  }

  if (btnNextSlide) {
    btnNextSlide.addEventListener('click', () => {
      if (state.activeSlideIndex < PRESENTATION_SLIDES.length - 1) {
        renderSlide(state.activeSlideIndex + 1);
      } else {
        closePresentation();
        showToast("👏 Presentation Complete! Credits: Atharv Kr. Pandey (Team Leader) & Team");
      }
    });
  }

  // Keyboard navigation for presentation
  window.addEventListener('keydown', (e) => {
    if (presentationModal && !presentationModal.classList.contains('hidden')) {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        if (state.activeSlideIndex < PRESENTATION_SLIDES.length - 1) {
          renderSlide(state.activeSlideIndex + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (state.activeSlideIndex > 0) {
          renderSlide(state.activeSlideIndex - 1);
        }
      } else if (e.key === 'Escape') {
        closePresentation();
      }
    } else {
      // Shortcut 'p' or 'P' to open presentation
      if (e.key === 'p' || e.key === 'P') {
        if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
          openPresentation();
        }
      }
    }
  });

  // ============================================================================
  // 10. PLANT DETAIL & CARE BLUEPRINT MODAL
  // ============================================================================
  const plantDetailModal = document.getElementById('plantDetailModal');
  const btnClosePlantModal = document.getElementById('btnClosePlantModal');
  const btnModalAddPlan = document.getElementById('btnModalAddPlan');

  window.openPlantModal = function(plantId) {
    const plant = NATIVE_PLANTS_DATABASE.find(p => p.id === plantId);
    if (!plant || !plantDetailModal) return;

    document.getElementById('modalPlantImage').src = plant.image;
    document.getElementById('modalPlantBadge').textContent = plant.badge;
    document.getElementById('modalPlantCommonName').textContent = plant.commonName;
    document.getElementById('modalPlantBotanicalName').textContent = plant.botanicalName;
    document.getElementById('modalPlantHindiName').textContent = plant.hindiName;
    document.getElementById('modalPlantDesc').textContent = plant.desc;

    document.getElementById('modalPlantO2').textContent = plant.oxygenOutput;
    document.getElementById('modalPlantCarbon').textContent = plant.carbonSink;
    document.getElementById('modalPlantDust').textContent = plant.dustAbsorption;
    document.getElementById('modalPlantHeight').textContent = plant.matureHeight;

    document.getElementById('modalPlantPit').textContent = plant.plantingGuide.pitSize;
    document.getElementById('modalPlantSoil').textContent = plant.plantingGuide.soilMix;
    document.getElementById('modalPlantSpacing').textContent = plant.plantingGuide.spacing;
    document.getElementById('modalPlantWatering').textContent = plant.plantingGuide.firstMonthWatering;
    document.getElementById('modalPlantProTip').textContent = plant.plantingGuide.proTip;

    plantDetailModal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  };

  if (btnClosePlantModal && plantDetailModal) {
    btnClosePlantModal.addEventListener('click', () => {
      plantDetailModal.classList.add('hidden');
    });
  }

  if (btnModalAddPlan) {
    btnModalAddPlan.addEventListener('click', () => {
      showToast("🌱 Added to your personal planting plan blueprint!");
      if (plantDetailModal) plantDetailModal.classList.add('hidden');
    });
  }

  // Close modals when clicking backdrop
  const sourcesModal = document.getElementById('sourcesModal');
  const btnCloseSourcesModal = document.getElementById('btnCloseSourcesModal');
  const btnOpenSourcesNav = document.getElementById('btnOpenSourcesNav');
  const btnOpenSourcesMobile = document.getElementById('btnOpenSourcesMobile');
  const btnOpenSourcesFooter = document.getElementById('btnOpenSourcesFooter');

  function openSources() {
    if (sourcesModal) {
      sourcesModal.classList.remove('hidden');
      if (window.lucide) lucide.createIcons();
    }
  }

  function closeSources() {
    if (sourcesModal) {
      sourcesModal.classList.add('hidden');
    }
  }

  [btnOpenSourcesNav, btnOpenSourcesMobile, btnOpenSourcesFooter].forEach(btn => {
    if (btn) btn.addEventListener('click', openSources);
  });

  if (btnCloseSourcesModal) btnCloseSourcesModal.addEventListener('click', closeSources);

  [presentationModal, plantDetailModal, pledgeModal, sourcesModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
        }
      });
    }
  });

  // Mobile navigation drawer toggle
  const btnMobileMenu = document.getElementById('btnMobileMenu');
  const mobileMenu = document.getElementById('mobileMenu');
  if (btnMobileMenu && mobileMenu) {
    btnMobileMenu.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    // Close mobile menu when links are clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Toast Notification Helper
  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 3200);
  }

  // ============================================================================
  // 11. INITIAL LOAD
  // ============================================================================
  updateCityDashboard("delhi");
  initChart();
  calculateMatches();
  renderCatalog();
  calculateImpact();
  initLeafletMap();
});

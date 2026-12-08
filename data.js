// ============================================================================
// DATA STORE: EcoRoots / FloraPulse
// Developed for Presentation by Atharv Kr. Pandey and Team
// ============================================================================

const CITIES_DATA = {
  "delhi": {
    name: "Delhi NCR, India",
    aqi: 284,
    status: "Poor / Unhealthy",
    statusColor: "text-amber-500 bg-amber-500/10 border-amber-500/30",
    temp: 26,
    weather: "Hazy Sunshine",
    humidity: 58,
    pm25: 142,
    pm10: 220,
    co2: 440,
    canopyCover: 13.2,
    priorityPollutant: "PM2.5 & Fine Particulate Dust",
    recommendation: "Plant high-surface-area foliage trees like Peepal and Neem to trap suspended particulate matter and absorb vehicular emissions.",
    topPicks: ["peepal", "neem", "amaltas", "jamun"]
  },
  "mumbai": {
    name: "Mumbai, Maharashtra",
    aqi: 135,
    status: "Moderate",
    statusColor: "text-yellow-500 bg-yellow-500/10 border-yellow-500/30",
    temp: 31,
    weather: "Humid & Coastal Breeze",
    humidity: 78,
    pm25: 56,
    pm10: 98,
    co2: 418,
    canopyCover: 18.5,
    priorityPollutant: "Nitrogen Dioxide & Coastal Humidity",
    recommendation: "Plant salt-tolerant and deep-rooted species like Banyan, Parijat, and Coconut palms to prevent soil erosion and absorb urban heat.",
    topPicks: ["banyan", "parijat", "jamun", "ashoka"]
  },
  "bengaluru": {
    name: "Bengaluru, Karnataka",
    aqi: 68,
    status: "Satisfactory / Good",
    statusColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/30",
    temp: 24,
    weather: "Pleasant & Partly Cloudy",
    humidity: 64,
    pm25: 22,
    pm10: 45,
    co2: 405,
    canopyCover: 22.8,
    priorityPollutant: "Ozone & Vehicular VOCs",
    recommendation: "Preserve urban canopy with flowering native species like Gulmohar, Parijat, and Kadamba to support urban bird corridors.",
    topPicks: ["gulmohar", "kadamba", "parijat", "amla"]
  },
  "lucknow": {
    name: "Lucknow, Uttar Pradesh",
    aqi: 245,
    status: "Unhealthy",
    statusColor: "text-orange-500 bg-orange-500/10 border-orange-500/30",
    temp: 27,
    weather: "Smoggy Evening",
    humidity: 60,
    pm25: 118,
    pm10: 195,
    co2: 432,
    canopyCover: 11.4,
    priorityPollutant: "Dust & Industrial Biomass Smoke",
    recommendation: "Aggressively plant dense bio-shields with Neem, Bel, and Jamun along road verges and residential societies.",
    topPicks: ["neem", "peepal", "bel", "tulsi"]
  },
  "jaipur": {
    name: "Jaipur, Rajasthan",
    aqi: 192,
    status: "Moderate - Poor",
    statusColor: "text-amber-500 bg-amber-500/10 border-amber-500/30",
    temp: 30,
    weather: "Dry & Sunny",
    humidity: 34,
    pm25: 88,
    pm10: 165,
    co2: 412,
    canopyCover: 9.6,
    priorityPollutant: "Airborne Mineral Dust & Desert Aridity",
    recommendation: "Grow drought-tolerant, water-wise trees like Khejri, Amaltas, and Moringa requiring minimal irrigation.",
    topPicks: ["amaltas", "moringa", "neem", "bel"]
  },
  "kolkata": {
    name: "Kolkata, West Bengal",
    aqi: 210,
    status: "Poor",
    statusColor: "text-orange-500 bg-orange-500/10 border-orange-500/30",
    temp: 29,
    weather: "Misty & Warm",
    humidity: 72,
    pm25: 104,
    pm10: 172,
    co2: 428,
    canopyCover: 14.1,
    priorityPollutant: "Sulphur Dioxide & Heavy Silt",
    recommendation: "Plant broad-canopied native trees like Kadamba, Banyan, and Ashoka to purify dense air corridors.",
    topPicks: ["kadamba", "banyan", "ashoka", "parijat"]
  }
};

const NATIVE_PLANTS_DATABASE = [
  {
    id: "peepal",
    commonName: "Peepal / Sacred Fig",
    botanicalName: "Ficus religiosa",
    hindiName: "पीपल",
    category: "large-tree",
    spaceRequired: ["terrace", "garden", "street", "farm"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "oxygen",
    zones: ["Northern Plains", "Deccan Plateau", "Central India", "Arid Fringe"],
    idealSoil: "Loamy, well-draining, thrives even in limestone fissures",
    growthRate: "Fast (1.2m / year)",
    matureHeight: "20 - 30 meters",
    oxygenOutput: "⭐⭐⭐⭐⭐ (24h Crassulacean Oxygen)",
    carbonSink: "⭐⭐⭐⭐⭐ (High - 22 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐⭐⭐ (Thick waxy leaves trap PM2.5)",
    waterNeed: "Low to Moderate once established",
    floweringSeason: "Year-round fig fruiting (attracts 40+ bird species)",
    badge: "Champion Oxygen Producer",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    desc: "Peepal is revered for its unique ability to release oxygen even during night cycles via Crassulacean Acid Metabolism (CAM). Its broad cordate leaves with fluttering petioles act as air-cleaning acoustic baffles in noisy cities.",
    plantingGuide: {
      pitSize: "3 ft x 3 ft x 3 ft",
      soilMix: "50% Local Soil + 30% Aged Cowdung/Vermicompost + 20% Sand",
      spacing: "Keep at least 6-8 meters away from building foundations due to vigorous root system.",
      firstMonthWatering: "Every 2 days in summer, twice weekly in winter.",
      proTip: "In urban settings with limited ground space, grow it in a massive terrace terracotta container or bonsai to harvest its air-purifying foliage without structural risk."
    }
  },
  {
    id: "neem",
    commonName: "Neem / Indian Lilac",
    botanicalName: "Azadirachta indica",
    hindiName: "नीम",
    category: "large-tree",
    spaceRequired: ["garden", "street", "farm", "terrace"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "dust-cooling",
    zones: ["All India", "Tropical Plains", "Semi-Arid Zones"],
    idealSoil: "Deep sandy-loam to poor rocky soils",
    growthRate: "Moderate to Fast",
    matureHeight: "15 - 20 meters",
    oxygenOutput: "⭐⭐⭐⭐⭐ (Dense green canopy)",
    carbonSink: "⭐⭐⭐⭐ (18 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐⭐⭐ (Superior particulate capture & bio-pesticide)",
    waterNeed: "Extremely drought hardy after year one",
    floweringSeason: "March - May (Fragrant white honey blossoms)",
    badge: "Natural Pharmacy & Dust Magnet",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
    desc: "Nature's ultimate bio-filter. Neem leaves release phytochemical volatile oils that deter bacterial pathogens and mosquitoes while neutralizing sulfur dioxide (SO2) from urban traffic.",
    plantingGuide: {
      pitSize: "2.5 ft x 2.5 ft x 2.5 ft",
      soilMix: "60% Garden Soil + 20% Compost + 20% Neem Cake Powder (anti-termite)",
      spacing: "5 meters between consecutive saplings along boundary or street.",
      firstMonthWatering: "Deep watering every 3 days. Taper down as root penetrates subsoil.",
      proTip: "Sprinkle neem cake powder around the base twice a year to boost nitrogen and ward off subsoil pests."
    }
  },
  {
    id: "amaltas",
    commonName: "Amaltas / Golden Shower Tree",
    botanicalName: "Cassia fistula",
    hindiName: "अमलतास",
    category: "medium-tree",
    spaceRequired: ["garden", "street", "terrace", "farm"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "flowering-pollinator",
    zones: ["Northern India", "Central Plains", "Foothills"],
    idealSoil: "Well drained, loamy to porous red soil",
    growthRate: "Medium (0.8m / year)",
    matureHeight: "8 - 12 meters",
    oxygenOutput: "⭐⭐⭐⭐ (Great daytime canopy)",
    carbonSink: "⭐⭐⭐⭐ (14 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐⭐ (Smooth leaflets wash clean in monsoon)",
    waterNeed: "Low (Very drought tolerant)",
    floweringSeason: "April - June (Spectacular pendulous yellow clusters)",
    badge: "Golden Blooms & Heat Defier",
    image: "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=800&q=80",
    desc: "The state flower of Kerala and emblem of the Indian summer. Amaltas transforms barren streets into golden canopies when temperatures cross 40°C, providing vital nectar for carpenter bees and butterflies.",
    plantingGuide: {
      pitSize: "2 ft x 2 ft x 2 ft",
      soilMix: "50% Topsoil + 30% Leaf Mold Compost + 20% Coarse Sand",
      spacing: "4 to 5 meters along sidewalks or garden focal points.",
      firstMonthWatering: "Twice a week until shoots establish fresh green leaflets.",
      proTip: "Stake the young sapling with a sturdy bamboo pole to protect against fierce pre-monsoon dust storms."
    }
  },
  {
    id: "parijat",
    commonName: "Parijat / Night-flowering Jasmine",
    botanicalName: "Nyctanthes arbor-tristis",
    hindiName: "पारिजात / हरसिंगार",
    category: "shrub",
    spaceRequired: ["balcony", "terrace", "garden", "courtyard"],
    sunlight: "partial-sun",
    maintenance: "medium",
    superpower: "flowering-pollinator",
    zones: ["Sub-Himalayan belt", "Gangetic plains", "Western Ghats"],
    idealSoil: "Rich loamy soil with neutral to slightly acidic pH",
    growthRate: "Fast in monsoon",
    matureHeight: "3 - 7 meters (or pruned to 1.5m in pots)",
    oxygenOutput: "⭐⭐⭐⭐ (Fresh courtyard microclimate)",
    carbonSink: "⭐⭐⭐ (6 kg CO2 / yr in garden)",
    dustAbsorption: "⭐⭐⭐⭐ (Rough textured hirsute leaves trap fine grit)",
    waterNeed: "Medium (Daily in hot months, avoid soggy roots)",
    floweringSeason: "September - December (Nocturnal fragrant orange-stemmed flowers)",
    badge: "Divine Fragrance & Balcony Friendly",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
    desc: "Known as Harsingar, its blossoms open at dusk, infusing the night breeze with an intoxicating aroma, dropping at sunrise like a floral carpet. Prized for anti-inflammatory herbal properties.",
    plantingGuide: {
      pitSize: "For ground: 2 ft x 2 ft; For pots: minimum 16-inch drainage pot",
      soilMix: "40% Garden Soil + 30% Cocopeat + 30% Vermicompost",
      spacing: "2.5 meters apart or in standalone balcony tubs.",
      firstMonthWatering: "Check topsoil; water when top 1 inch feels dry.",
      proTip: "Prune lightly right after flowering in January to stimulate multiple branching and denser foliage for the coming year."
    }
  },
  {
    id: "banyan",
    commonName: "Banyan / Indian Fig Tree",
    botanicalName: "Ficus benghalensis",
    hindiName: "बरगद / वट वृक्ष",
    category: "large-tree",
    spaceRequired: ["street", "farm", "park", "large-garden"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "dust-cooling",
    zones: ["Throughout Indian Subcontinent", "Coastal to Semiarid"],
    idealSoil: "Adaptable to almost all Indian soil strata",
    growthRate: "Moderate to Fast with aerial roots",
    matureHeight: "20 - 25 meters (spreads hundreds of feet)",
    oxygenOutput: "⭐⭐⭐⭐⭐ (Massive living bio-dome)",
    carbonSink: "⭐⭐⭐⭐⭐ (Massive - 35+ kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐⭐⭐ (Extreme canopy surface area)",
    waterNeed: "Very low after 2 years",
    floweringSeason: "Hypanthodium fruits year-round (keystone biodiversity shelter)",
    badge: "National Tree & Biodiversity Keystone",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
    desc: "The National Tree of India. A single mature Banyan tree forms an entire self-sustaining ecosystem hosting hundreds of species of birds, bats, insects, and mammals while cooling local temperatures by up to 5°C.",
    plantingGuide: {
      pitSize: "3 ft x 3 ft x 3 ft in spacious open areas",
      soilMix: "Native soil amended with farmyard manure and bone meal",
      spacing: "At least 15 meters away from any masonry or pipelines.",
      firstMonthWatering: "Deep soak weekly during the first two summers.",
      proTip: "Allow aerial prop roots to reach moist soil to reinforce the canopy against heavy cyclonic gusts."
    }
  },
  {
    id: "jamun",
    commonName: "Jamun / Black Plum",
    botanicalName: "Syzygium cumini",
    hindiName: "जामुन",
    category: "large-tree",
    spaceRequired: ["garden", "street", "farm", "terrace"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "fruit-medicinal",
    zones: ["Indo-Gangetic Basin", "South India", "Eastern Terai"],
    idealSoil: "Moist alluvial or deep loam; tolerates seasonal flooding",
    growthRate: "Rapid once rooted",
    matureHeight: "15 - 25 meters",
    oxygenOutput: "⭐⭐⭐⭐⭐ (Dense evergreen foliage)",
    carbonSink: "⭐⭐⭐⭐ (20 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐⭐ (Dense foliage acts as sound & wind break)",
    waterNeed: "Moderate, loves monsoon rain",
    floweringSeason: "March - April flowering; delicious purple berries in June - July",
    badge: "Delicious Fruit & Evergreen Shield",
    image: "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&q=80",
    desc: "An evergreen treasure of India. Jamun leaves remain lustrous and emerald through searing summer heatwaves, while the deep purple fruit has world-famous low-glycemic, anti-diabetic health properties.",
    plantingGuide: {
      pitSize: "2.5 ft x 2.5 ft x 2.5 ft",
      soilMix: "50% Alluvial Garden Soil + 30% Cowdung Manure + 20% Sand",
      spacing: "6 meters between trees in orchards or open backyard plots.",
      firstMonthWatering: "Regular watering every 3 to 4 days during warm dry spells.",
      proTip: "Jamun attracts bulbuls, parrots, and fruit bats, turning your garden into a lively natural bird sanctuary."
    }
  },
  {
    id: "ashoka",
    commonName: "Sita Ashoka / True Ashoka",
    botanicalName: "Saraca asoca",
    hindiName: "सीता अशोक",
    category: "medium-tree",
    spaceRequired: ["garden", "terrace", "courtyard", "farm"],
    sunlight: "partial-sun",
    maintenance: "medium",
    superpower: "oxygen",
    zones: ["Western Ghats", "Central India", "Eastern Himalayas"],
    idealSoil: "Rich humus, moisture-retentive well-drained loam",
    growthRate: "Slow to Moderate",
    matureHeight: "7 - 10 meters",
    oxygenOutput: "⭐⭐⭐⭐ (Perennial lush evergreen)",
    carbonSink: "⭐⭐⭐⭐ (12 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐⭐ (Dense clustering leaves dampen urban noise)",
    waterNeed: "Medium (protect root zone from baking dry)",
    floweringSeason: "February - April (Luminous orange-crimson floral bunches)",
    badge: "Sacred Native & Acoustic Buffer",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80",
    desc: "The true native Indian Ashoka (not to be confused with the weeping mast tree). Ashoka means 'sorrow-less'. It bears magnificent clusters of fragrant flowers that change shade from bright yellow to vivid orange-red.",
    plantingGuide: {
      pitSize: "2 ft x 2 ft x 2 ft in partial morning sun",
      soilMix: "45% Garden Loam + 35% Rich Leaf Compost + 20% River Sand",
      spacing: "3.5 to 4 meters apart along shaded walkways or boundary walls.",
      firstMonthWatering: "Keep soil continually damp, never waterlogged.",
      proTip: "Mulch heavily around the base with dry leaves to maintain cool sub-soil humidity mimicry of forest floors."
    }
  },
  {
    id: "bel",
    commonName: "Bel / Bael / Wood Apple",
    botanicalName: "Aegle marmelos",
    hindiName: "बेल पत्र",
    category: "medium-tree",
    spaceRequired: ["garden", "terrace", "street", "farm"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "fruit-medicinal",
    zones: ["Dry deciduous forests of India", "Plains and foothills"],
    idealSoil: "Tolerates alkaline, stony, and poor degraded soils",
    growthRate: "Slow to Moderate",
    matureHeight: "8 - 12 meters",
    oxygenOutput: "⭐⭐⭐⭐ (High respiration and clean scent)",
    carbonSink: "⭐⭐⭐⭐ (15 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐⭐ (Aromatic essential oil coats leaves)",
    waterNeed: "Extremely low once established (xerophytic)",
    floweringSeason: "April - May sweet white flowers; aromatic medicinal fruit",
    badge: "Drought Warrior & Gut Healer",
    image: "https://images.unsplash.com/photo-1596726696467-20a6ed79b50b?auto=format&fit=crop&w=800&q=80",
    desc: "A holy tree mentioned in ancient Vedic texts. Bel is capable of thriving in blistering 47°C summer conditions where other trees perish. Its fruit makes the ultimate cooling natural digestive sharbat.",
    plantingGuide: {
      pitSize: "2 ft x 2 ft x 2 ft",
      soilMix: "60% Native Soil + 25% Compost + 15% Coarse Sand",
      spacing: "4 meters apart in open sunlight.",
      firstMonthWatering: "Weekly deep watering for the first 3 months.",
      proTip: "Its trifoliate leaves are revered in spiritual rituals and have scientifically proven antimicrobial qualities."
    }
  },
  {
    id: "tulsi",
    commonName: "Tulsi / Holy Basil",
    botanicalName: "Ocimum sanctum / tenuiflorum",
    hindiName: "तुलसी",
    category: "herb",
    spaceRequired: ["balcony", "terrace", "indoor", "courtyard", "garden"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "oxygen",
    zones: ["Every home across India and global tropics"],
    idealSoil: "Light, aerated potting mix with excellent drainage",
    growthRate: "Fast (matures in 60 days)",
    matureHeight: "0.5 - 1 meter",
    oxygenOutput: "⭐⭐⭐⭐⭐ (20 hours daily oxygen & ozone generator)",
    carbonSink: "⭐⭐ (Ideal for personal micro-spaces)",
    dustAbsorption: "⭐⭐⭐ (Aromatic oils capture airborne volatile pathogens)",
    waterNeed: "Moderate (water when topsoil dries, avoid overwatering)",
    floweringSeason: "Continuous purple flower spikes (Manjari)",
    badge: "Household Oxygen Queen",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    desc: "The Queen of Herbs. Tulsi is one of the very few botanical species that emits oxygen up to 20 hours a day while generating positive air ions. It actively repels mosquitoes and purifies indoor VOCs.",
    plantingGuide: {
      pitSize: "10 to 14-inch terracotta pot with bottom drainage hole",
      soilMix: "40% Garden Soil + 30% Vermicompost + 20% Cocopeat + 10% Sand",
      spacing: "Can be clustered in window boxes or balcony railings.",
      firstMonthWatering: "Water gently in early morning sun.",
      proTip: "Pinch the flowering seed spikes (Manjari) regularly to encourage bushier leaf density and prolong plant lifespan."
    }
  },
  {
    id: "moringa",
    commonName: "Moringa / Drumstick Tree",
    botanicalName: "Moringa oleifera",
    hindiName: "सहजन",
    category: "medium-tree",
    spaceRequired: ["garden", "terrace", "farm", "backyard"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "fruit-medicinal",
    zones: ["Sub-Himalayan tracts", "Northwest India", "Peninsular plains"],
    idealSoil: "Sandy loam with great drainage (hates standing water)",
    growthRate: "Ultra-Fast (up to 3 meters in its first year!)",
    matureHeight: "6 - 10 meters (easily pruned to 2.5m)",
    oxygenOutput: "⭐⭐⭐⭐ (Fast photosynthetic rate)",
    carbonSink: "⭐⭐⭐⭐⭐ (Absorbs 20x more carbon than common trees)",
    dustAbsorption: "⭐⭐⭐ (Feathery compound leaflets)",
    waterNeed: "Low to Minimal (Extremely drought resistant)",
    floweringSeason: "Profuse fragrant cream flowers throughout spring and monsoon",
    badge: "Superfood Tree & Carbon Sponge",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    desc: "Dubbed the 'Miracle Tree', Moringa leaves contain 7x more Vitamin C than oranges and 4x more calcium than milk. Japanese scientific studies show Moringa absorbs up to 20 times more carbon dioxide than standard trees.",
    plantingGuide: {
      pitSize: "2 ft x 2 ft x 2 ft or large 50-liter terrace grow bag",
      soilMix: "50% Sandy Soil + 30% Compost + 20% Perlite or Fine Gravel",
      spacing: "3 meters apart for tree form or 1 meter for leaf hedge.",
      firstMonthWatering: "Sparingly! Water only when dry. Wet roots will rot the tuber.",
      proTip: "Cut the central trunk top when it reaches 4 feet height to trigger abundant side branch fruiting."
    }
  },
  {
    id: "kadamba",
    commonName: "Kadamba / Burflower Tree",
    botanicalName: "Neolamarckia cadamba",
    hindiName: "कदम्ब",
    category: "large-tree",
    spaceRequired: ["garden", "street", "farm", "park"],
    sunlight: "full-sun",
    maintenance: "medium",
    superpower: "flowering-pollinator",
    zones: ["Eastern India", "Western Ghats", "Moist sub-tropical belts"],
    idealSoil: "Rich alluvial deep clay loam, loves moist soil",
    growthRate: "Very Fast (one of India's fastest growing natives)",
    matureHeight: "15 - 30 meters",
    oxygenOutput: "⭐⭐⭐⭐⭐ (Huge broad glossy leaves)",
    carbonSink: "⭐⭐⭐⭐⭐ (High carbon storage in rapid biomass)",
    dustAbsorption: "⭐⭐⭐⭐⭐ (Broad leaves intercept dust storms)",
    waterNeed: "Medium to High (great near lakes, ponds, or drainage ditches)",
    floweringSeason: "Monsoon (Gorgeous scented golden globe blossoms)",
    badge: "Monsoon Blossom & Rapid Greener",
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    desc: "Associated with Lord Krishna in Vrindavan, the Kadamba tree produces spherical, golden pin-cushion flowers of hypnotic scent when the first monsoon showers hit. Its rapid growth creates instant forest canopies.",
    plantingGuide: {
      pitSize: "3 ft x 3 ft x 3 ft",
      soilMix: "60% Organic Rich Soil + 30% Vermicompost + 10% Wood Ash",
      spacing: "7 meters spacing from nearby buildings.",
      firstMonthWatering: "Keep moist during early summer months.",
      proTip: "Plant this tree near natural rainwater harvesting pits or waterlogged lawn spots to soak up excess runoff."
    }
  },
  {
    id: "amla",
    commonName: "Amla / Indian Gooseberry",
    botanicalName: "Phyllanthus emblica",
    hindiName: "आंवला",
    category: "medium-tree",
    spaceRequired: ["garden", "terrace", "farm", "orchard"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "fruit-medicinal",
    zones: ["Tropical and subtropical Indian plains and dry hill forests"],
    idealSoil: "Well drained light loam to heavy clay; tolerates alkaline soils",
    growthRate: "Moderate",
    matureHeight: "6 - 10 meters",
    oxygenOutput: "⭐⭐⭐⭐ (Delicate feathery canopy)",
    carbonSink: "⭐⭐⭐⭐ (13 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐ (Light foliage filters air)",
    waterNeed: "Low once established",
    floweringSeason: "Greenish yellow flowers in spring; tart nutritious fruits in winter",
    badge: "Ayurvedic Elixir & Immunity Booster",
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80",
    desc: "A pillar of traditional Indian medicine and the prime ingredient of Chyawanprash. Amla fruits contain 20 times the Vitamin C of an orange and will not degrade even under cooking heat.",
    plantingGuide: {
      pitSize: "2.5 ft x 2.5 ft x 2.5 ft",
      soilMix: "50% Topsoil + 30% Well-rotted Cowdung Manure + 20% Sand",
      spacing: "4 to 5 meters apart.",
      firstMonthWatering: "Water every 4 days until first new shoots emerge.",
      proTip: "Thrives with a summer mulch of dried grass or straw around the dripline to conserve root moisture."
    }
  },
  {
    id: "snake-plant",
    commonName: "Snake Plant / Mother-in-Law's Tongue",
    botanicalName: "Sansevieria trifasciata",
    hindiName: "स्नेक प्लांट (नाग पौधा)",
    category: "indoor",
    spaceRequired: ["indoor", "balcony", "terrace", "bedroom"],
    sunlight: "low-light",
    maintenance: "low",
    superpower: "oxygen",
    zones: ["Indoor homes, offices, and tropical shaded balconies worldwide"],
    idealSoil: "Ultra-porous cactus / succulent potting mix with perlite",
    growthRate: "Slow to Moderate",
    matureHeight: "0.5 - 1.2 meters",
    oxygenOutput: "⭐⭐⭐⭐⭐ (NASA Clean Air certified - releases O2 at night)",
    carbonSink: "⭐⭐ (Removes benzene, formaldehyde, xylene, and toluene)",
    dustAbsorption: "⭐⭐⭐ (Upright blade leaves attract static dust)",
    waterNeed: "Ultra-Low (Water only once every 2-3 weeks!)",
    floweringSeason: "Rare fragrant greenish flowers under optimal lighting",
    badge: "NASA Top Air Purifier",
    image: "https://images.unsplash.com/photo-1599598425947-5202edd564c5?auto=format&fit=crop&w=800&q=80",
    desc: "Certified by the landmark NASA Clean Air Study as one of the most potent air purifying houseplants in existence. It removes toxic VOCs (formaldehyde, benzene, trichloroethylene) while releasing pure oxygen in pitch-dark bedrooms.",
    plantingGuide: {
      pitSize: "8 - 12 inch decorative indoor ceramic or plastic pot with drainage hole",
      soilMix: "40% Cocopeat + 30% Perlite / Pumice + 30% Succulent Soil",
      spacing: "Place on bedside tables, computer desks, or living room corners.",
      firstMonthWatering: "Do NOT overwater. Only water when soil is bone dry all the way down.",
      proTip: "Wipe down the sword-like leaves with a damp cloth once a month to remove dust and maximize toxin absorption pores."
    }
  },
  {
    id: "curry-leaf",
    commonName: "Curry Leaf Tree / Kadi Patta",
    botanicalName: "Murraya koenigii",
    hindiName: "कढ़ी पत्ता / मीठा नीम",
    category: "shrub",
    spaceRequired: ["balcony", "terrace", "garden", "kitchen-garden"],
    sunlight: "full-sun",
    maintenance: "medium",
    superpower: "fruit-medicinal",
    zones: ["Throughout Indian subcontinent, foothills, and home gardens"],
    idealSoil: "Rich, well-draining red soil or organic potting mix",
    growthRate: "Moderate to Fast in warm humid weather",
    matureHeight: "2 - 4 meters (easy to maintain at 1m in pots)",
    oxygenOutput: "⭐⭐⭐⭐ (Fresh aromatic foliage)",
    carbonSink: "⭐⭐⭐ (5 kg CO2 / yr in home gardens)",
    dustAbsorption: "⭐⭐⭐ (Aromatic oils repel pests naturally)",
    waterNeed: "Moderate (Loves regular light moisture, no soggy waterlogging)",
    floweringSeason: "Spring white fragrant flowers followed by black berries",
    badge: "Kitchen Garden Essential",
    image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=800&q=80",
    desc: "The quintessential Indian culinary herb. Rich in iron, folic acid, and essential antioxidants. Having a thriving curry leaf plant on your balcony ensures zero-carbon, pesticide-free fresh seasoning every day.",
    plantingGuide: {
      pitSize: "Minimum 12 to 16-inch pot or sunny garden corner",
      soilMix: "50% Garden Soil + 30% Vermicompost + 20% River Sand",
      spacing: "2 meters apart in soil or single in container.",
      firstMonthWatering: "Water when top 1 inch is dry; loves mild diluted buttermilk once a month.",
      proTip: "Feed with diluted sour buttermilk (chhaas) once every 3 weeks to keep leaves glossy, fragrant, and deep emerald green."
    }
  },
  {
    id: "gulmohar",
    commonName: "Gulmohar / Royal Poinciana",
    botanicalName: "Delonix regia",
    hindiName: "गुलमोहर",
    category: "large-tree",
    spaceRequired: ["street", "garden", "park", "farm"],
    sunlight: "full-sun",
    maintenance: "low",
    superpower: "flowering-pollinator",
    zones: ["Tropical and Subtropical plains across India"],
    idealSoil: "Tolerates poor, sandy, and limestone soils; needs drainage",
    growthRate: "Rapid (1.5 meters per year)",
    matureHeight: "10 - 15 meters (broad umbrella canopy)",
    oxygenOutput: "⭐⭐⭐⭐ (Massive summer shade)",
    carbonSink: "⭐⭐⭐⭐ (18 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐⭐ (Fern-like bipinnate leaves trap micro-dust)",
    waterNeed: "Low once rooted",
    floweringSeason: "April - June (Fiery explosion of scarlet-orange blossoms)",
    badge: "Flaming Summer Canopy",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    desc: "Nicknamed the 'Flame of the Forest'. Gulmohar's umbrella-shaped canopy spreads out wide, providing deep shade on scorching asphalt while erupting into an unforgettable sea of fiery red-orange flowers.",
    plantingGuide: {
      pitSize: "3 ft x 3 ft x 3 ft",
      soilMix: "60% Native Soil + 20% Compost + 20% Sand",
      spacing: "Keep 8 meters away from houses due to broad lateral root spread.",
      firstMonthWatering: "Water weekly during dry summer months.",
      proTip: "Ideal for neighborhood avenues, university campuses, and boundary shading."
    }
  },
  {
    id: "hibiscus",
    commonName: "Gudhal / Native Hibiscus",
    botanicalName: "Hibiscus rosa-sinensis",
    hindiName: "गुड़हल",
    category: "shrub",
    spaceRequired: ["balcony", "terrace", "garden", "courtyard"],
    sunlight: "full-sun",
    maintenance: "medium",
    superpower: "flowering-pollinator",
    zones: ["All tropical and subtropical regions of India"],
    idealSoil: "Well drained, organic rich loamy soil",
    growthRate: "Fast in summer and rains",
    matureHeight: "1.5 - 3 meters",
    oxygenOutput: "⭐⭐⭐⭐ (Constant healthy photosynthesis)",
    carbonSink: "⭐⭐⭐ (3 kg CO2 / yr)",
    dustAbsorption: "⭐⭐⭐ (Glossy serrated leaves catch urban grime)",
    waterNeed: "Moderate to High in hot summers",
    floweringSeason: "Blooms 300+ days a year with radiant crimson petals",
    badge: "Continuous Pollinator Magnet",
    image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=800&q=80",
    desc: "A beloved Indian flowering shrub. Its nectar-laden red trumpets attract sunbirds and butterflies year-round, while its petals are used in organic hair care oils and herbal teas.",
    plantingGuide: {
      pitSize: "12-16 inch container or 1.5 ft pit in ground",
      soilMix: "40% Garden Soil + 30% Vermicompost + 20% Cocopeat + 10% Bone Meal",
      spacing: "1.5 meters between hedge bushes.",
      firstMonthWatering: "Keep moist; needs full 5-6 hours of direct sun to bloom.",
      proTip: "Spray with mild diluted neem oil spray every two weeks to prevent mealybugs from gathering on soft shoot tips."
    }
  }
];

const MAP_ECO_ZONES = [
  {
    id: "delhi-zone",
    name: "Northern Alluvial & NCR Region",
    lat: 28.6139,
    lng: 77.2090,
    aqi: 284,
    climate: "Composite: Extreme Summers & Cold Foggy Winters",
    annualRainfall: "600 - 800 mm",
    soilType: "Sandy Alluvial Loam",
    recommendedTrees: ["Peepal (Ficus religiosa)", "Neem (Azadirachta indica)", "Amaltas (Cassia fistula)", "Jamun (Syzygium cumini)"],
    ecologicalChallenge: "Severe winter PM2.5 spikes, vehicular smog, and urban heat island effect.",
    color: "#f59e0b"
  },
  {
    id: "mumbai-zone",
    name: "Western Konkan & Coastal Plains",
    lat: 19.0760,
    lng: 72.8777,
    aqi: 135,
    climate: "Tropical Coastal: Warm & High Humidity",
    annualRainfall: "2,200 - 2,800 mm",
    soilType: "Coastal Saline & Red Laterite",
    recommendedTrees: ["Banyan (Ficus benghalensis)", "Parijat", "Kadamba", "Ashoka"],
    ecologicalChallenge: "Coastal erosion, rapid loss of mangrove green buffers, and humidity trapped smog.",
    color: "#10b981"
  },
  {
    id: "bengaluru-zone",
    name: "Deccan Plateau & Southern Highlands",
    lat: 12.9716,
    lng: 77.5946,
    aqi: 68,
    climate: "Moderate Tropical Savanna: Mild Year-Round",
    annualRainfall: "900 - 1,100 mm",
    soilType: "Red Clay Loam & Lateritic",
    recommendedTrees: ["Gulmohar", "Kadamba", "Amla", "Parijat", "Neem"],
    ecologicalChallenge: "Rapid lake encroachment, concretization of catchment areas, and loss of green tree canopies.",
    color: "#059669"
  },
  {
    id: "kolkata-zone",
    name: "Lower Gangetic Delta & Sundarbans Fringe",
    lat: 22.5726,
    lng: 88.3639,
    aqi: 210,
    climate: "Tropical Wet and Dry: Heavy Monsoons",
    annualRainfall: "1,600 - 1,900 mm",
    soilType: "Deep Clay Alluvium & Silt",
    recommendedTrees: ["Kadamba", "Banyan", "Jamun", "Ashoka"],
    ecologicalChallenge: "High industrial particulate loading, seasonal cyclonic winds, and flood waterlogging.",
    color: "#f97316"
  },
  {
    id: "jaipur-zone",
    name: "Thar Fringe & Aravalli Scrub",
    lat: 26.9124,
    lng: 75.7873,
    aqi: 192,
    climate: "Semi-Arid: Hot Dry Summers & Mild Winters",
    annualRainfall: "450 - 550 mm",
    soilType: "Sandy Desert Soil with Low Humus",
    recommendedTrees: ["Khejri", "Amaltas", "Moringa", "Bel (Bael)", "Neem"],
    ecologicalChallenge: "Desertification, low groundwater recharge, and abrasive sand dust storms.",
    color: "#eab308"
  },
  {
    id: "himalayan-zone",
    name: "Sub-Himalayan Shivalik Foothills (Dehradun)",
    lat: 30.3165,
    lng: 78.0322,
    aqi: 52,
    climate: "Humid Subtropical to Temperate Montane",
    annualRainfall: "1,800 - 2,200 mm",
    soilType: "Mountain Gravel Forest Loam",
    recommendedTrees: ["Amla", "Bel", "Parijat", "Curry Leaf Tree", "Sacred Fig"],
    ecologicalChallenge: "Soil slope erosion, invasive weed proliferation, and landslide mitigation.",
    color: "#34d399"
  }
];

const PRESENTATION_SLIDES = [
  {
    title: "EcoRoots & FloraPulse",
    subtitle: "Smart Native Reforestation & Urban Greening Platform",
    tag: "Slide 01 • Introduction & Vision",
    content: `
      <div class="space-y-4 text-left">
        <div class="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl">
          <h4 class="text-emerald-400 font-bold text-lg mb-1">Project Mission</h4>
          <p class="text-slate-300 text-sm leading-relaxed">
            Every year, millions of ornamental trees are planted in cities that die quickly, consume excessive water, or trigger allergies. 
            <strong>EcoRoots</strong> solves this by matching citizens and municipal planners with <em>scientifically vetted native trees</em> 
            tailored to their specific air quality, local soil, and spatial constraints.
          </p>
        </div>
        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
            <div class="text-emerald-400 text-2xl font-black">16+</div>
            <div class="text-xs text-slate-400">Native Species Profiled</div>
          </div>
          <div class="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
            <div class="text-amber-400 text-2xl font-black">24h</div>
            <div class="text-xs text-slate-400">Live Simulated AQI Link</div>
          </div>
          <div class="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
            <div class="text-sky-400 text-2xl font-black">100%</div>
            <div class="text-xs text-slate-400">Survival Oriented Blueprints</div>
          </div>
        </div>
      </div>
    `
  },
  {
    title: "The Urban Ecological Crisis",
    subtitle: "Why Generic Greening Fails and What the Data Shows",
    tag: "Slide 02 • Problem Statement",
    content: `
      <div class="space-y-3 text-left">
        <div class="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl">
          <span class="text-rose-400 font-bold text-sm block">1. Severe Particulate Air Pollution (PM2.5 / PM10)</span>
          <p class="text-xs text-slate-300 mt-1">Urban corridors suffer from chronic AQI spikes above 300, leading to respiratory diseases and urban heat islands.</p>
        </div>
        <div class="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl">
          <span class="text-amber-400 font-bold text-sm block">2. Inappropriate Tree Selection (Conocrapus / Invasive Flora)</span>
          <p class="text-xs text-slate-300 mt-1">Non-native trees deplete groundwater tables, break civic foundations, and provide zero food or shelter for indigenous pollinators.</p>
        </div>
        <div class="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl">
          <span class="text-blue-400 font-bold text-sm block">3. Information Asymmetry for Citizens</span>
          <p class="text-xs text-slate-300 mt-1">Citizens want to plant trees on balconies, terraces, and road verges but lack simple guidance on sunlight, soil mix, and watering.</p>
        </div>
      </div>
    `
  },
  {
    title: "The FloraPulse Solution",
    subtitle: "Interactive Technology Driving Ecosystem Restoration",
    tag: "Slide 03 • Technology Architecture",
    content: `
      <div class="space-y-3 text-left">
        <div class="p-3 bg-slate-800/90 border border-slate-700 rounded-xl">
          <h5 class="text-emerald-400 font-bold text-sm">🌱 1. Intelligent Plant Matcher</h5>
          <p class="text-xs text-slate-300 mt-1">4-factor weighted recommendation engine: Space (Balcony to Farmland) × Sunlight × Maintenance × Ecological Superpower.</p>
        </div>
        <div class="p-3 bg-slate-800/90 border border-slate-700 rounded-xl">
          <h5 class="text-amber-400 font-bold text-sm">📊 2. Dynamic AQI & Microclimate Correlation</h5>
          <p class="text-xs text-slate-300 mt-1">Real-time environmental sensor metrics that map high-dust zones directly to hyper-absorbent species like Peepal and Neem.</p>
        </div>
        <div class="p-3 bg-slate-800/90 border border-slate-700 rounded-xl">
          <h5 class="text-sky-400 font-bold text-sm">🗺️ 3. GIS Eco-Zone Mapping</h5>
          <p class="text-xs text-slate-300 mt-1">Interactive geospatial representation of bioregions, soil chemistry, and native biodiversity corridors.</p>
        </div>
      </div>
    `
  },
  {
    title: "Step-by-Step Planting Blueprint",
    subtitle: "Ensuring 90%+ Sapling Survival Rates",
    tag: "Slide 04 • Implementation Guide",
    content: `
      <div class="grid grid-cols-2 gap-3 text-left text-xs">
        <div class="p-3 bg-slate-800 rounded-xl border border-slate-700">
          <strong class="text-emerald-400 block mb-1">Step 1: Pit & Soil Prep</strong>
          <span class="text-slate-300">Dig pits twice as wide as root ball. Blend 50% native topsoil with 30% vermicompost & 20% sand for root aeration.</span>
        </div>
        <div class="p-3 bg-slate-800 rounded-xl border border-slate-700">
          <strong class="text-emerald-400 block mb-1">Step 2: Gentle Unpotting</strong>
          <span class="text-slate-300">Slice nursery bag without disturbing the soil ball. Keep collar node level with ambient ground.</span>
        </div>
        <div class="p-3 bg-slate-800 rounded-xl border border-slate-700">
          <strong class="text-emerald-400 block mb-1">Step 3: Deep Basin Watering</strong>
          <span class="text-slate-300">Form an earthen donut basin. Water thoroughly to eliminate air pockets around feeder roots.</span>
        </div>
        <div class="p-3 bg-slate-800 rounded-xl border border-slate-700">
          <strong class="text-emerald-400 block mb-1">Step 4: Organic Mulching</strong>
          <span class="text-slate-300">Lay 3 inches of dry leaves around trunk to suppress weeds, cut evaporation by 70%, and nourish worms.</span>
        </div>
      </div>
    `
  },
  {
    title: "Project Credits & Team Recognition",
    subtitle: "EcoRoots / FloraPulse Reforestation Initiative",
    tag: "Slide 05 • Team & Credits",
    content: `
      <div class="space-y-4 py-1 text-center">
        <!-- Team Leader Highlight Card -->
        <div class="p-4 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-emerald-950/60 border border-emerald-500/40 rounded-2xl max-w-lg mx-auto shadow-lg">
          <span class="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            ★ Team Leader
          </span>
          <h3 class="text-xl font-black text-white mt-1.5 tracking-wide">Atharv Kr. Pandey</h3>
          <p class="text-xs text-emerald-400 font-medium">Lead Concept, Environmental Research & Project Architecture</p>
        </div>

        <!-- Team Members Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-left text-xs max-w-2xl mx-auto">
          <div class="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700/80">
            <span class="text-[9px] text-slate-400 uppercase font-semibold block">Team Member</span>
            <strong class="text-emerald-300 block text-xs mt-0.5">Manvesh Pratap Rao</strong>
            <span class="text-[10px] text-slate-400">Data & Systems</span>
          </div>
          <div class="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700/80">
            <span class="text-[9px] text-slate-400 uppercase font-semibold block">Team Member</span>
            <strong class="text-emerald-300 block text-xs mt-0.5">Deepansh</strong>
            <span class="text-[10px] text-slate-400">Botanical Analytics</span>
          </div>
          <div class="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700/80">
            <span class="text-[9px] text-slate-400 uppercase font-semibold block">Team Member</span>
            <strong class="text-emerald-300 block text-xs mt-0.5">Ankit Kumar</strong>
            <span class="text-[10px] text-slate-400">GIS & Eco-Mapping</span>
          </div>
          <div class="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700/80">
            <span class="text-[9px] text-slate-400 uppercase font-semibold block">Team Member</span>
            <strong class="text-emerald-300 block text-xs mt-0.5">Aditya Singh</strong>
            <span class="text-[10px] text-slate-400">UI/UX & Design</span>
          </div>
          <div class="p-2.5 bg-slate-800/90 rounded-xl border border-slate-700/80 col-span-2 sm:col-span-1">
            <span class="text-[9px] text-slate-400 uppercase font-semibold block">Team Member</span>
            <strong class="text-emerald-300 block text-xs mt-0.5">Azeem Khan</strong>
            <span class="text-[10px] text-slate-400">Field Research</span>
          </div>
        </div>

        <div class="p-2.5 bg-emerald-950/30 border border-emerald-800/40 rounded-xl text-xs text-slate-300 max-w-lg mx-auto">
          "Dedicated to empowering every citizen with accessible, interactive ecological data to make our cities greener, cooler, and healthier one native tree at a time."
        </div>

        <div class="text-[11px] text-slate-500">
          Presented by Atharv Kr. Pandey & Team • Academic & Eco-Innovation Showcase • 2026
        </div>
      </div>
    `
  },
  {
    title: "Scientific Sources & Data Citations",
    subtitle: "Peer-Reviewed Literature & Institutional Data Repositories",
    tag: "Slide 06 • Research & Data Citations",
    content: `
      <div class="space-y-3 py-1 text-left text-xs max-w-2xl mx-auto">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div class="p-3 bg-slate-800/90 rounded-xl border border-slate-700">
            <span class="text-emerald-400 font-bold block text-xs">1. Air Quality & Sensor Data</span>
            <ul class="text-[11px] text-slate-300 mt-1 space-y-1 list-disc list-inside">
              <li><strong>CPCB (MoEFCC):</strong> National Air Quality Index (NAQI) Technical Document.</li>
              <li><strong>SAFAR India (MoES):</strong> Metropolitan smog & emission modeling.</li>
              <li><strong>US EPA:</strong> Technical Assistance Guidelines for AQI Reporting.</li>
            </ul>
          </div>

          <div class="p-3 bg-slate-800/90 rounded-xl border border-slate-700">
            <span class="text-teal-400 font-bold block text-xs">2. Native Botany & Forest Survey</span>
            <ul class="text-[11px] text-slate-300 mt-1 space-y-1 list-disc list-inside">
              <li><strong>Botanical Survey of India (BSI):</strong> Flora of India taxonomy.</li>
              <li><strong>Forest Survey of India (FSI):</strong> State of Forest Report (ISFR) canopy metrics.</li>
              <li><strong>ICFRE:</strong> Native tree root physiology & drought resistance.</li>
            </ul>
          </div>

          <div class="p-3 bg-slate-800/90 rounded-xl border border-slate-700">
            <span class="text-amber-400 font-bold block text-xs">3. Air Bio-Filtration & APTI Studies</span>
            <ul class="text-[11px] text-slate-300 mt-1 space-y-1 list-disc list-inside">
              <li><strong>CSIR-NBRI:</strong> Air Pollution Tolerance Index (APTI) for green belts.</li>
              <li><strong>NASA Clean Air Study:</strong> Wolverton et al. (1989) VOC removal.</li>
              <li><strong>CAM Photosynthesis Research:</strong> Nocturnal oxygen release in <em>Ficus</em>.</li>
            </ul>
          </div>

          <div class="p-3 bg-slate-800/90 rounded-xl border border-slate-700">
            <span class="text-sky-400 font-bold block text-xs">4. Soil Science & Silviculture</span>
            <ul class="text-[11px] text-slate-300 mt-1 space-y-1 list-disc list-inside">
              <li><strong>ICAR - IARI Pusa:</strong> Soil-compost-sand 50:30:20 planting ratios.</li>
              <li><strong>FAO (UN):</strong> Urban & Peri-Urban Forestry (UPF) microclimate cooling.</li>
              <li><strong>NMPB (AYUSH):</strong> Medicinal & antioxidant botanical profiles.</li>
            </ul>
          </div>
        </div>

        <div class="p-2 bg-emerald-950/40 border border-emerald-800/50 rounded-xl text-center text-[11px] text-emerald-300">
          All environmental recommendations and botanical specs are aligned with Indian National Forestry Standards.
        </div>
      </div>
    `
  }
];

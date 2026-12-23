import { Destination, TravelerReview, Experience } from '../types';

export const CURRENCY_RATES = {
  USD: { symbol: '$', rate: 1.0, code: 'USD' },
  EUR: { symbol: '€', rate: 0.92, code: 'EUR' },
  GBP: { symbol: '£', rate: 0.79, code: 'GBP' },
  JPY: { symbol: '¥', rate: 155.0, code: 'JPY' },
};

export const DESTINATIONS: Destination[] = [
  {
    "id": "kyoto-zen",
    "name": "Kyoto & The Ancient Nakasendo",
    "country": "Japan",
    "region": "Asia",
    "category": "cultural",
    "pricePerPerson": 1400,
    "durationDays": 9,
    "rating": 4.97,
    "reviewCount": 148,
    "heroImage": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Private temples, bamboo groves & samurai post towns in the Kiso Valley",
    "overview": "Immerse in timeless Japan with private before-hours access to UNESCO temple gardens, authentic kaiseki dining with tea masters, and gentle hikes along the historic stone-paved Nakasendo highway.",
    "highlights": [
      "Before-hours private tour of Daitoku-ji Zen rock gardens",
      "2-day guided walk through historic Magome and Tsumago post towns",
      "Ryokan stays with open-air cypress onsen mineral baths",
      "Intimate calligraphy and matcha ceremony with a 14th-gen master"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival in Kyoto & Twilight Gion Walk",
        "description": "Private airport transfer to your luxury machiya retreat. Twilight introduction stroll through preservation alleys.",
        "activities": [
          "Welcome tea reception",
          "Private lantern-lit walking tour",
          "Welcome Kaiseki dinner"
        ]
      },
      {
        "day": 2,
        "title": "Zen Sanctuaries & Arashiyama Bamboo Grove",
        "description": "Sunrise meditation session at Tenryu-ji before gates open to the public, followed by the bamboo path.",
        "activities": [
          "Dawn bamboo forest walk",
          "Zen meditation session",
          "Traditional tofu feast along the Oi river"
        ]
      },
      {
        "day": 3,
        "title": "Artisan Workshops & Tea Master Encounters",
        "description": "Meet textile weavers and iron kettle craftsmen who have preserved ancient crafts for six centuries.",
        "activities": [
          "Nishijin silk weaving studio",
          "Private tea pavilion ritual",
          "Seasonal shojin ryori dinner"
        ]
      },
      {
        "day": 4,
        "title": "The Nakasendo Way: Magome to Tsumago",
        "description": "Scenic train into the Kiso Valley and a peaceful 8-kilometer hike between wooden samurai post towns.",
        "activities": [
          "Post town exploration",
          "Forested mountain path hike",
          "Traditional irori hearth dinner"
        ]
      }
    ],
    "weatherTemp": "19°C / 66°F",
    "weatherCondition": "Pleasant & Crisp",
    "bestSeason": "Spring (Sakura) & Autumn (Momiji)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "amalfi-coast",
    "name": "Amalfi Coast & Capri by Private Sail",
    "country": "Italy",
    "region": "Europe",
    "category": "beach",
    "pricePerPerson": 1650,
    "durationDays": 7,
    "rating": 4.95,
    "reviewCount": 182,
    "heroImage": "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Cliffside lemon groves, private Riva wooden boats & hidden coves",
    "overview": "Savor the Mediterranean lifestyle with private cliffside villa stays, chartered yacht excursions to secluded swimming grottos in Capri, and private wine tastings in historic Ravello vineyards.",
    "highlights": [
      "Full-day private wooden boat charter along Capri and the Faraglioni rocks",
      "Hike the famed Path of the Gods (Sentiero degli Dei) with a coastal botanist",
      "Private limoncello and organic pasta masterclass in a clifftop lemon grove",
      "Sunset classical concert in the cliff gardens of Villa Rufolo"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Welcome to Positano & Cliffside Aperitivo",
        "description": "Private chauffeur transfer from Naples along the panoramic coastline. Sunset spritz with views over the pastel cascade of Positano.",
        "activities": [
          "Villa check-in",
          "Sunset cocktail reception",
          "Seafood dinner on the beach terrace"
        ]
      },
      {
        "day": 2,
        "title": "Private Yacht Charter to Capri & Blue Grotto",
        "description": "Sail aboard a handcrafted Gozzo Sorrentino to secluded emerald swimming coves unreachable by land.",
        "activities": [
          "Private boat cruise",
          "Snorkeling in Faraglioni coves",
          "Lunch at cliffside beach club"
        ]
      },
      {
        "day": 3,
        "title": "Path of the Gods & Vineyard Cellars",
        "description": "Morning trek above the clouds between Bomerano and Nocelle, followed by wine tasting at a heritage estate.",
        "activities": [
          "Sentiero degli Dei trail",
          "Aged Aglianico wine tasting",
          "Wood-fired oven pizza workshop"
        ]
      }
    ],
    "weatherTemp": "24°C / 75°F",
    "weatherCondition": "Sunny & Sea Breeze",
    "bestSeason": "May - October",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "swiss-alps",
    "name": "Matterhorn & Swiss Valais Alpine Treks",
    "country": "Switzerland",
    "region": "Europe",
    "category": "mountain",
    "pricePerPerson": 1950,
    "durationDays": 8,
    "rating": 4.98,
    "reviewCount": 114,
    "heroImage": "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Glacier vistas, alpine cogwheel trains & mountain chalet luxury",
    "overview": "Traverse high-alpine trails between Zermatt, the Gornergrat glacier, and the Jungfrau region. Enjoy seamless luggage forwarding, luxury thermal spa retreats, and five-course fondue celebrations.",
    "highlights": [
      "Glacier sunrise trek facing the iconic pyramid of the Matterhorn",
      "Scenic Gornergrat cogwheel train journey through pine forests",
      "Alpine cheese-making workshop in a high-altitude mountain hut",
      "Thermal mineral spa rejuvenation overlooking snow-capped peaks"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival in Zermatt (Car-Free Village)",
        "description": "Scenic panoramic rail journey into car-free Zermatt. Check into your timber-and-glass alpine chalet.",
        "activities": [
          "Electric carriage transfer",
          "Welcome alpine herbal tea & raclette dinner"
        ]
      },
      {
        "day": 2,
        "title": "5 Lakes Walk & Reflection of the Matterhorn",
        "description": "Hike past crystal Stellisee and Grindjisee, where the Matterhorn mirrors flawlessly in still alpine waters.",
        "activities": [
          "Lake loop hike",
          "Picnic with Swiss cheeses and dried meats",
          "Thermal spa session"
        ]
      },
      {
        "day": 3,
        "title": "Gorner Glacier Descent & Ice Palace",
        "description": "Ascend to 3,100 meters and walk inside sculpted glacial tunnels alongside an expert glaciologist.",
        "activities": [
          "Glacial cave walk",
          "Alpine flora identification",
          "Chalet dinner with Valais wines"
        ]
      }
    ],
    "weatherTemp": "16°C / 61°F",
    "weatherCondition": "Clear & Alpine Fresh",
    "bestSeason": "June - September / Dec - April (Snow)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "serengeti-safari",
    "name": "Serengeti Migration & Ngorongoro Crater",
    "country": "Tanzania",
    "region": "Africa",
    "category": "adventure",
    "pricePerPerson": 2850,
    "durationDays": 10,
    "rating": 4.99,
    "reviewCount": 204,
    "heroImage": "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Sunrise hot air balloons, Big Five tracking & luxury canvas camps",
    "overview": "Witness the greatest wildlife spectacle on Earth. Traverse the endless plains of the Serengeti and descend into the UNESCO Ngorongoro caldera with private open-sided 4x4 vehicles and senior Maasai trackers.",
    "highlights": [
      "Dawn hot air balloon safari drifting over the Great Migration",
      "Exclusive private concession stays with night game drives",
      "Private picnic on the floor of the 2,000-foot Ngorongoro volcanic crater",
      "Cultural exchange with elder Maasai botanists learning ancestral bushcraft"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arusha to Tarangire Elephant Sanctuary",
        "description": "Fly into Kilimanjaro and transfer to Tarangire, famous for giant baobabs and ancient elephant herds.",
        "activities": [
          "Sunset game drive",
          "Bush dinner under the Southern Cross stars"
        ]
      },
      {
        "day": 2,
        "title": "Ngorongoro Caldera Descent",
        "description": "Drive down the lush crater wall into an intact caldera harboring endangered black rhinos and flamingo lakes.",
        "activities": [
          "Full-day crater safari",
          "Picnic by hippo pool",
          "Rim lodge sunset viewing"
        ]
      },
      {
        "day": 3,
        "title": "Heart of the Serengeti & Sunrise Balloon",
        "description": "Glide in silent wonder above migrating wildebeest, zebras, and prowling lion prides.",
        "activities": [
          "Hot air balloon safari",
          "Champagne breakfast in the bush",
          "Predator tracking drive"
        ]
      }
    ],
    "weatherTemp": "27°C / 81°F",
    "weatherCondition": "Warm Days, Cool Nights",
    "bestSeason": "July - October & Dec - March",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "iceland-aurora",
    "name": "Icelandic Glaciers & Aurora Borealis",
    "country": "Iceland",
    "region": "Europe",
    "category": "arctic",
    "pricePerPerson": 1500,
    "durationDays": 7,
    "rating": 4.94,
    "reviewCount": 167,
    "heroImage": "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1483181957632-8bda974cbc91?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Thermal geothermal lagoons, crystal ice caves & midnight northern lights",
    "overview": "Chasing the magical Northern Lights across black sand beaches, thundering waterfalls, and sapphire blue glacier caves. Unwind in mineral-rich geothermal hot springs under starry Arctic skies.",
    "highlights": [
      "Nightly aurora chase guided by professional astronomical photographers",
      "Crampon trek into the natural sapphire ice caves of Vatnajökull",
      "Relaxation at the remote Sky Lagoon and private geo-thermal baths",
      "Walk behind Seljalandsfoss waterfall and explore Diamond Beach"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Reykjavik to Golden Circle & Geothermal Baths",
        "description": "Private Super Jeep pickup, exploring Thingvellir rift valley and erupting Strokkur geyser.",
        "activities": [
          "Tectonic plate walk",
          "Geyser exploration",
          "Evening thermal soak"
        ]
      },
      {
        "day": 2,
        "title": "South Coast Waterfalls & Black Sand Reynisfjara",
        "description": "Marvel at Skógafoss and basalt sea stacks before heading east toward the glacier lagoon.",
        "activities": [
          "Waterfall walk",
          "Black beach exploration",
          "Night aurora scouting"
        ]
      },
      {
        "day": 3,
        "title": "Jökulsárlón Glacier Lagoon & Diamond Ice Beach",
        "description": "Watch giant turquoise icebergs drift out to the Atlantic and explore glowing blue ice tunnels.",
        "activities": [
          "Zodiac boat among icebergs",
          "Ice cave photography",
          "Nordic culinary dinner"
        ]
      }
    ],
    "weatherTemp": "2°C / 35°F",
    "weatherCondition": "Crisp Arctic & Starlit",
    "bestSeason": "September - April",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "machu-picchu",
    "name": "Sacred Valley & Machu Picchu Sanctuary",
    "country": "Peru",
    "region": "Americas",
    "category": "cultural",
    "pricePerPerson": 1250,
    "durationDays": 8,
    "rating": 4.96,
    "reviewCount": 133,
    "heroImage": "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1531968455001-5c5272a41129?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589802829985-817e51171b92?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Inca astronomy, cloud forests & private Hiram Bingham luxury train",
    "overview": "Unveil the spiritual heart of the Andes. Travel aboard the 1920s-style Belmond Hiram Bingham train, experience sunrise over the Sun Gate, and learn ancient Andean textile traditions in high-mountain villages.",
    "highlights": [
      "Exclusive early-access entry to Machu Picchu citadel before train crowds",
      "Journey on the Belmond Hiram Bingham train with live Andean music and pisco sours",
      "Traditional Pachamanca earth-oven feast prepared by indigenous Quechua families",
      "Acclimatization retreat in the Sacred Valley surrounded by towering Andean peaks"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Cusco to Sacred Valley Acclimatization",
        "description": "Descend to the warmer Sacred Valley of the Incas. Visit the circular agricultural terraces of Moray.",
        "activities": [
          "Salt mines of Maras",
          "Terrace exploration",
          "Andean herbal welcome"
        ]
      },
      {
        "day": 2,
        "title": "Living Inca Town of Ollantaytambo",
        "description": "Explore the massive sun temple fortress and cobblestone alleys preserved since the 15th century.",
        "activities": [
          "Fortress climb",
          "Quechua community textile demo",
          "Farm-to-table dinner"
        ]
      },
      {
        "day": 3,
        "title": "Hiram Bingham Train & Machu Picchu First Light",
        "description": "Scenic journey through cloud forest canyons to the citadel perched dramatically above the Urubamba river.",
        "activities": [
          "Luxury train journey",
          "Guided citadel exploration",
          "Huayna Picchu climb option"
        ]
      }
    ],
    "weatherTemp": "20°C / 68°F",
    "weatherCondition": "Mild & Mountain Sunny",
    "bestSeason": "April - October",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": false
  },
  {
    "id": "santorini-retreat",
    "name": "Santorini & Milos Aegean Cyclades",
    "country": "Greece",
    "region": "Europe",
    "category": "beach",
    "pricePerPerson": 1150,
    "durationDays": 7,
    "rating": 4.93,
    "reviewCount": 155,
    "heroImage": "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Whitewashed caldera suites, lunar beaches & volcanic catamaran cruises",
    "overview": "Experience the magic of the Cyclades with cliffside infinity pools in Oia, private catamaran sails across volcanic calderas, and private excursions to Milos’ lunar Sarakiniko rock formations.",
    "highlights": [
      "Private sunset catamaran sail with grilled seafood and volcanic hot spring swim",
      "Exclusive cliffside infinity pool suite overlooking the caldera in Imerovigli",
      "Day trip to secret coves and pirate caves of Kleftiko in Milos",
      "Assyrtiko volcanic wine tasting in a 300-year-old subterranean cave cellar"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Caldera Check-In & Oia Sunset",
        "description": "Private transfer to your whitewashed cliffside cave suite. Toast to the iconic Aegean sunset from your private terrace.",
        "activities": [
          "Suite check-in",
          "Sunset cocktail reception",
          "Greek tasting menu"
        ]
      },
      {
        "day": 2,
        "title": "Catamaran Cruise & Hot Springs",
        "description": "Sail past the Red Beach and White Beach, swimming in therapeutic sulfur springs warmed by the underwater volcano.",
        "activities": [
          "Catamaran sailing",
          "Snorkeling",
          "Onboard fresh lunch"
        ]
      }
    ],
    "weatherTemp": "26°C / 79°F",
    "weatherCondition": "Sunny & Warm Breeze",
    "bestSeason": "May - October",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": false
  },
  {
    "id": "bali-ubud",
    "name": "Ubud Sanctuaries & Nusa Penida Cliffs",
    "country": "Indonesia",
    "region": "Asia",
    "category": "luxury",
    "pricePerPerson": 800,
    "durationDays": 8,
    "rating": 4.92,
    "reviewCount": 119,
    "heroImage": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Emerald rice terraces, sacred water cleansings & private jungle pool villas",
    "overview": "Immerse your spirit in the artistic heart of Bali. Rejuvenate with private yoga pavilions suspended over river valleys, sacred Melukat water blessings with high priests, and private speedboat charters to manta ray lagoons.",
    "highlights": [
      "Private villa with heated infinity pool overlooking the Ayung River valley",
      "Purification ceremony at Tirta Empul temple guided by an indigenous Mangku",
      "Private yacht to Nusa Penida to swim with gentle giant oceanic manta rays",
      "Cooking class in an organic farm foraging local spices and galangal"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival into Ubud Rainforest Retreat",
        "description": "Chauffeured transfer to your secluded villa. Sound healing meditation session to unwind from travel.",
        "activities": [
          "Chakra wellness check-in",
          "Sound bath session",
          "Balinese feast"
        ]
      },
      {
        "day": 2,
        "title": "Tegallalang Rice Terraces & Herbal Farm",
        "description": "Morning walk along UNESCO water-sharing subak terraces before heat of the day.",
        "activities": [
          "Rice terrace walk",
          "Organic farm lunch",
          "Balinese massage"
        ]
      }
    ],
    "weatherTemp": "28°C / 82°F",
    "weatherCondition": "Tropical & Lush",
    "bestSeason": "April - October",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": false
  },
  {
    "id": "morocco-sahara",
    "name": "Marrakech Medina & Sahara Dune Luxury Camp",
    "country": "Morocco",
    "region": "Africa",
    "category": "cultural",
    "pricePerPerson": 1350,
    "durationDays": 8,
    "rating": 4.96,
    "reviewCount": 134,
    "heroImage": "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Ornate palatial riads, High Atlas mountain passes & golden Erg Chebbi dunes",
    "overview": "Journey through the storied imperial kingdoms of Morocco. Unravel secret spice alleys in Marrakech, wind through high cedar forests of the Atlas Mountains, and arrive by private camel caravan to an opulent tented camp deep in the Sahara Desert.",
    "highlights": [
      "Private heritage riad exclusive reservation in the heart of the Marrakech Medina",
      "Sunset camel trek across towering 150-meter rose-gold dunes of Erg Chebbi",
      "Astronomical stargazing and traditional Gnawa music performance around desert campfire",
      "Private culinary masterclass preparing slow-braised tagines with saffron and preserved lemons"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Marrakech Arrival & Secret Palaces",
        "description": "Private chauffeur transfer to your ornate riad. Evening lantern walk through Bahia Palace gardens and Jemaa el-Fnaa square.",
        "activities": [
          "Riad welcome mint tea",
          "Bahia Palace private tour",
          "Moroccan rooftop dinner"
        ]
      },
      {
        "day": 2,
        "title": "High Atlas Crossing & Ait Benhaddou Fortress",
        "description": "Traverse the dramatic Tizi n’Tichka pass to the red clay UNESCO ksar of Ait Benhaddou.",
        "activities": [
          "Scenic mountain drive",
          "Ancient fortress walking tour",
          "Berber village lunch"
        ]
      },
      {
        "day": 3,
        "title": "Sahara Gateway & Dunes of Erg Chebbi",
        "description": "Transition into custom 4x4 vehicles across fossil beds, followed by a camel caravan into the deep dunes.",
        "activities": [
          "Dune camel ride",
          "Campfire desert feast",
          "Stargazing with local astronomer"
        ]
      }
    ],
    "weatherTemp": "25°C / 77°F",
    "weatherCondition": "Warm Sun & Starry Nights",
    "bestSeason": "October - April",
    "groupSize": "Max 6 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "norway-fjords",
    "name": "Lofoten Islands & Geiranger Fjord Voyage",
    "country": "Norway",
    "region": "Europe",
    "category": "arctic",
    "pricePerPerson": 1800,
    "durationDays": 8,
    "rating": 4.97,
    "reviewCount": 142,
    "heroImage": "https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1483181957632-8bda974cbc91?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Jagged sea peaks, restored red rorbuer cabins & electric catamaran cruises",
    "overview": "Immerse yourself in the dramatic vertical grandeur of Nordic fjords. Kayak calm emerald waters framed by granite spires, sleep in authentic fisherman cabins above the tides, and cruise whisper-quiet electric vessels deep into Geirangerfjord.",
    "highlights": [
      "Stay in heritage seaside rorbuer cabins with private wood-fired saunas and fjord plunges",
      "Sea kayak expedition among the granite archipelago of Reinefjorden",
      "Silent zero-emission catamaran cruise through UNESCO Geirangerfjord waterfalls",
      "Sea eagle safari with wildlife biologists in Trollfjord"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival in Svolvær & Lofoten Archipelago",
        "description": "Flight into Evenes and private coastal drive over scenic bridges to your waterfront rorbu.",
        "activities": [
          "Waterfront cabin check-in",
          "Arctic cod dinner",
          "Midnight sun / Aurora briefing"
        ]
      },
      {
        "day": 2,
        "title": "Reinefjorden Kayak & Reinebringen Ridge",
        "description": "Paddle between sheer mountain walls, followed by an optional wooden staircase ascent of Reinebringen.",
        "activities": [
          "Fjord sea kayaking",
          "Panoramas from Reinebringen",
          "Floating sauna session"
        ]
      },
      {
        "day": 3,
        "title": "Electric Catamaran Voyage to Geiranger",
        "description": "Glide silently past the Seven Sisters and Suitor waterfalls cascading hundreds of meters into turquoise waters.",
        "activities": [
          "Electric catamaran cruise",
          "Cliffside goat farm visit",
          "Nordic culinary tasting menu"
        ]
      }
    ],
    "weatherTemp": "12°C / 54°F",
    "weatherCondition": "Crisp & Mountain Mist",
    "bestSeason": "June - August (Midnight Sun) / Oct - March (Aurora)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "nz-fiordland",
    "name": "Queenstown & Milford Sound Wilderness",
    "country": "New Zealand",
    "region": "Oceania",
    "category": "adventure",
    "pricePerPerson": 2100,
    "durationDays": 9,
    "rating": 4.98,
    "reviewCount": 120,
    "heroImage": "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Glacial heli-hiking, ancient beech rainforests & private fiord charters",
    "overview": "Unearth the raw primeval beauty of New Zealand’s South Island. Fly by helicopter onto ancient blue ice glaciers, cruise beneath cascading waterfalls in Milford Sound, and taste world-renowned Pinot Noirs in Central Otago.",
    "highlights": [
      "Helicopter flight landing on pristine upper snowfields of Mt. Aspiring",
      "Private overnight luxury boat cruise moored beneath sheer cliffs of Milford Sound",
      "Guided trek on key highlight sections of the Routeburn and Milford tracks",
      "Exclusive barrel tastings with master winemakers in the Bannockburn valley"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Queenstown Arrival on Lake Wakatipu",
        "description": "Private transfer to your boutique lodge overlooking the Remarkables mountain range.",
        "activities": [
          "Lodge reception",
          "Lakefront sunset stroll",
          "New Zealand lamb & venison feast"
        ]
      },
      {
        "day": 2,
        "title": "Glacier Heli-Hike & High Country Alpine Picnic",
        "description": "Soar over the Southern Alps to land directly on blue ice with crampons and an alpine guide.",
        "activities": [
          "Scenic helicopter flight",
          "Glacial ridge trek",
          "Gourmet mountain picnic"
        ]
      },
      {
        "day": 3,
        "title": "Milford Sound Overnight Fiord Charter",
        "description": "Journey through the Homer Tunnel into Fiordland and board your private vessel as day visitors depart.",
        "activities": [
          "Fiord wildlife spotting (fur seals & penguins)",
          "Kayak under Stirling Falls",
          "Stargazing on deck"
        ]
      }
    ],
    "weatherTemp": "18°C / 64°F",
    "weatherCondition": "Temperate & Alpine Fresh",
    "bestSeason": "November - April",
    "groupSize": "Max 6 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "egypt-nile",
    "name": "The Nile Odyssey: Cairo, Luxor & Aswan Private Dahabiya",
    "country": "Egypt",
    "region": "Africa",
    "category": "cultural",
    "pricePerPerson": 1600,
    "durationDays": 9,
    "rating": 4.95,
    "reviewCount": 160,
    "heroImage": "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Private Giza pyramids access, Tutankhamun’s treasures & vintage wooden sail boats",
    "overview": "Step into 5,000 years of living antiquity. Walk between the paws of the Great Sphinx on a private after-hours permit, sail silently down the Nile aboard a handcrafted wooden Dahabiya, and discover painted tombs in the Valley of the Kings guided by leading Egyptologists.",
    "highlights": [
      "Private after-hours entry between the paws of the Great Sphinx of Giza",
      "4-night private sail on a bespoke twin-masted wooden Dahabiya with private chef",
      "Exclusive descent into Tutankhamun and Seti I tombs in Luxor with master Egyptologists",
      "Dawn hot air balloon ascension over the Colossi of Memnon and Hatshepsut temple"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Cairo Arrival & Great Pyramids First Sight",
        "description": "Private VIP airport assistance, transfer to the historic Mena House hotel facing the Giza Pyramids.",
        "activities": [
          "Pyramid-view welcome cocktail",
          "Introduction dinner with head Egyptologist"
        ]
      },
      {
        "day": 2,
        "title": "Private Sphinx Permit & Grand Egyptian Museum",
        "description": "Walk right into the inner enclosure between the Sphinx’s paws before touring the Grand Egyptian Museum.",
        "activities": [
          "Sphinx private dawn tour",
          "Tutankhamun gallery exploration",
          "Egyptian mezze lunch"
        ]
      },
      {
        "day": 3,
        "title": "Fly to Luxor & Board Wooden Dahabiya",
        "description": "Fly south to ancient Thebes and step aboard your private sailing vessel on the tranquil Nile.",
        "activities": [
          "Temple of Karnak private walk",
          "Embarkation on Dahabiya",
          "Sunset sail with live oud music"
        ]
      }
    ],
    "weatherTemp": "26°C / 79°F",
    "weatherCondition": "Warm Sun & Dry Desert Breeze",
    "bestSeason": "October - April",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": false
  },
  {
    "id": "costa-rica-canopy",
    "name": "Arenal Volcano & Corcovado Cloud Forest Eco-Lodge",
    "country": "Costa Rica",
    "region": "Americas",
    "category": "adventure",
    "pricePerPerson": 950,
    "durationDays": 8,
    "rating": 4.93,
    "reviewCount": 98,
    "heroImage": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Hanging canopy bridges, natural hot springs & pristine Pacific rainforests",
    "overview": "Immerse yourself in Central America’s biodiversity crown jewel. Walk suspension bridges above mist-shrouded cloud forests, soak in thermal mineral rivers warmed by Arenal volcano, and encounter tapirs, sloths, and scarlet macaws in Corcovado National Park.",
    "highlights": [
      "Private naturalist-guided trek across the 16 hanging canopy bridges of Mistico",
      "Natural volcanic thermal mineral river soak at twilight with tropical fruit cocktails",
      "Boat expedition into the remote Osa Peninsula and primary rainforest of Corcovado",
      "Night walk with herpetologists uncovering bioluminescent fungi and glass frogs"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "San José to Arenal Volcano Valley",
        "description": "Private chauffeur through coffee highlands to your eco-villa facing the volcanic cone.",
        "activities": [
          "Eco-lodge check-in",
          "Thermal pool relaxation",
          "Costa Rican organic dinner"
        ]
      },
      {
        "day": 2,
        "title": "Canopy Walk & Volcanic Lava Fields",
        "description": "Walk suspended 60 meters above primary forest canopy, followed by trails through 1968 lava flows.",
        "activities": [
          "Canopy bridges trek",
          "Birding for toucans and quetzals",
          "Volcano sunset viewing"
        ]
      },
      {
        "day": 3,
        "title": "Flight to Osa Peninsula & Corcovado",
        "description": "Charter bush plane into the Drake Bay wilderness and enter National Geographic’s most biologically intense place on Earth.",
        "activities": [
          "Bush flight over coast",
          "Rainforest trail to Sirena station",
          "Sunset Pacific beach walk"
        ]
      }
    ],
    "weatherTemp": "27°C / 81°F",
    "weatherCondition": "Lush & Tropical Warmth",
    "bestSeason": "December - May",
    "groupSize": "Max 6 travelers",
    "difficulty": "Moderate",
    "featured": false
  },
  {
    "id": "bhutan-thunder-dragon",
    "name": "Kingdom of the Thunder Dragon: Tiger's Nest & Punakha",
    "country": "Bhutan",
    "region": "Asia",
    "category": "cultural",
    "pricePerPerson": 2150,
    "durationDays": 8,
    "rating": 4.99,
    "reviewCount": 88,
    "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Paro_Taktsang,_Bhutan_(edited).jpg?width=1400",
    "gallery": [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Punakha_Dzong,_Bhutan_02.jpg?width=1400",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Druk_Wangyal_Chortens,_Bhutan_01.jpg?width=1400",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Taktsang_Monastery,_Bhutan_01.jpg?width=1400"
    ],
    "tagline": "Clifftop monasteries, Gross National Happiness & pristine Himalayan valleys",
    "overview": "Enter the carbon-negative Himalayan realm of Bhutan where spirituality and untouched landscapes intertwine. Ascend to Paro Taktsang (Tiger’s Nest) clinging to a 900-meter sheer cliff, receive private blessings from senior lamas, and cycle through the subtropical Punakha valley.",
    "highlights": [
      "Private pilgrimage hike to iconic Paro Taktsang monastery (Tiger’s Nest)",
      "Traditional hot-stone herbal bath with river stones and artemisia leaves",
      "Private discourse on Gross National Happiness with Bhutanese scholars",
      "Exploration of the 17th-century Punakha Dzong at the confluence of sacred rivers"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Dramatic Himalayan Flight into Paro",
        "description": "Sweeping descent past Everest and Kanchenjunga into Paro. Drive to Thimphu capital for welcome blessings.",
        "activities": [
          "Scenic mountain flight",
          "Tashichho Dzong visit",
          "Traditional Bhutanese welcome dinner"
        ]
      },
      {
        "day": 2,
        "title": "Dochula Pass & Punakha Valley of Rivers",
        "description": "Cross the 3,100-meter Dochula Pass framed by 108 chortens with panoramas of snow-capped Himalayan peaks.",
        "activities": [
          "Pass prayer flag ceremony",
          "Punakha fortress tour",
          "Riverside suspension bridge walk"
        ]
      },
      {
        "day": 3,
        "title": "Pilgrimage Ascent to Tiger’s Nest (Taktsang)",
        "description": "Hike through blue pine forests festooned with Spanish moss to the clifftop sanctuary of Guru Rinpoche.",
        "activities": [
          "Tiger’s Nest mountain hike",
          "Monastery interior meditation",
          "Evening herbal hot stone bath"
        ]
      }
    ],
    "weatherTemp": "17°C / 63°F",
    "weatherCondition": "Crisp Mountain Air & Sunshine",
    "bestSeason": "March - May & September - November",
    "groupSize": "Max 6 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "france-provence",
    "name": "Provence Lavender Valleys & Côte d’Azur Châteaux",
    "country": "France",
    "region": "Europe",
    "category": "luxury",
    "pricePerPerson": 1750,
    "durationDays": 7,
    "rating": 4.94,
    "reviewCount": 175,
    "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Lavender_fields_of_Valensole,_2019.jpg?width=1400",
    "gallery": [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Chambord_Castle_Northwest_facade.jpg?width=1400",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Gordes_pano.jpg?width=1400",
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80"
    ],
    "tagline": "Purple lavender horizons, private truffle groves & vintage sports car routes",
    "overview": "Immerse in the quintessential elegance of southern France. Drive vintage convertibles through hilltop Luberon villages, hunt black truffles with expert dogs, stay in converted 18th-century châteaux estates, and cruise private Riva boats into secluded Mediterranean calanques.",
    "highlights": [
      "Private vintage convertible drive along the scenic Gordes and Roussillon lavender routes",
      "Truffle foraging walk with local provencal farmers and wine pairing degustation",
      "Exclusive private yacht sail into the dramatic white limestone Calanques of Cassis",
      "Cooking workshop with a Michelin-starred chef in an ancient bastide kitchen garden"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Avignon to Luberon Château Check-In",
        "description": "Private TGV station pickup and transfer to your stone bastide surrounded by cypress and olive groves.",
        "activities": [
          "Château arrival",
          "Pastis & rosé aperitif",
          "Provencal farm-to-table dinner"
        ]
      },
      {
        "day": 2,
        "title": "Lavender Plateaus of Valensole & Gordes",
        "description": "Morning photographic excursion across purple lavender oceans and the ochre cliffs of Roussillon.",
        "activities": [
          "Lavender distillery tour",
          "Village market exploration",
          "Vineyard wine tasting"
        ]
      },
      {
        "day": 3,
        "title": "Cassis Calanques & Mediterranean Sea",
        "description": "Head south to the azure coast and board a private yacht exploring limestone fjord sea caves.",
        "activities": [
          "Private boat cruise",
          "Calanques sea swimming",
          "Bouillabaisse dinner on harbor"
        ]
      }
    ],
    "weatherTemp": "25°C / 77°F",
    "weatherCondition": "Warm Sun & Lavender Breeze",
    "bestSeason": "June - September",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": false
  },
  {
    "id": "canada-rockies",
    "name": "Banff, Lake Louise & Jasper Canadian Rockies",
    "country": "Canada",
    "region": "Americas",
    "category": "mountain",
    "pricePerPerson": 1400,
    "durationDays": 7,
    "rating": 4.95,
    "reviewCount": 140,
    "heroImage": "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Electric turquoise glacial lakes, grizzly bear corridors & Icefields Parkway",
    "overview": "Behold North America’s grandest alpine wilderness. Paddle handcrafted cedar canoes across turquoise Moraine Lake at dawn, trek across millennia-old Athabasca glacier ice, and soak in historic hot springs framed by jagged Rocky Mountain peaks.",
    "highlights": [
      "Exclusive dawn canoe launch on Lake Louise before park visitors arrive",
      "Private wildlife safari spotting grizzly bears, elk, bighorn sheep, and wolves",
      "Helicopter landing on high wilderness alpine ridges above Abraham Lake",
      "Columbia Icefields skywalk and glacier walking experience with glaciologists"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Calgary to Banff National Park",
        "description": "Chauffeured mountain transfer into the heart of Banff. Check into the historic castle-like Fairmont.",
        "activities": [
          "Fairmont check-in",
          "Banff hot springs soak",
          "Canadian game tasting menu"
        ]
      },
      {
        "day": 2,
        "title": "Moraine Lake & Plain of Six Glaciers",
        "description": "Sunrise photography at the Valley of the Ten Peaks, followed by a hike to the historic alpine tea house.",
        "activities": [
          "Dawn canoe on Moraine Lake",
          "Glacier trail hike",
          "Afternoon high tea at alpine hut"
        ]
      },
      {
        "day": 3,
        "title": "Icefields Parkway to Jasper Wilderness",
        "description": "Drive one of the world’s most scenic highways past hanging glaciers and cascading waterfalls.",
        "activities": [
          "Athabasca glacier trek",
          "Skywalk glass floor viewing",
          "Dark sky preserve stargazing"
        ]
      }
    ],
    "weatherTemp": "18°C / 64°F",
    "weatherCondition": "Crisp Pine Air & Alpine Blue",
    "bestSeason": "June - September (Summer) / Dec - April (Ski)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": false
  },
  {
    "id": "australia-reef",
    "name": "Great Barrier Reef & Whitsundays Coral Expedition",
    "country": "Australia",
    "region": "Oceania",
    "category": "beach",
    "pricePerPerson": 1850,
    "durationDays": 8,
    "rating": 4.96,
    "reviewCount": 112,
    "heroImage": "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Heart Reef seaplane flights, 98% pure silica sand & private yacht diving",
    "overview": "Witness the largest living structure on our planet. Take off in a private seaplane over the famous Heart Reef, walk barefoot on Whitehaven Beach’s swirling silica sands, and snorkel with marine biologists on secluded outer reef coral gardens.",
    "highlights": [
      "Scenic private seaplane flight circling Heart Reef and the coral atolls",
      "3-day private catamaran cruise through the 74 tropical Whitsunday Islands",
      "Night snorkel among bioluminescent coral with certified marine scientists",
      "Private helicopter beach landing on pristine Langford Island spit for sunset canapés"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Hamilton Island Arrival & Catamaran Boarding",
        "description": "Welcome to the Whitsundays. Board your crewed catamaran and set sail for secluded anchorages.",
        "activities": [
          "Yacht safety & orientation",
          "Sunset sail across Whitsunday Passage",
          "Fresh seafood dinner on deck"
        ]
      },
      {
        "day": 2,
        "title": "Whitehaven Beach & Hill Inlet Silica Swirls",
        "description": "Anchor off the world-famous pure silica sands. Walk to the Hill Inlet lookout for panoramic tidal colors.",
        "activities": [
          "Beach paddleboarding",
          "Hill Inlet lookout hike",
          "Snorkeling with stingrays and sea turtles"
        ]
      },
      {
        "day": 3,
        "title": "Outer Great Barrier Reef & Seaplane",
        "description": "Sail to outer reef drop-offs where giant clams and colorful clownfish inhabit pristine coral bommies.",
        "activities": [
          "Guided coral drift snorkel",
          "Seaplane aerial flight",
          "Star observation over the Pacific"
        ]
      }
    ],
    "weatherTemp": "26°C / 79°F",
    "weatherCondition": "Tropical Sunshine & Gentle Waves",
    "bestSeason": "May - November",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": false
  },
  {
    "id": "chile-patagonia",
    "name": "Torres del Paine & Patagonia Glacial Wilderness",
    "country": "Chile",
    "region": "Americas",
    "category": "adventure",
    "pricePerPerson": 2300,
    "durationDays": 9,
    "rating": 4.97,
    "reviewCount": 105,
    "heroImage": "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Granite spires, turquoise iceberg lakes & Patagonian gaucho horseback rides",
    "overview": "Venture to the dramatic edge of South America. Trek beneath the colossal granite horns of the Cuernos del Paine, navigate Zodiac boats up to the 30-meter face of Grey Glacier, and experience traditional estancia life with legendary Patagonian gauchos.",
    "highlights": [
      "Hike the dramatic French Valley amphitheater surrounded by hanging glaciers",
      "Private boat navigation to the face of Glacier Grey among floating turquoise icebergs",
      "Horseback ride across the windswept Patagonian steppe with local gauchos",
      "Stay in luxury geodesic domes with wood stoves and 360-degree mountain views"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Punta Arenas to Torres del Paine National Park",
        "description": "Scenic drive across Patagonian pampas spotting guanacos and rheas to your eco-dome lodge.",
        "activities": [
          "Scenic pampas drive",
          "Lodge orientation & craft pisco sour",
          "Patagonian roast lamb dinner"
        ]
      },
      {
        "day": 2,
        "title": "Base of the Towers Epic Trek",
        "description": "Ascend through lenga beech forests and boulder moraines to the emerald tarn beneath the three granite towers.",
        "activities": [
          "Guided alpine day hike",
          "Glacial tarn picnic",
          "Evening muscle recovery sauna"
        ]
      },
      {
        "day": 3,
        "title": "Glacier Grey Boat & Ice Hike Option",
        "description": "Cruise Lake Grey past calving icebergs to the colossal wall of the Southern Patagonian Ice Field.",
        "activities": [
          "Lake Grey boat cruise",
          "Crampon ice walk",
          "Gaucho storytelling around hearth"
        ]
      }
    ],
    "weatherTemp": "14°C / 57°F",
    "weatherCondition": "Dynamic & Fresh Patagonian Air",
    "bestSeason": "November - March",
    "groupSize": "Max 8 travelers",
    "difficulty": "Challenging",
    "featured": false
  },
  {
    "id": "south-africa-cape",
    "name": "Cape Town, Franschhoek Winelands & Kruger Safari",
    "country": "South Africa",
    "region": "Africa",
    "category": "adventure",
    "pricePerPerson": 2250,
    "durationDays": 10,
    "rating": 4.98,
    "reviewCount": 190,
    "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Table_Mountain_from_Blouberg,_South_Africa_(4028515275).jpg?width=1400",
    "gallery": [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Male_Lion_and_Cub_Chitwa_South_Africa_Luca_Galuzzi_2004_edit1.jpg?width=1400",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Cape_Town_(ZA),_Cape_Peninsula_National_Park,_Cape_of_Good_Hope_--_2024_--_3276.jpg?width=1400",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80"
    ],
    "tagline": "Table Mountain sunsets, Cape Dutch historic cellars & Big Five luxury lodges",
    "overview": "Experience the pinnacle of African diversity. Ride the revolving cableway up Table Mountain, cycle through the rolling vineyards of Franschhoek, and enjoy premier game viewing in a private Kruger reserve where leopards and rhinos roam freely.",
    "highlights": [
      "Private helicopter transfer over the Cape of Good Hope and penguin beaches",
      "Exclusive cellar master tasting at a 300-year-old historic Cape Dutch wine estate",
      "4 days at a private Sabi Sands luxury lodge with off-road Big Five tracking",
      "Boma dinners around open fires under the southern African constellations"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Cape Town Arrival & Table Mountain First Light",
        "description": "Private airport meet-and-greet to your waterfront hotel. Sunset champagne cruise on Table Bay.",
        "activities": [
          "Waterfront hotel check-in",
          "Sunset catamaran cruise",
          "Cape Malay culinary experience"
        ]
      },
      {
        "day": 2,
        "title": "Cape Peninsula & Boulders Beach Penguins",
        "description": "Drive scenic Chapman’s Peak to see African penguins at Boulders Beach and the dramatic Cape Point cliffs.",
        "activities": [
          "Chapman’s Peak drive",
          "Penguin sanctuary visit",
          "Seafood lunch in Kalk Bay"
        ]
      },
      {
        "day": 3,
        "title": "Fly to Sabi Sands & Kruger Safari",
        "description": "Flight to private game reserve. First twilight game drive tracking nocturnal predators.",
        "activities": [
          "Bush flight transfer",
          "Sunset safari drive",
          "Lantern-lit boma feast"
        ]
      }
    ],
    "weatherTemp": "25°C / 77°F",
    "weatherCondition": "Sunny Days & Cool Safari Evenings",
    "bestSeason": "May - October (Wildlife) / Nov - April (Beaches)",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": false
  },
  {
    "id": "maldives-atoll",
    "name": "Baa Atoll UNESCO Biosphere Overwater Sanctuary",
    "country": "Maldives",
    "region": "Asia",
    "category": "luxury",
    "pricePerPerson": 2600,
    "durationDays": 6,
    "rating": 4.99,
    "reviewCount": 210,
    "heroImage": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Private overwater pool villas, manta ray feeding aggregations & private sandbanks",
    "overview": "Retreat into total tropical serenity. Reside in an opulent overwater villa with glass floor viewing panels, snorkel with hundreds of manta rays in Hanifaru Bay’s UNESCO biosphere, and indulge in private candlelit sandbank dinners under equatorial stars.",
    "highlights": [
      "Private overwater villa with freshwater infinity pool and direct lagoon lagoon access",
      "Snorkel with dozens of gentle oceanic manta rays in protected Hanifaru Bay",
      "Exclusive private sandbank dinner prepared by personal executive chef",
      "Under-lagoon spa treatment with glass ceiling watching tropical marine life"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Seaplane Arrival over Atolls",
        "description": "Scenic twin-otter seaplane flight across azure coral rings. Check into your overwater villa.",
        "activities": [
          "Seaplane flight",
          "Villa butler orientation",
          "Sunset overwater cocktails"
        ]
      },
      {
        "day": 2,
        "title": "Hanifaru Bay Manta Ray Expedition",
        "description": "Join resident marine biologists on a private speedboat to witness the world’s largest manta congregation.",
        "activities": [
          "Manta ray snorkeling",
          "Coral reef restoration workshop",
          "Private sandbank picnic"
        ]
      },
      {
        "day": 3,
        "title": "Underwater Spa & Starlight Cinema",
        "description": "Relax in the submerged wellness sanctuary before watching a classic film under the palm trees on the beach.",
        "activities": [
          "Underwater massage treatment",
          "Sunset dolphin cruise",
          "Barefoot cinema dinner"
        ]
      }
    ],
    "weatherTemp": "29°C / 84°F",
    "weatherCondition": "Warm Tropical Lagoon & Soft Ocean Breeze",
    "bestSeason": "November - April (Dry) / May - Nov (Mantas)",
    "groupSize": "Max 4 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "silk-road-uzbekistan",
    "name": "Samarkand, Bukhara & The Golden Silk Road",
    "country": "Uzbekistan",
    "region": "Asia",
    "category": "cultural",
    "pricePerPerson": 1050,
    "durationDays": 8,
    "rating": 4.98,
    "reviewCount": 142,
    "heroImage": "https://commons.wikimedia.org/wiki/Special:FilePath/Registan_Square_in_the_evening_2.jpg?width=1400",
    "gallery": [
      "https://commons.wikimedia.org/wiki/Special:FilePath/Registan_-_Gusjer.jpg?width=1400",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Shah-i-Zinda_01.jpg?width=1400",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Po-i-Kalyan_in_Bukhara_02.jpg?width=1400"
    ],
    "tagline": "Turquoise domes of Registan, ancient Silk Road caravanserais & master ceramicists",
    "overview": "Step into the golden age of the Great Silk Road. Marvel at the sublime azure mosaics of Registan Square in Samarkand, wander the intact medieval alleyways and minarets of sacred Bukhara, and dine in historic madrasah courtyards under starry desert skies.",
    "highlights": [
      "Exclusive twilight private access to the illuminated Registan Square madrasahs",
      "Private masterclass with 6th-generation ceramic masters in the artisan village of Gijduvan",
      "Atmospheric stays in restored historic merchant caravanserais with shaded mosaic courtyards",
      "Traditional celebratory Samarkand Osh (Plov) feast prepared over wood-fired kazans by master Oshpaz"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Tashkent Arrival & High-Speed Afrosiyob Express to Samarkand",
        "description": "VIP airport reception and boarding the sleek Afrosiyob high-speed train gliding across the Zarafshan valley to legendary Samarkand.",
        "activities": [
          "Afrosiyob VIP train journey",
          "Caravanserai boutique check-in",
          "Private lantern-lit Registan stroll"
        ]
      },
      {
        "day": 2,
        "title": "Turquoise Splendors of Registan & Shah-i Zinda Necropolis",
        "description": "Explore the monumental turquoise-tiled domes of Ulugbek, Sher-Dor, and the celestial avenue of mausoleums at Shah-i Zinda.",
        "activities": [
          "Registan architectural tour",
          "Shah-i Zinda private walk",
          "Ancient paper-making workshop at Konigil"
        ]
      },
      {
        "day": 3,
        "title": "Sacred Bukhara, Ark Citadel & Trading Domes",
        "description": "Journey to 2,500-year-old Bukhara. Walk beneath the legendary Kalyan Minaret and explore medieval silk and spice trading domes.",
        "activities": [
          "Kalyan Mosque & Minaret",
          "Ancient silk bazaar exploration",
          "Folkloric music dinner at Nadir Divan-begi Madrasah"
        ]
      }
    ],
    "weatherTemp": "24°C / 75°F",
    "weatherCondition": "Sunny & Pleasant Silk Road Breeze",
    "bestSeason": "March - June & September - November",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "dolomites-alpine",
    "name": "Dolomites & Lago di Braies Alpine Sanctuary",
    "country": "Italy",
    "region": "Europe",
    "category": "mountain",
    "pricePerPerson": 1750,
    "durationDays": 8,
    "rating": 4.97,
    "reviewCount": 164,
    "heroImage": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Limestone spires of Tre Cime, emerald alpine waters & luxury Ladin mountain refuges",
    "overview": "Traverse the dramatic crown of the Italian Alps. Row vintage handcrafted wooden boats on the glassy waters of Lago di Braies at dawn, hike beneath the colossal vertical pillars of Tre Cime di Lavaredo, and indulge in Michelin-starred Ladin gastronomy in Cortina d’Ampezzo.",
    "highlights": [
      "Dawn private access to Lago di Braies with private wooden rowing boat",
      "Helicopter flight over Tre Cime di Lavaredo and the Marmolada glacier",
      "Overnight stay at an exclusive high-altitude rifugio with private sauna overlooking the peaks",
      "Private sommelier wine tasting of Alto Adige alpine whites and pinot noirs"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Venice Arrival & Cortina d’Ampezzo Mountain Transfer",
        "description": "Chauffeured Mercedes transfer ascending through pine forests into the dramatic amphitheater of Cortina.",
        "activities": [
          "Alpine lodge check-in",
          "Welcome Prosecco aperitivo",
          "South Tyrolean 5-course dinner"
        ]
      },
      {
        "day": 2,
        "title": "Dawn on Lago di Braies & Fanes Valley Trek",
        "description": "Sunrise photography at the famed turquoise lake before public arrival, followed by an easy wildflower hike.",
        "activities": [
          "Private wooden boat excursion",
          "Fanes-Sennes nature park hike",
          "Strudel and espresso tasting at alpine hut"
        ]
      },
      {
        "day": 3,
        "title": "Tre Cime di Lavaredo Panoramic Ridge Circuit",
        "description": "Hike the legendary loop encircling the three titanic limestone monoliths with a certified UIAGM alpine guide.",
        "activities": [
          "Monolith ridge trek",
          "Picnic on high scree plateau",
          "Evening spa & cedar hot-tub soak"
        ]
      }
    ],
    "weatherTemp": "17°C / 63°F",
    "weatherCondition": "Crisp Alpine Sun & Clear Skies",
    "bestSeason": "June - September (Hiking) / Dec - April (Skiing)",
    "groupSize": "Max 6 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "galapagos-expedition",
    "name": "Galapagos Marine Sanctuary & Volcanic Isles",
    "country": "Ecuador",
    "region": "Americas",
    "category": "adventure",
    "pricePerPerson": 2850,
    "durationDays": 8,
    "rating": 4.99,
    "reviewCount": 138,
    "heroImage": "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Giant tortoises, marine iguanas & private expedition catamaran exploration",
    "overview": "Journey to Charles Darwin’s living laboratory. Cruise between volcanic isles aboard a private luxury eco-catamaran, snorkel with sea lions, penguins, and marine iguanas, and walk among wild giant tortoises roaming volcanic highlands.",
    "highlights": [
      "Bespoke expedition catamaran with resident certified Master Naturalist guide",
      "Snorkel with playful sea lion pups, marine iguanas, and green sea turtles at Gardner Bay",
      "Walk alongside ancient giant tortoises in their wild highland volcanic reserves",
      "Ascend the volcanic crater rim of Sierra Negra for panoramic views of lava fields"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Baltra Island Arrival & Board Catamaran",
        "description": "Transfer to your sleek luxury catamaran. First zodiac dinghy ride to coastal mangrove channels.",
        "activities": [
          "Catamaran boarding & welcome toast",
          "Zodiac mangrove safari",
          "Captain’s equatorial dinner"
        ]
      },
      {
        "day": 2,
        "title": "Española Island: Albatross Colony & Gardner Bay",
        "description": "Encounter the world’s only waved albatross nesting site and snorkel with sea lions off white sand beaches.",
        "activities": [
          "Albatross trail hike",
          "Snorkeling with sea lion pups",
          "Sunset deck lecture on evolutionary biology"
        ]
      },
      {
        "day": 3,
        "title": "Santa Cruz Highlands Giant Tortoises",
        "description": "Explore subterranean volcanic lava tubes and wander alongside 100-year-old wild giant tortoises.",
        "activities": [
          "Giant tortoise sanctuary walk",
          "Lava tube cavern walk",
          "Highland organic coffee tasting"
        ]
      }
    ],
    "weatherTemp": "26°C / 79°F",
    "weatherCondition": "Warm Oceanic & Breezy Sun",
    "bestSeason": "Year-Round (Dec - May Warm / June - Nov Active Marine)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "jordan-petra-rum",
    "name": "Petra Treasury & Wadi Rum Martian Odyssey",
    "country": "Jordan",
    "region": "Asia",
    "category": "cultural",
    "pricePerPerson": 1250,
    "durationDays": 7,
    "rating": 4.96,
    "reviewCount": 152,
    "heroImage": "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Rose-red rock-cut temples, Bedouin astronomy & luxury Martian geodesic domes",
    "overview": "Immerse yourself in biblical antiquity and otherworldly desert landscapes. Walk through the narrow winding Siq to emerge before the rose-tinted Treasury of Petra, float weightlessly in the Dead Sea, and sleep under millions of stars in a luxury glass-domed pod in Wadi Rum.",
    "highlights": [
      "Exclusive candlelit night walk through the Siq to Petra’s Treasury with traditional oud melodies",
      "Overnight stay in a private luxury Martian dome camp with panoramic stargazing roof",
      "Private 4x4 expedition through red sand valleys and granite arches of Wadi Rum with Bedouin guides",
      "Sunset float and mineral salt treatment in the therapeutic waters of the Dead Sea"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Amman Arrival to the Dead Sea Luxury Oasis",
        "description": "Private airport meet-and-assist to your resort perched 400 meters below sea level.",
        "activities": [
          "Dead Sea float",
          "Black mud wellness ritual",
          "Levantine feast on the seaside terrace"
        ]
      },
      {
        "day": 2,
        "title": "The Rose City of Petra: The Siq & The Treasury",
        "description": "Full day walking through the dramatic canyon carved by the ancient Nabataeans.",
        "activities": [
          "Guided walking tour of the Royal Tombs",
          "Hike up to the Monastery (Ad Deir)",
          "Petra by Night candle ceremony"
        ]
      },
      {
        "day": 3,
        "title": "Wadi Rum Desert & Martian Dome Stargazing",
        "description": "Drive south into the vast crimson wilderness of Lawrence of Arabia. Check into your luxury dome.",
        "activities": [
          "Open-top 4x4 dune drive",
          "Sunset camel trek across red sands",
          "Zarb traditional underground barbecue feast"
        ]
      }
    ],
    "weatherTemp": "25°C / 77°F",
    "weatherCondition": "Warm Desert Sun & Cool Clear Nights",
    "bestSeason": "March - May & September - November",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "bora-bora-lagoon",
    "name": "Bora Bora & French Polynesia Lagoon Haven",
    "country": "French Polynesia",
    "region": "Oceania",
    "category": "luxury",
    "pricePerPerson": 3000,
    "durationDays": 7,
    "rating": 4.99,
    "reviewCount": 195,
    "heroImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Mount Otemanu volcanic panorama, private overwater villas & outrigger coral cruises",
    "overview": "Surrender to the crown jewel of the South Pacific. Gaze upon the iconic jagged peak of Mount Otemanu from your private overwater bungalow, sail across translucent neon-cyan lagoons in a traditional wooden pirogue, and swim with gentle stingrays in coral gardens.",
    "highlights": [
      "Overwater bungalow with glass floor viewing panels and direct access into the turquoise lagoon",
      "Private outrigger canoe excursion to motu sandbanks with Polynesian coconut feast",
      "Snorkel with graceful eagle rays, blacktip reef sharks, and thousands of butterfly fish",
      "Polynesian Deep Ocean spa treatment using mineral-rich seawater drawn from 900 meters depth"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Tahiti to Bora Bora Seaplane & Overwater Check-in",
        "description": "Breathtaking aerial flight over barrier coral reefs. Boat transfer to your private motu resort.",
        "activities": [
          "Flower lei greeting",
          "Overwater villa check-in",
          "Sunset champagne with Mount Otemanu view"
        ]
      },
      {
        "day": 2,
        "title": "Lagoon Odyssey: Rays & Coral Gardens",
        "description": "Glide across fifty shades of blue on a private chartered boat with local Tahitian musician guides.",
        "activities": [
          "Ray and shark encounter",
          "Coral garden drift snorkeling",
          "Private motu beach barbecue"
        ]
      },
      {
        "day": 3,
        "title": "Polynesian Wellness & Starlight Overwater Dining",
        "description": "Unwind with monoi oil massage treatments before an intimate candlelit dinner set over the water.",
        "activities": [
          "Deep Ocean Spa ritual",
          "Sunset paddleboarding",
          "Private torchlit 4-course beachfront dinner"
        ]
      }
    ],
    "weatherTemp": "28°C / 82°F",
    "weatherCondition": "Warm Tropical Sun & Gentle Trade Winds",
    "bestSeason": "May - October (Dry season)",
    "groupSize": "Max 4 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "namibia-dunes",
    "name": "Namibia: Sossusvlei Dunes & Skeleton Coast Safari",
    "country": "Namibia",
    "region": "Africa",
    "category": "adventure",
    "pricePerPerson": 2150,
    "durationDays": 9,
    "rating": 4.98,
    "reviewCount": 126,
    "heroImage": "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Gigantic 300m rust dunes of Deadvlei, desert-adapted lions & Skeleton Coast scenic fly-ins",
    "overview": "Immerse in southwestern Africa’s surreal wilderness. Climb the towering orange-red crest of Big Daddy dune overlooking the haunting 900-year-old petrified camelthorn trees of Deadvlei, fly along the fog-shrouded Skeleton Coast, and track rare desert elephants.",
    "highlights": [
      "Dawn entry to Sossusvlei to climb Big Daddy dune and explore the clay pan of Deadvlei",
      "Scenic low-altitude flight over shipwrecks and seal colonies along the Skeleton Coast",
      "Search for desert-adapted lions and desert elephants in the rugged valleys of Damaraland",
      "Astronomical stargazing at an International Dark Sky Reserve with high-powered telescopes"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Windhoek Arrival & Fly to Namib Desert Lodge",
        "description": "Scenic bush flight across the central highlands to your eco-luxury desert lodge nestled by granite outcrops.",
        "activities": [
          "Light aircraft scenic flight",
          "Desert lodge check-in",
          "Sundowner drinks overlooking endless plains"
        ]
      },
      {
        "day": 2,
        "title": "Deadvlei Sunrise & Big Daddy Dune Ascent",
        "description": "Enter the national park at gates opening to capture the striking contrast of black trees, white clay, and red sand.",
        "activities": [
          "Sunrise photography at Deadvlei",
          "Dune crest climb",
          "Sesriem Canyon exploration"
        ]
      },
      {
        "day": 3,
        "title": "Skeleton Coast Fly-in & Cape Cross Seals",
        "description": "Fly over the Roaring Dunes and desolate shipwrecks before landing near a massive Cape fur seal colony.",
        "activities": [
          "Skeleton Coast scenic flight",
          "Seal colony visit",
          "Fresh Atlantic oysters and champagne in Swakopmund"
        ]
      }
    ],
    "weatherTemp": "24°C / 75°F",
    "weatherCondition": "Warm Sunny Days & Cool Clear Nights",
    "bestSeason": "May - October (Dry Winter)",
    "groupSize": "Max 6 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "spain-andalusia",
    "name": "Andalusia: Alhambra, Seville & Costa del Sol",
    "country": "Spain",
    "region": "Europe",
    "category": "cultural",
    "pricePerPerson": 1650,
    "durationDays": 8,
    "rating": 4.96,
    "reviewCount": 164,
    "heroImage": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1509840841025-9088ba78a826?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1562883676-8c7feb83f09b?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Private nocturnal Alhambra access, private flamenco tablao & Mediterranean white villages",
    "overview": "Experience the passionate soul of Southern Spain. Stroll through the Moorish palaces of the Alhambra under starlight, savor private tapas pairings in historic Seville quarters, and unwind on cliffside balconies overlooking the Mediterranean Costa del Sol.",
    "highlights": [
      "Nocturnal private access to the Nasrid Palaces of the Alhambra in Granada",
      "Intimate flamenco performance in an authentic 18th-century palacio courtyard in Seville",
      "Scenic route through the pueblos blancos of Ronda and grazing Iberian olive groves",
      "Private catamaran cruise along the cliffs and coves of the Costa del Sol"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Seville Arrival & Private Tapas Walk",
        "description": "Arrive in sunny Seville. Private check-in to your restored palace hotel in Santa Cruz.",
        "activities": [
          "Welcome sherry tasting",
          "Historic Santa Cruz walking tour",
          "Private tapas hopping feast"
        ]
      },
      {
        "day": 2,
        "title": "Alcázar Palaces & Authentic Flamenco",
        "description": "Before-hours access to the Royal Alcázar and gardens, followed by flamenco.",
        "activities": [
          "Private Alcázar morning tour",
          "Orange tree courtyard luncheon",
          "Masterclass flamenco salon"
        ]
      },
      {
        "day": 3,
        "title": "Granada & Nocturnal Alhambra Odyssey",
        "description": "Drive past olive valleys to Granada. Evening private entry to the illuminated Moorish halls.",
        "activities": [
          "Scenic Andalusian drive",
          "Mirador de San Nicolás sunset",
          "Nocturnal Alhambra private tour"
        ]
      }
    ],
    "weatherTemp": "26°C / 79°F",
    "weatherCondition": "Warm Mediterranean Sunshine",
    "bestSeason": "April - June & Sept - Nov",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "brazil-iguazu-rio",
    "name": "Brazil: Rio de Janeiro & Iguazú Falls Wonders",
    "country": "Brazil",
    "region": "Americas",
    "category": "adventure",
    "pricePerPerson": 1750,
    "durationDays": 9,
    "rating": 4.97,
    "reviewCount": 138,
    "heroImage": "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Sugarloaf sunset helicopters, Devil’s Throat thunderous cascades & Ipanema beachfront luxury",
    "overview": "Immerse in the rhythm and majesty of South America’s largest nation. Soar by private helicopter above Christ the Redeemer and Sugarloaf Mountain, then witness the roar of 275 thunderous waterfalls amidst tropical bird sanctuaries in Iguazú National Park.",
    "highlights": [
      "Private scenic helicopter flight over Rio de Janeiro bays, beaches, and Christ the Redeemer",
      "Exclusive sunrise walkways at Iguazú Falls before the national park opens",
      "Speedboat safari directly beneath the roaring spray of the Three Musketeers cataracts",
      "Bossa Nova sunset cocktail salon on an Ipanema oceanfront rooftop"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Rio de Janeiro Arrival & Beachfront Welcome",
        "description": "Private transfer to your legendary Copacabana palace hotel facing the Atlantic.",
        "activities": [
          "Beachfront suite check-in",
          "Sunset caipirinhas on the terrace",
          "Seafood tasting menu"
        ]
      },
      {
        "day": 2,
        "title": "Helicopter Flight & Corcovado Morning",
        "description": "Early morning access to Corcovado peak and panoramic helicopter flight over the bay.",
        "activities": [
          "Private helicopter flight",
          "Christ the Redeemer tour",
          "Santa Teresa bohemian atelier walk"
        ]
      },
      {
        "day": 3,
        "title": "Iguazú National Park & Devil’s Throat",
        "description": "Fly to Iguazú. Walk the Brazilian catwalks facing the colossal horseshoe curtain of water.",
        "activities": [
          "Flight to Iguazú",
          "Devil’s Throat catwalk walk",
          "Tropical bird park private tour"
        ]
      }
    ],
    "weatherTemp": "27°C / 81°F",
    "weatherCondition": "Subtropical Sunshine & Refreshing Mists",
    "bestSeason": "March - November",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "thailand-chiangmai-islands",
    "name": "Thailand: Chiang Mai Sanctuaries & Andaman Islands",
    "country": "Thailand",
    "region": "Asia",
    "category": "beach",
    "pricePerPerson": 1250,
    "durationDays": 10,
    "rating": 4.98,
    "reviewCount": 182,
    "heroImage": "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Golden mountain temples, ethical elephant care & private traditional longtail boat cruises",
    "overview": "Discover the warmth, serenity, and striking limestone islands of the Kingdom of Thailand. Walk alongside rescued Asian elephants in misty northern hills, participate in morning alms with saffron-robed monks, and sail on emerald Andaman waters among dramatic karst sea towers.",
    "highlights": [
      "Ethical elephant sanctuary day feeding and bathing elephants in the northern valley",
      "Dawn monks blessing ceremony at Wat Phra That Doi Suthep overlooking Chiang Mai",
      "Private wooden longtail charter through hidden limestone lagoons in Krabi & Phi Phi",
      "Five-course Thai royal culinary masterclass with organic farm ingredients"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Chiang Mai Arrival & Lanna Welcome",
        "description": "Check in to your riverside teakwood retreat nestled among tropical frangipani trees.",
        "activities": [
          "Lanna flower garland welcome",
          "Ping River twilight boat cruise",
          "Night bazaar culinary exploration"
        ]
      },
      {
        "day": 2,
        "title": "Doi Suthep Sunrise & Ethical Elephants",
        "description": "Climb the sacred Naga stairs at sunrise, then head to an ethical sanctuary.",
        "activities": [
          "Dawn temple blessing",
          "Ethical elephant walk and river bath",
          "Herbal steam compress spa"
        ]
      },
      {
        "day": 3,
        "title": "Andaman Sea Karst Islands & Emerald Lagoons",
        "description": "Fly south to the Andaman coast. Private longtail boat navigation into sea caves.",
        "activities": [
          "Krabi limestone lagoon voyage",
          "Snorkeling over sea anemones",
          "Sunset barbecue on a secluded sandbar"
        ]
      }
    ],
    "weatherTemp": "30°C / 86°F",
    "weatherCondition": "Warm Tropical Sun & Sea Breezes",
    "bestSeason": "November - April (Cool Dry season)",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "austria-salzkammergut",
    "name": "Austria: Vienna Imperial Palaces & Hallstatt Lakes",
    "country": "Austria",
    "region": "Europe",
    "category": "mountain",
    "pricePerPerson": 1650,
    "durationDays": 8,
    "rating": 4.97,
    "reviewCount": 145,
    "heroImage": "https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1609856878074-ce31ec407523?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Habsburg palace gardens, private classical concert halls & postcard lakeside alpine chalets",
    "overview": "Journey through centuries of musical refinement and storybook alpine landscapes. Wander through the grand imperial state rooms of Schönbrunn Palace, cruise crystalline Salzkammergut alpine lakes surrounded by snowcapped limestone peaks, and stay in charming Hallstatt.",
    "highlights": [
      "Private after-hours tour of Vienna’s Schönbrunn Palace and imperial gardens",
      "Private string quartet performance in a historic Viennese baroque palace salon",
      "Wooden wooden plätte boat cruise across Lake Hallstatt beneath soaring alpine peaks",
      "Mozart heritage tour in Salzburg followed by an Austrian culinary wine pairing"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Vienna Arrival & Imperial Coffeehouse Welcome",
        "description": "Check in to your ring-road luxury grand hotel. Traditional Sachertorte welcome.",
        "activities": [
          "Grand hotel check-in",
          "Private horse-drawn carriage tour",
          "Imperial welcome dinner"
        ]
      },
      {
        "day": 2,
        "title": "Schönbrunn & Private Baroque Concert",
        "description": "Exclusive morning state apartment tour, followed by an evening Mozart & Strauss recital.",
        "activities": [
          "Schönbrunn Palace grand tour",
          "Belvedere Klimt exhibition",
          "Private salon classical concert"
        ]
      },
      {
        "day": 3,
        "title": "Salzkammergut Lake District & Hallstatt",
        "description": "Scenic drive into the Austrian Alps. Check in to your lakeside alpine chalet.",
        "activities": [
          "Scenic alpine train journey",
          "Lake Hallstatt wooden boat cruise",
          "Alpine trout tasting menu"
        ]
      }
    ],
    "weatherTemp": "21°C / 70°F",
    "weatherCondition": "Crisp Mountain Air & Sunny Valleys",
    "bestSeason": "May - October (Summer/Fall)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "usa-nyc-metropolis",
    "name": "USA: New York City Skyline, Manhattan Lights & Iconic Metropolis",
    "country": "USA",
    "region": "Americas",
    "category": "luxury",
    "pricePerPerson": 2100,
    "durationDays": 7,
    "rating": 4.98,
    "reviewCount": 220,
    "heroImage": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Manhattan twilight helicopter flights, private Broadway backstages & Central Park penthouses",
    "overview": "Experience the electric pulse and timeless glamour of the world’s most iconic metropolis. Take in panoramic twilight vistas of the illuminated Manhattan skyline from the Empire State Building and Summit One Vanderbilt, soar by private chartered helicopter over the Statue of Liberty and Brooklyn Bridge, and unwind in luxury penthouses overlooking Central Park.",
    "highlights": [
      "Private sunset doors-off helicopter tour circling the Statue of Liberty and illuminated Manhattan skyline",
      "Exclusive VIP private access to Summit One Vanderbilt and Edge skydecks after public hours",
      "Curated backstage Broadway theater experience with private champagne meet-and-greet",
      "Private luxury motor yacht charter gliding beneath the Brooklyn Bridge along the East River"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Manhattan Arrival & Central Park Penthouse",
        "description": "Chauffeured town car transfer to your luxury suite overlooking Central Park.",
        "activities": [
          "VIP airport meet-and-assist",
          "Central Park private sunset horse carriage",
          "Michelin-starred welcome dinner"
        ]
      },
      {
        "day": 2,
        "title": "Architectural Icons & Hudson River Yacht Cruise",
        "description": "Sunrise atop Summit One Vanderbilt followed by an afternoon private river charter.",
        "activities": [
          "Private observation deck access",
          "Private yacht cruise under Brooklyn Bridge",
          "VIP Broadway evening performance"
        ]
      },
      {
        "day": 3,
        "title": "Sunset Helicopter Flight & High Line Stroll",
        "description": "Aerial twilight flight across Manhattan skyscrapers followed by dining in Meatpacking.",
        "activities": [
          "Private sunset helicopter flight",
          "High Line art and architecture walk",
          "Chef-curated rooftop tasting dinner"
        ]
      }
    ],
    "weatherTemp": "22°C / 72°F",
    "weatherCondition": "Golden City Sunshine & Crisp Evening Glow",
    "bestSeason": "May - June & September - November (Autumn/Spring)",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "dubai-emirates-luxury",
    "name": "Dubai: Futuristic Skyline, Palm Jumeirah & Arabian Desert",
    "country": "Dubai (UAE)",
    "region": "Asia",
    "category": "luxury",
    "pricePerPerson": 2500,
    "durationDays": 7,
    "rating": 4.99,
    "reviewCount": 215,
    "heroImage": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Burj Khalifa top-floor private salons, Arabian falconry & luxury desert dune villa retreats",
    "overview": "Step into the epicenter of architectural ambition and Arabian luxury. Enjoy private VIP access to the highest observation decks of Burj Khalifa, cruise along Palm Jumeirah on a chartered superyacht, and retreat into the golden undulating dunes of the Dubai Desert Conservation Reserve.",
    "highlights": [
      "Private after-hours lounge access at the pinnacle of the Burj Khalifa",
      "Private sunset yacht charter around the Atlantis The Royal and Palm Jumeirah islands",
      "Vintage Land Rover dune safari with royal falconry exhibition and candlelit desert oasis dinner",
      "Overnight in a private pool suite at the Al Maha Desert Resort surrounded by Arabian oryx"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Dubai International Arrival & Marina Luxury",
        "description": "Chauffeured Rolls-Royce airport transfer to your suites facing the illuminated Arabian Gulf.",
        "activities": [
          "VIP airport meet-and-assist",
          "Marina sunset champagne cruise",
          "Fine Levantine tasting dinner"
        ]
      },
      {
        "day": 2,
        "title": "Burj Khalifa Pinnacle & Old Dubai Heritage",
        "description": "Sunrise at the top of the world, followed by private abra boat crossing across Dubai Creek.",
        "activities": [
          "Private Burj Khalifa viewing lounge",
          "Gold and Spice Souk curation",
          "Afternoon tea at Burj Al Arab"
        ]
      },
      {
        "day": 3,
        "title": "Al Maha Desert Sanctuary & Arabian Starlight",
        "description": "Travel into the desert conservation reserve for falconry, camel safaris, and stargazing.",
        "activities": [
          "Falconry demonstration",
          "Sunset dune safari",
          "Candlelit desert oasis feast"
        ]
      }
    ],
    "weatherTemp": "29°C / 84°F",
    "weatherCondition": "Warm Sunny Skies & Gentle Gulf Breezes",
    "bestSeason": "October - April (Pleasant Winter/Spring)",
    "groupSize": "Max 6 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "liechtenstein-alpine-principality",
    "name": "Liechtenstein: Alpine Castles & Rhine Valley Panorama",
    "country": "Liechtenstein",
    "region": "Europe",
    "category": "mountain",
    "pricePerPerson": 1850,
    "durationDays": 6,
    "rating": 4.95,
    "reviewCount": 118,
    "heroImage": "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Princely wine cellar tastings, Vaduz castle trails & Malbun alpine ridge hiking",
    "overview": "Discover one of Europe’s most enchanting and untouched microstates. Nestled between Switzerland and Austria, the Principality of Liechtenstein offers fairy-tale alpine villages, historic Vaduz Castle perched upon steep wooded cliffs, and world-class wine tastings at the Prince of Liechtenstein’s private vineyards.",
    "highlights": [
      "Private sommelier tour and vintage tasting at the Princely Wine Cellars of Vaduz",
      "Panoramic alpine trail walk from Gaflei overlooking the entire Rhine Valley and Swiss Alps",
      "Scenic chairlift ride into the tranquil alpine basin of Malbun with wildflower meadows",
      "Visit to the Treasure Chamber of the Principality with historical crown jewels and royal art"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival in Vaduz & Princely Welcome",
        "description": "Scenic transfer along the Rhine to your boutique alpine chalet in the capital of Vaduz.",
        "activities": [
          "Welcome alpine reception",
          "Vaduz Castle panoramic stroll",
          "Fondue and local Pinot Noir dinner"
        ]
      },
      {
        "day": 2,
        "title": "Fürstensteig Alpine Trail & Malbun Sanctuary",
        "description": "Hike along dramatic rock-cut paths high above the clouds with 360-degree mountain views.",
        "activities": [
          "Fürstensteig guided hike",
          "Malbun alpine cheese tasting",
          "Evening wellness sauna overlooking peaks"
        ]
      },
      {
        "day": 3,
        "title": "Princely Vineyards & Rhine Valley Cycle",
        "description": "Private bicycle tour along the Rhine banks followed by exclusive wine cellar access.",
        "activities": [
          "E-bike Rhine valley ride",
          "Private royal cellar tasting",
          "Gourmet 4-course alpine tasting dinner"
        ]
      }
    ],
    "weatherTemp": "19°C / 66°F",
    "weatherCondition": "Crisp Mountain Air & Sunny Green Valleys",
    "bestSeason": "May - October (Hiking) / Dec - March (Winter Snow)",
    "groupSize": "Max 6 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "germany-bavaria-fairytale",
    "name": "Germany: Bavarian Alps, Neuschwanstein & Romantic Road",
    "country": "Germany",
    "region": "Europe",
    "category": "cultural",
    "pricePerPerson": 1700,
    "durationDays": 8,
    "rating": 4.97,
    "reviewCount": 176,
    "heroImage": "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Neuschwanstein before-hours castle tours, Lake Königssee electric boat cruises & Alpine chalets",
    "overview": "Step directly into the land of romantic legends and pristine Bavarian peaks. Wander through King Ludwig II’s storybook Neuschwanstein Castle before public opening hours, glide across the emerald waters of Lake Königssee surrounded by sheer limestone cliffs, and savor artisan Bavarian gastronomy in historic timber-framed taverns.",
    "highlights": [
      "Exclusive before-hours private tour of Neuschwanstein Castle and Mary’s Bridge (Marienbrücke)",
      "Silent electric wooden boat cruise across emerald Lake Königssee to St. Bartholomew’s pilgrimage shrine",
      "Private cable car ascent to the summit of the Zugspitze, Germany’s highest alpine mountain peak",
      "Bavarian master brewing session and pretzel crafting workshop in historic Munich quarters"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Munich Arrival & Bavarian Welcome",
        "description": "Private transfer to your historic grand hotel in central Munich. Evening beer garden welcome.",
        "activities": [
          "Grand hotel check-in",
          "Private Marienplatz walking tour",
          "Bavarian welcome feast with local craft brews"
        ]
      },
      {
        "day": 2,
        "title": "Füssen & Neuschwanstein Fairy Tale Castle",
        "description": "Drive along the Romantic Road into the foothills of the Alps to visit Neuschwanstein.",
        "activities": [
          "Before-hours castle access",
          "Alpsee lake stroll",
          "Alpine dinner in a 300-year-old Gasthof"
        ]
      },
      {
        "day": 3,
        "title": "Berchtesgaden & Lake Königssee Cruise",
        "description": "Journey into southeastern Bavaria. Sail past the Echo Wall across glassy emerald waters.",
        "activities": [
          "Lake Königssee electric boat cruise",
          "St. Bartholomew church visit",
          "Private Zugspitze panoramic viewing"
        ]
      }
    ],
    "weatherTemp": "20°C / 68°F",
    "weatherCondition": "Mild Sunny Valleys & Fresh Alpine Breezes",
    "bestSeason": "May - October (Summer/Autumn) or Dec (Christmas Markets)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "portugal-lisbon-douro",
    "name": "Portugal: Lisbon Hills, Sintra Palaces & Douro Valley Wine Terraces",
    "country": "Portugal",
    "region": "Europe",
    "category": "cultural",
    "pricePerPerson": 1500,
    "durationDays": 8,
    "rating": 4.96,
    "reviewCount": 184,
    "heroImage": "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509840841025-9088ba78a826?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513326738677-b964603b136d?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Vintage tram charters, Sintra Pena Palace before-hours & private Douro vintage wine estate cruises",
    "overview": "Immerse yourself in Portugal’s sun-drenched Atlantic charm and timeless heritage. Clamber up historic cobblestone hills aboard a private vintage tram in Lisbon’s historic Alfama quarter, explore the whimsical pastel towers of Pena Palace in Sintra, and cruise the golden terraced vineyards of the Douro Valley on a private vintage rabelo boat.",
    "highlights": [
      "Private sunset cruise on the Tagus River aboard a restored classic Portuguese wooden yacht",
      "Before-hours private exploration of the fairytale Pena Palace and Quinta da Regaleira in Sintra",
      "Exclusive vintage port wine tasting in the ancient vaulted cellars of Vila Nova de Gaia",
      "Private helicopter flight over the dramatic terraced vineyards of the UNESCO Douro Valley"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Lisbon Arrival & Alfama Fado Evening",
        "description": "Check in to your boutique palace hotel in Chiado. Sunset drinks overlooking the Tagus and authentic Fado.",
        "activities": [
          "Chauffeured airport transfer",
          "Historic tram reception",
          "Intimate candlelit Fado and Michelin dinner"
        ]
      },
      {
        "day": 2,
        "title": "Sintra Fairytale Palaces & Cascais Coast",
        "description": "Private morning tour of Pena Palace before gates open, followed by a seaside drive to Cascais.",
        "activities": [
          "Pena Palace private entry",
          "Cabo da Roca Atlantic lookout",
          "Seafood tasting in Cascais"
        ]
      },
      {
        "day": 3,
        "title": "Porto & Douro Valley Wine Quintas",
        "description": "First-class scenic train north to Porto and transfer to a luxury vineyard estate overlooking the river.",
        "activities": [
          "Vintage rabelo boat cruise",
          "Private quinta sommelier tasting",
          "Sunset terrace farm-to-table dinner"
        ]
      }
    ],
    "weatherTemp": "23°C / 73°F",
    "weatherCondition": "Warm Mediterranean Breezes & Golden Sunlight",
    "bestSeason": "April - October (Pleasant Warmth & Harvest in Sept)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "china-great-wall-heritage",
    "name": "China: Imperial Forbidden City, Great Wall Sunrise & Guilin Karst Peaks",
    "country": "China",
    "region": "Asia",
    "category": "cultural",
    "pricePerPerson": 2150,
    "durationDays": 10,
    "rating": 4.98,
    "reviewCount": 232,
    "heroImage": "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Private sunrise access to the Wild Great Wall, Forbidden City VIP halls & Li River bamboo rafting",
    "overview": "Traverse millennia of imperial history and otherworldly natural landscapes. Watch dawn mist evaporate over the rugged watchtowers of the unrestored Mutianyu Great Wall during a secluded sunrise champagne breakfast, walk through closed imperial chambers of the Forbidden City with a leading historian, and drift past jade-green karst mountains along the serene Li River.",
    "highlights": [
      "Exclusive sunrise access to a private section of the Great Wall with a catered gourmet champagne breakfast",
      "VIP historian-guided tour of the Forbidden City’s Qianlong Garden and private imperial quarters",
      "Private chartered traditional bamboo raft glide down the emerald Li River between misty karst peaks in Yangshuo",
      "After-hours private viewing of the Terracotta Army in Xi’an with master conservator commentary"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Beijing Imperial Welcome & Courtyard Retreat",
        "description": "Chauffeured arrival to an ultra-luxury courtyard hotel nestled in the historic Hutongs of Beijing.",
        "activities": [
          "VIP airport fast-track",
          "Traditional tea master ceremony",
          "Imperial Peking duck feast"
        ]
      },
      {
        "day": 2,
        "title": "Forbidden City VIP & Great Wall Sunrise Flight",
        "description": "Walk through the grand ceremonial courtyards followed by helicopter transfer to the Great Wall.",
        "activities": [
          "Forbidden City private entry",
          "Helicopter transfer to wall",
          "Sunset watchtower champagne toast"
        ]
      },
      {
        "day": 3,
        "title": "Guilin Karst Mountains & Yangshuo Sanctuary",
        "description": "Fly south to the fairytale limestone karst wonderland of Guangxi. Peaceful bamboo raft cruise.",
        "activities": [
          "Scenic flight to Guilin",
          "Li River bamboo drift",
          "Fireside cormorant fishing demonstration"
        ]
      }
    ],
    "weatherTemp": "24°C / 75°F",
    "weatherCondition": "Mild Sunny Days & Misty Morning Mountain Air",
    "bestSeason": "March - May (Spring Blossoms) & September - November (Golden Autumn)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "luxembourg-grund-fairytale",
    "name": "Luxembourg: Grand Duchy Citadel, Alzette Gorge & Vianden Castle",
    "country": "Luxembourg",
    "region": "Europe",
    "category": "cultural",
    "pricePerPerson": 1600,
    "durationDays": 6,
    "rating": 4.96,
    "reviewCount": 162,
    "heroImage": "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589307004396-03fcf9fa7ca4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Bock Casemates fortress private tours, Alzette River candlelit dining & Vianden Castle helicopters",
    "overview": "Perched atop soaring sandstone battlements and romantic wooded river ravines, Luxembourg is Europe’s most enchanting hidden Grand Duchy. Traverse the ancient subterranean labyrinth of the UNESCO Bock Casemates, descend into the fairy-tale lower Grund district for riverside culinary wonders, and take a scenic helicopter flight to the gothic spires of Vianden Castle in the Ardennes.",
    "highlights": [
      "Private guided torchlight tour through the subterranean chambers of the Bock Casemates",
      "Helicopter flight over the forested Ardennes peaks and romantic Vianden Castle towers",
      "Private champagne tasting in the sunlit limestone caves of the Moselle wine valley",
      "Exclusive reception at a historic Grand Ducal palace salon in Luxembourg City"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Luxembourg City Arrival & Grund Promenade",
        "description": "Chauffeured transfer to your luxury boutique hotel in Haute Ville, walking tour of the Corniche and riverfront dining.",
        "activities": [
          "Chauffeured airport transfer",
          "Corniche panoramic stroll",
          "Riverside Michelin tasting dinner in the Grund"
        ]
      },
      {
        "day": 2,
        "title": "Bock Casemates & Moselle Wine Valley",
        "description": "Private morning tour of the ancient ramparts, followed by a private vineyard cruise along the Moselle river.",
        "activities": [
          "Bock Casemates private access",
          "Moselle luxury river cruise",
          "Sommelier-led Riesling wine tasting"
        ]
      },
      {
        "day": 3,
        "title": "Vianden Castle & Ardennes Castles",
        "description": "Scenic helicopter flight to northern Luxembourg, exploring Vianden Castle’s restored banqueting halls and battlements.",
        "activities": [
          "Scenic helicopter flight",
          "Vianden Castle private tour",
          "Ardennes gourmet forest luncheon"
        ]
      }
    ],
    "weatherTemp": "19°C / 66°F",
    "weatherCondition": "Crisp Valley Breezes & Mild Castle Sunshine",
    "bestSeason": "May - October (Lush greenery and harvest)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": true
  },
  {
    "id": "turkey-cappadocia-istanbul",
    "name": "Turkey: Cappadocia Balloon Odyssey, Istanbul Bosphorus & Turquoise Coast",
    "country": "Turkey",
    "region": "Europe",
    "category": "adventure",
    "pricePerPerson": 1750,
    "durationDays": 9,
    "rating": 4.99,
    "reviewCount": 288,
    "heroImage": "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Private sunrise hot air balloon flight over fairy chimneys, Bosphorus mega-yacht charter & cave suites",
    "overview": "Cross the threshold where East meets West in captivating Turkey. Float gently at dawn in a private hot air balloon above Cappadocia’s surreal sculpted fairy chimneys and rose-colored valleys, charter a private yacht cruising between two continents along the shimmering Istanbul Bosphorus, and unwind in an ultra-luxurious carved cave retreat under Anatolian starlight.",
    "highlights": [
      "Exclusive private basket sunrise hot air balloon ascent above the lunar fairy chimneys of Cappadocia",
      "Sunset private motor yacht charter along the Istanbul Bosphorus with palace skyline panoramas",
      "After-hours private historian tour of the Hagia Sophia and Topkapi Palace Treasury",
      "Starlight Anatolian feast inside a secluded subterranean canyon illuminated by hundreds of candles"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Istanbul Imperial Majesty & Bosphorus Yacht",
        "description": "Private transfer to your palace hotel along the Bosphorus, followed by a twilight cruise between Europe and Asia.",
        "activities": [
          "VIP airport meet-and-assist",
          "Private Bosphorus sunset yacht cruise",
          "Palace waterfront welcome dinner"
        ]
      },
      {
        "day": 2,
        "title": "Hagia Sophia, Blue Mosque & Grand Bazaar",
        "description": "Private historian tour of the Byzantine domes, private spice market tasting, and rooftop dinner overlooking the Golden Horn.",
        "activities": [
          "Hagia Sophia private entry",
          "Grand Bazaar secret artisan ateliers",
          "Rooftop Michelin dining"
        ]
      },
      {
        "day": 3,
        "title": "Cappadocia Flight & Cave Palace Retreat",
        "description": "Scenic flight to Cappadocia, check-in to your luxury sculpted stone cave suite, and sunset horseback ride through Love Valley.",
        "activities": [
          "Scenic flight to Cappadocia",
          "Luxury cave suite check-in",
          "Sunset valley equestrian ride"
        ]
      },
      {
        "day": 4,
        "title": "Dawn Balloon Ascension & Underground Cities",
        "description": "Sunrise balloon flight soaring over volcanic tuff formations, champagne landing, and exploration of Kaymakli fortress.",
        "activities": [
          "Private hot air balloon ascent",
          "Champagne landing celebration",
          "Kaymakli underground city exploration"
        ]
      }
    ],
    "weatherTemp": "25°C / 77°F",
    "weatherCondition": "Clear Warm Skies & Golden Sunbeams",
    "bestSeason": "April - June & September - November (Perfect Balloon Weather)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Moderate",
    "featured": true
  },
  {
    "id": "holland-amsterdam-canals-tulips",
    "name": "Netherlands: Amsterdam Canals, Keukenhof Tulips & Golden Age Mansions",
    "country": "Netherlands",
    "region": "Europe",
    "category": "cultural",
    "pricePerPerson": 1650,
    "durationDays": 7,
    "rating": 4.97,
    "reviewCount": 214,
    "heroImage": "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1400&q=80",
    "gallery": [
      "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584003564911-a7a321c84e1c?auto=format&fit=crop&w=800&q=80"
    ],
    "tagline": "Private salon boat twilight canal cruises, Keukenhof tulip private flights & Rijksmuseum before-hours",
    "overview": "Discover the timeless romance, innovative design, and floral brilliance of the Netherlands. Glide along the UNESCO Herengracht canals on a private classic wooden salon boat bathed in amber twilight lanterns, stroll through the vibrant kaleidoscope of Keukenhof’s private tulip pavilions, and behold Vermeer and Rembrandt masterpieces inside the Rijksmuseum with exclusive before-hours access.",
    "highlights": [
      "Private evening cruise through Amsterdam’s illuminated canal ring on a vintage 1920s wooden salon boat",
      "Exclusive before-hours access to the Rijksmuseum to view Rembrandt’s Night Watch in complete silence",
      "Private helicopter flight over the blooming geometric rainbow tulip fields of South Holland",
      "Bespoke culinary tasting menu at a 17th-century canal palace paired with vintage Dutch gin and cheeses"
    ],
    "itinerary": [
      {
        "day": 1,
        "title": "Amsterdam Arrival & Twilight Canal Salon Boat",
        "description": "Check in to your luxury canal house hotel on the Keizersgracht. Private champagne cruise through the Nine Streets ring.",
        "activities": [
          "VIP airport transfer",
          "Historic canal hotel check-in",
          "Private wooden salon boat twilight cruise"
        ]
      },
      {
        "day": 2,
        "title": "Rijksmuseum & Van Gogh VIP Access",
        "description": "Before-hours masterclass with an art historian at the Rijksmuseum, followed by cycling through the leafy Jordaan district.",
        "activities": [
          "Rijksmuseum private before-hours access",
          "Private guided cycling excursion",
          "Michelin-starred canal dinner"
        ]
      },
      {
        "day": 3,
        "title": "Keukenhof Tulips & Historic Windmills",
        "description": "Private morning entry to Keukenhof gardens and the Zaanse Schans historic windmills, followed by lunch at an organic farm.",
        "activities": [
          "Keukenhof VIP garden pavilion tour",
          "Historic windmill private exploration",
          "Dutch artisan cheese and wine tasting"
        ]
      }
    ],
    "weatherTemp": "20°C / 68°F",
    "weatherCondition": "Mild Breezes, Romantic Canal Mist & Crisp Sun",
    "bestSeason": "April - May (Tulip Bloom Season) & June - September (Warm Canals)",
    "groupSize": "Max 8 travelers",
    "difficulty": "Relaxed",
    "featured": true
  }
];

export const REVIEWS: TravelerReview[] = [
  {
    id: 'rev-1',
    author: 'Elena Rostova',
    location: 'Geneva, Switzerland',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'August 2025',
    tripTitle: 'Kyoto & The Ancient Nakasendo (Japan)',
    comment:
      'The attention to detail was sublime. Walking into Daitoku-ji temple entirely alone at sunrise with our private guide gave me chills. The ryokans chosen were architectural masterpieces.',
  },
  {
    id: 'rev-2',
    author: 'Marcus Vance',
    location: 'San Francisco, USA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'October 2025',
    tripTitle: 'Serengeti Migration & Ngorongoro (Tanzania)',
    comment:
      'Watching the sunrise over the Serengeti from the balloon basket was easily the most breathtaking moment of my life. The camp staff and Maasai guides felt like family by the end.',
  },
  {
    id: 'rev-3',
    author: 'Chloe Beaumont',
    location: 'Lyon, France',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'January 2026',
    tripTitle: 'Icelandic Glaciers & Aurora Borealis (Iceland)',
    comment:
      'We witnessed the Northern Lights four nights in a row! The private super jeep gave us access to spots completely free of tour buses. Worth every single cent.',
  },
  {
    id: 'rev-4',
    author: 'Kasper Lindqvist',
    location: 'Stockholm, Sweden',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'November 2025',
    tripTitle: 'Lofoten Islands & Geiranger Fjord (Norway)',
    comment:
      'Paddling through Reinefjorden at dawn surrounded by jagged black peaks mirrored in glass-calm water was spiritual. The traditional rorbu was cozy and the private sauna overlooking the fjord was legendary.',
  },
  {
    id: 'rev-5',
    author: 'Amina Al-Mansoor',
    location: 'Dubai, UAE',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'December 2025',
    tripTitle: 'The Nile Odyssey Dahabiya (Egypt)',
    comment:
      'Having private sunrise access between the paws of the Sphinx before any other tourists arrived felt like stepping into an ancient myth. The wooden Dahabiya crew catered to our every desire.',
  },
  {
    id: 'rev-6',
    author: 'David & Sarah Chen',
    location: 'Melbourne, Australia',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    date: 'February 2026',
    tripTitle: 'Kingdom of Bhutan: Tiger’s Nest',
    comment:
      'Bhutan is truly like no other nation on earth. Climbing up to Tiger’s Nest was physically rewarding, and meeting with the high lamas left an indelible mark on our family.',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-safari',
    title: 'Serengeti Dawn Balloon',
    category: 'Wildlife & Sky',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80',
    description: 'Silent aerial crossing over the Great Migration during peak river crossing season.',
    duration: 'Full Morning',
    badge: 'Signature',
  },
  {
    id: 'exp-tea',
    title: 'Kyoto Zen Tea Mastery',
    category: 'Sacred Rituals',
    image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80',
    description: 'Rare access to private monastery tearooms and generational tea heritage.',
    duration: '4 Hours',
    badge: 'Exclusive',
  },
  {
    id: 'exp-aurora',
    title: 'Arctic Fjord Stargazing',
    category: 'Polar Horizons',
    image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80',
    description: 'Thermal hot tub vigils beneath pulsating neon curtains of the Aurora Borealis.',
    duration: 'Evening & Night',
    badge: 'Wonder',
  },
  {
    id: 'exp-matterhorn',
    title: 'Matterhorn High Crests',
    category: 'Alpine Treks',
    image: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=800&q=80',
    description: 'Glacier trekking with certified IFMGA mountain guides and luxury mountain hut dining.',
    duration: '2 Days',
    badge: 'Adventure',
  },
  {
    id: 'exp-sahara',
    title: 'Sahara Dune Astronomy',
    category: 'Desert Solitude',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    description: 'Telescopic astronomy amidst 150m dunes with traditional Berber musicians.',
    duration: 'Overnight',
    badge: 'Signature',
  },
  {
    id: 'exp-dahabiya',
    title: 'Nile Private Dahabiya',
    category: 'Historical River',
    image: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=800&q=80',
    description: 'Wooden sailing ship charted exclusively for private temple exploration.',
    duration: '4 Days',
    badge: 'Exclusive',
  },
  {
    id: 'exp-dolomites',
    title: 'Dolomites Heli-Ridge Traverse',
    category: 'Alpine Treks',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    description: 'Panoramic helicopter ridge landing and high alpine Via Ferrata crossing with UIAGM guides.',
    duration: 'Full Day',
    badge: 'Signature',
  },
  {
    id: 'exp-galapagos',
    title: 'Galapagos Sea Lion Snorkel',
    category: 'Marine Wonders',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    description: 'Swim in crystal volcanic bays alongside playful sea lions, penguins, and marine iguanas.',
    duration: '5 Hours',
    badge: 'Exclusive',
  },
  {
    id: 'exp-wadirum',
    title: 'Wadi Rum Starlight Symphony',
    category: 'Desert Solitude',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    description: 'Intimate candlelit concert in an amphitheater carved from red granite cliffs under desert skies.',
    duration: 'Evening & Night',
    badge: 'Wonder',
  },
];



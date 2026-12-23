export interface ArticlePhoto {
  url: string;
  caption: string;
}

export interface TravelArticle {
  id: string;
  title: string;
  country: string;
  countryCode: string;
  readTime: string;
  publishDate: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  heroImage: string;
  galleryImages: string[];
  inlineImage?: ArticlePhoto;
  category: 'Culture' | 'Wildlife' | 'Adventure' | 'Culinary' | 'Mindfulness';
  excerpt: string;
  content: string[];
  keyQuote: string;
}

export const TRAVEL_ARTICLES: TravelArticle[] = [
  {
    id: 'nakasendo-way',
    title: 'The Silent Samurai Highway: Walking the Nakasendo Trail',
    country: 'Japan',
    countryCode: 'JP',
    readTime: '6 min read',
    publishDate: 'February 2026',
    author: {
      name: 'Kenji Takahashi',
      role: 'Cultural Historian & Kyoto Expedition Leader',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1528164344705-475426879c0d?auto=format&fit=crop&w=800&q=80',
    ],
    inlineImage: {
      url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80',
      caption: 'Dawn mist settles over the Edo-era post town of Tsumago in the Kiso Valley',
    },
    category: 'Culture',
    excerpt:
      'Between Tokyo and Kyoto lies the Kiso Valley, where stone-paved paths weave through ancient cypress groves and wooden post towns untouched by the modern era.',
    content: [
      'In the Edo period, feudal lords and samurai traversed the 534-kilometer Nakasendo highway between Kyoto and Edo. While much of the route modernised, an 8-kilometer stretch between Magome and Tsumago preserved its original stone cobbles.',
      'Walking beneath the towering cryptomeria trees at dawn, the only sound is the rhythmic clinking of bear bells and rushing alpine brooks. In Tsumago, neon signs and telephone wires are strictly forbidden by local village decree.',
      'At night, staying in an authentic wooden ryokan with tatami mats, soaking in open-air cypress baths heated by mountain springs, and enjoying an irori charcoal-grilled trout dinner connects you directly to four hundred years of hospitality.',
    ],
    keyQuote:
      'To walk the Nakasendo is not merely to hike through mountains; it is to slow down one’s heartbeat to the cadence of the 17th century.',
  },
  {
    id: 'serengeti-dawn',
    title: 'Beneath the Southern Cross: What the Serengeti Migration Teaches Us',
    country: 'Tanzania',
    countryCode: 'TZ',
    readTime: '8 min read',
    publishDate: 'January 2026',
    author: {
      name: 'Dr. Joseph Ole Mboya',
      role: 'Senior Wildlife Ecologist & Maasai Elder',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
    heroImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    ],
    inlineImage: {
      url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1000&q=80',
      caption: 'The golden hour sweep across Ngorongoro Crater rim and Serengeti grasslands',
    },
    category: 'Wildlife',
    excerpt:
      'Two million wildebeest and zebras move as a single living organism across golden grasslands. Standing in their presence alters how you perceive life on Earth.',
    content: [
      'The Great Migration is never stationary. Triggered by seasonal rainfall patterns, nearly two million ungulates trace an ancient circular route through the Serengeti ecosystem and Masai Mara.',
      'From a hot air balloon ascending silently into a pink equatorial sunrise, the scale defies human imagination. Golden dust plumes rise like smoke as herds navigate crocodile-thronged rivers with primal bravery.',
      'Around the camp fire at night, Maasai trackers point out the Southern Cross constellation and recount ancestral wisdom: human beings are not visitors to nature, but one thread in the woven fabric.',
    ],
    keyQuote:
      'In the Serengeti, you realize that true luxury is not marble or gold—it is unhindered space and primal wilderness as ancient as time.',
  },
  {
    id: 'nordic-aurora-hunt',
    title: 'The Polar Veil: Chasing Solar Tempests Across Arctic Fjords',
    country: 'Norway',
    countryCode: 'NO',
    readTime: '5 min read',
    publishDate: 'November 2025',
    author: {
      name: 'Astrid Solheim',
      role: 'Astrophysics Researcher & Polar Guide',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    heroImage: 'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520769945061-0a448c445915?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80',
    ],
    inlineImage: {
      url: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1000&q=80',
      caption: 'The iconic red rorbu cabins of Reine beneath the ethereal Arctic Aurora',
    },
    category: 'Adventure',
    excerpt:
      'High above the Arctic Circle in Lofoten and Tromsø, winter nights are illuminated by the hypnotic green and violet curtains of the Northern Lights.',
    content: [
      'Standing on an icy beach in Reine, Lofoten, temperatures hover near freezing, but adrenaline keeps the cold at bay. When a solar geomagnetic burst hits Earth’s upper atmosphere, the dark sky erupts into swirling curtains of neon jade and violet.',
      'Unlike photographs which freeze a single exposure, seeing the Aurora Borealis in real life is fluid, almost breathing—shifting and dancing across jagged granite peaks and mirroring in mirror-calm fjord water.',
      'After hours under the Arctic sky, retreating into a cedarwood sauna perched directly above the ocean and plunging into the fjord is the ultimate Norwegian revitalization.',
    ],
    keyQuote:
      'Watching the aurora dance over jagged Arctic peaks puts human troubles into glorious cosmic perspective.',
  },
  {
    id: 'sahara-berber-stars',
    title: 'Dunes of Erg Chebbi: A Night with Berber Stargazers',
    country: 'Morocco',
    countryCode: 'MA',
    readTime: '7 min read',
    publishDate: 'December 2025',
    author: {
      name: 'Youssef Benhaddou',
      role: 'Sahara Expedition Director',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    },
    heroImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    ],
    inlineImage: {
      url: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1000&q=80',
      caption: 'Camel caravan cresting the sea of golden dunes at sunset near Merzouga',
    },
    category: 'Culture',
    excerpt:
      'As twilight blankets the 150-meter golden dunes of Erg Chebbi, the temperature drops and the Sahara reveals the clearest sky on the African continent.',
    content: [
      'Leaving behind the date palm oases of Erfoud, our private 4x4 convoy traverses stone hamada before the massive red dunes of Erg Chebbi rise like frozen waves against the horizon.',
      'Arriving at camp by camel caravan at dusk, Berber musicians play ancient Gnawa polyrhythms while mint tea is poured from silver teapots from great heights to aerate the amber brew.',
      'With zero light pollution within 100 kilometers, the Milky Way arches across the sky so brilliantly that you can cast a shadow under starlight alone.',
    ],
    keyQuote:
      'The desert does not speak in words; it speaks in silence, shadow, and the infinite arch of stars.',
  },
  {
    id: 'nile-vintage-sail',
    title: 'The Living River: Aboard a Wooden Dahabiya on the Silent Nile',
    country: 'Egypt',
    countryCode: 'EG',
    readTime: '6 min read',
    publishDate: 'October 2025',
    author: {
      name: 'Dr. Tariq El-Masri',
      role: 'Leading Egyptologist & Field Historian',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    },
    heroImage: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    ],
    inlineImage: {
      url: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=1000&q=80',
      caption: 'The majestic sandstone columns of ancient Thebes at twilight',
    },
    category: 'Culture',
    excerpt:
      'While large cruise ships churn the waters with diesel engines, traditional twin-masted Dahabiyas glide in utter silence past date palms and 3,000-year-old temples.',
    content: [
      'In the 19th century, aristocratic travelers chartered Dahabiyas for months-long explorations of Upper Egypt. Today, bespoke handcrafted sailing vessels recreate that golden age of travel.',
      'Because Dahabiyas have shallow drafts and no loud engines, we can moor at secluded river islands where local farmers still use shadoof water-lifters and children wave from green papyrus banks.',
      'Stepping into the stone halls of Kom Ombo or Edfu at twilight when the temple lights illuminate ancient hieroglyphs—accompanied by an Egyptologist who can read the stone like a book—is unforgettable.',
    ],
    keyQuote:
      'To sail the Nile under silent white canvas is to travel not just through geography, but through five millennia of human civilization.',
  },
  {
    id: 'bhutan-happiness-trail',
    title: 'High Above the Clouds: The Philosophy of Gross National Happiness in Bhutan',
    country: 'Bhutan',
    countryCode: 'BT',
    readTime: '7 min read',
    publishDate: 'March 2026',
    author: {
      name: 'Dechen Wangchuk',
      role: 'Himalayan Guide & Mindfulness Instructor',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    },
    heroImage: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    ],
    inlineImage: {
      url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80',
      caption: 'Prayer flags flutter over Himalayan valleys in the Kingdom of Bhutan',
    },
    category: 'Mindfulness',
    excerpt:
      'In the only carbon-negative nation on Earth, forest conservation is constitutionally mandated and success is measured by collective contentment rather than GDP.',
    content: [
      'Ascending the steep pine trail toward Paro Taktsang (Tiger’s Nest), the scent of incense and wild artemisia fills the crisp mountain air. Colorful prayer flags flutter in the breeze, sending prayers of peace to the four directions.',
      'Bhutan’s policy of Gross National Happiness is not an idealistic slogan; it is a holistic development framework balancing cultural preservation, environmental protection, good governance, and sustainable economics.',
      'Sitting inside the cliff-hung shrine room as monks chant deep guttural sutras, the noise of our digital world dissolves into peaceful mountain stillness.',
    ],
    keyQuote:
      'Progress without spiritual balance is like a bird trying to fly with only one wing.',
  },
  {
    id: 'patagonia-icefields',
    title: 'Blue Giants: Traversing the Southern Patagonian Icefield',
    country: 'Chile',
    countryCode: 'CL',
    readTime: '8 min read',
    publishDate: 'April 2026',
    author: {
      name: 'Mateo Valenzuela',
      role: 'Andean Alpine Master & Glacial Surveyor',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
    heroImage: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    ],
    inlineImage: {
      url: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1000&q=80',
      caption: 'The dramatic sapphire crevasses of Grey Glacier under the Patagonian sky',
    },
    category: 'Adventure',
    excerpt:
      'Where the South American continent crumbles into fjords and ice, the Patagonian wind whispers ancient stories of wild freedom and raw granite peaks.',
    content: [
      'Strapping on steel crampons at the edge of Glacier Grey, every step echoes with a crisp crunch across thousands of years of compressed glacial ice.',
      'The sheer granite spires of the Torres del Paine tower over milky turquoise glacial lakes, sculpted by relentless southern winds.',
      'At night, sheltered in geodesic eco-domes heated by wood pellets, tasting vintage Carménère wine as the southern gale roars outside brings a feeling of deep, wild peace.',
    ],
    keyQuote:
      'In Patagonia, nature does not negotiate. You learn humility, awe, and the profound grace of silence.',
  },
  {
    id: 'amalfi-secret-coves',
    title: 'The Vertical Coast: Exploring Capri & Positano by Private Gozzo',
    country: 'Italy',
    countryCode: 'IT',
    readTime: '5 min read',
    publishDate: 'May 2026',
    author: {
      name: 'Chiara Di Meglio',
      role: 'Mediterranean Maritime Naturalist',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    heroImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    ],
    inlineImage: {
      url: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80',
      caption: 'Sunlight illuminates the pastel cliffs and private coves of Positano from the water',
    },
    category: 'Culinary',
    excerpt:
      'While the coastal road crawls with tour traffic, the true Amalfi Coast reveals its magic only from the cobalt sea aboard a handcrafted wooden boat.',
    content: [
      'Departing from the hidden harbor of Marina del Cantone at dawn, the sea is smooth as polished jade. Sea caves carved into sheer limestone limestone cliffs glow with ethereal cerulean reflections.',
      'Moor in a private cove accessible only by sea, dive into warm Tyrrhenian waters, and climb aboard for freshly caught sea bass, local buffalo mozzarella, and chilled Greco di Tufo.',
      'As the sun dips behind the Faraglioni of Capri, the pastel villages stacked like pastel beehives upon vertical cliffs ignite into incandescent orange and rose.',
    ],
    keyQuote:
      'To experience the Amalfi coast from the water is to witness the Mediterranean at its most poetic and timeless.',
  },
];

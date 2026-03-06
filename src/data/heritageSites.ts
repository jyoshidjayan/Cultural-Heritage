import tajMahalImage from "@/assets/taj-mahal.jpg";
import redFortImage from "@/assets/red-fort.jpg";
import qutubMinarImage from "@/assets/qutub-minar.jpg";
import hawaMahalImage from "@/assets/hawa-mahal.jpg";
import gatewayOfIndiaImage from "@/assets/gateway-of-india.jpg";
import konarkTempleImage from "@/assets/konark-temple.jpg";
import brihadeeshwaraTempleImage from "@/assets/brihadeeshwara-temple.jpg";
import hampiImage from "@/assets/hampi.jpg";
import elloraCavesImage from "@/assets/ellora-caves.jpg";

export interface HeritageSite {
  id: string;
  name: string;
  location: string;
  period: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  facts: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  voiceNarration?: string;
}

export const heritageSites: HeritageSite[] = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    period: "1632-1653 CE",
    image: tajMahalImage,
    shortDescription: "A symbol of eternal love and one of the New Seven Wonders of the World",
    fullDescription: "The Taj Mahal stands as one of the world's most magnificent architectural achievements and a symbol of eternal love. • Built by Mughal Emperor Shah Jahan between 1632-1653 CE in memory of his beloved wife Mumtaz Mahal, who died during childbirth. • The structure combines Persian, Islamic, Turkish, and Indian architectural elements, creating a unique Indo-Islamic style. • The main dome is made of white marble and rises 35 meters high, surrounded by four smaller domes and four towering minarets each 40 meters tall. • The marble changes color throughout the day - appearing pinkish at dawn, milky white during the day, and golden under moonlight due to its translucent quality. • Over 1,000 elephants were used to transport building materials, and 20,000 artisans worked on its construction. • The interior features precious stone inlay work called pietra dura, with semi-precious stones forming intricate floral patterns. • The complex includes a mosque, guest house, and beautiful Mughal gardens with fountains and cypress trees representing paradise. • UNESCO designated it as a World Heritage Site in 1983, recognizing its outstanding universal value to humanity.",
    facts: [
      "Construction: Took 22 years (1632-1653) and employed 20,000 artisans from across the empire",
      "Materials: Made primarily of white marble from Makrana, Rajasthan, with precious stones inlaid",
      "Architecture: Features a central dome 35m high with four smaller domes and four 40m tall minarets",
      "Cost: Approximately 32 million rupees at the time (equivalent to billions today)",
      "Visitors: Attracts over 6 million visitors annually from around the world",
      "UNESCO: Designated as a World Heritage Site in 1983",
      "Color Change: Appears pinkish at dawn, milky white during day, and golden under moonlight"
    ],
    coordinates: { lat: 27.1751, lng: 78.0421 }
  },
  {
    id: "red-fort",
    name: "Red Fort",
    location: "Delhi",
    period: "1638-1648 CE",
    image: redFortImage,
    shortDescription: "The majestic Mughal fortress that served as the main residence of the Mughal Emperors",
    fullDescription: "The Red Fort represents the pinnacle of Mughal architecture and served as the seat of Mughal power for over 200 years. • Constructed between 1638-1648 CE by Emperor Shah Jahan, who also built the Taj Mahal, showcasing consistent architectural excellence. • The fort's massive red sandstone walls stretch 2.5 kilometers and rise 33 meters high on the river side, earning it the name 'Lal Qila' meaning Red Fort. • Inside the fort complex lies the magnificent Diwan-i-Aam (Hall of Public Audience) where the emperor held court with common people and nobles. • The Diwan-i-Khas (Hall of Private Audience) features the famous Peacock Throne room with intricate marble work and precious stone inlays. • The fort includes the Royal Apartments, Imperial Baths with running water systems, and beautiful Mughal gardens with fountains and water channels. • It witnessed historic events including the 1857 Indian Rebellion and served as the trial venue for the last Mughal emperor Bahadur Shah II. • Since India's independence in 1947, every Prime Minister hoists the national flag here on Independence Day, making it a symbol of national sovereignty. • The architecture brilliantly blends Persian, European, and Indian styles with red sandstone exteriors and white marble interiors creating stunning contrasts.",
    facts: [
      "Covers an area of 254.67 acres",
      "Walls are made of red sandstone from Rajasthan",
      "Contains the famous Peacock Throne room",
      "Site of India's Independence Day celebrations"
    ],
    coordinates: { lat: 28.6562, lng: 77.2410 }
  },
  {
    id: "qutub-minar",
    name: "Qutub Minar",
    location: "Delhi",
    period: "1199-1220 CE",
    image: qutubMinarImage,
    shortDescription: "The tallest brick minaret in the world, representing early Indo-Islamic architecture",
    fullDescription: "The Qutub Minar stands as the world's tallest brick minaret and a masterpiece of early Indo-Islamic architecture in India. • Built by Qutb-ud-din Aibak in 1199 CE and completed by his successor Iltutmish, representing the establishment of Muslim rule in Delhi. • The 73-meter tall tower comprises five distinct stories, each marked by a projecting balcony supported by elaborate stone brackets and intricate carvings. • The first three stories are constructed from red sandstone featuring intricate geometric patterns, while the upper two stories use marble and sandstone. • Beautiful Quranic verses are inscribed in Arabic and Nagari characters, showcasing the calligraphic artistry of medieval India. • The complex includes the Quwwat-ul-Islam Mosque, the first mosque built in Delhi, constructed using materials from 27 demolished Hindu and Jain temples. • The mysterious Iron Pillar of Delhi, dating to the 4th century CE, stands in the courtyard and has not rusted despite being exposed to weather for over 1,600 years. • Tombs of rulers like Iltutmish and Alauddin Khalji showcase evolving Indo-Islamic funerary architecture within the complex. • The monument represents the synthesis of Islamic architectural principles with local Indian craftsmanship and decorative traditions.",
    facts: [
      "Height of 72.5 meters with 379 steps to the top",
      "Built using red sandstone and marble",
      "Features verses from the Quran in beautiful calligraphy",
      "The Iron Pillar has not rusted for over 1,600 years"
    ],
    coordinates: { lat: 28.5245, lng: 77.1855 }
  },
  {
    id: "hawa-mahal",
    name: "Hawa Mahal",
    location: "Jaipur, Rajasthan",
    period: "1799 CE",
    image: hawaMahalImage,
    shortDescription: "The Palace of Winds with its iconic honeycomb facade and 953 small windows",  
    fullDescription: "The Hawa Mahal, or Palace of Winds, represents one of Rajasthan's most iconic architectural achievements and Jaipur's cultural identity. • Built in 1799 by Maharaja Sawai Pratap Singh and designed by architect Lal Chand Ustad in the distinctive shape of Lord Krishna's crown. • The palace features an extraordinary facade with 953 small windows called jharokhas, each decorated with intricate latticework that creates mesmerizing geometric patterns. • These windows served a dual purpose - allowing royal women to observe street festivals and processions while maintaining purdah (seclusion) as per royal customs. • The unique honeycomb structure creates an ingenious natural air conditioning system, with cool breezes flowing through the numerous windows and internal passages. • Constructed using red and pink sandstone, the palace showcases quintessential Rajputana architecture blending Hindu Rajput and Islamic Mughal design elements. • Remarkably, the palace has no conventional foundation and stands entirely on a curved base structure, demonstrating exceptional medieval engineering skills. • The five-story structure rises like a delicate screen with each floor offering spectacular panoramic views of Jaipur's bustling bazaars, City Palace, and Jantar Mantar. • The palace embodies the Pink City's architectural philosophy of harmonizing functionality with aesthetic beauty, making it a UNESCO World Heritage component.",
    facts: [
      "Has 953 small windows arranged in five stories",
      "Built without a conventional foundation",
      "Features a unique ventilation system for natural cooling",
      "Part of the Pink City UNESCO World Heritage Site"
    ],
    coordinates: { lat: 26.9239, lng: 75.8267 }
  },
  {
    id: "gateway-of-india",
    name: "Gateway of India",
    location: "Mumbai, Maharashtra",
    period: "1911-1924 CE",
    image: gatewayOfIndiaImage,
    shortDescription: "Mumbai's iconic arch monument built to commemorate King George V's visit",
    fullDescription: "The Gateway of India stands as Mumbai's most iconic landmark and a testament to India's colonial and post-independence history. • Built between 1911-1924 to commemorate the visit of King George V and Queen Mary to Bombay (now Mumbai) in December 1911. • Designed by Scottish architect George Wittet in the distinctive Indo-Saracenic architectural style, blending Islamic arches with Hindu and European decorative elements. • The 26-meter tall structure is constructed from yellow basalt stone sourced locally and reinforced concrete, ensuring durability against Mumbai's monsoon climate. • Features a central arch 15 meters high flanked by smaller arches, with four turrets and intricate stone lattice work showcasing Indo-Islamic craftsmanship. • Served as the ceremonial entrance point to India for British Viceroys, governors, and other colonial dignitaries arriving by steamship. • Historically significant as the departure point for the last British regiment, the Somerset Light Infantry, on February 28, 1948, symbolically ending British rule in India. • Today functions as the main jetty for ferries to Elephanta Caves, Mandwa, and other coastal destinations in Mumbai harbor. • The surrounding plaza hosts thousands of daily visitors, street photographers, vendors, and cultural events, making it Mumbai's vibrant social and tourist hub overlooking the Arabian Sea.",
    facts: [
      "Built from yellow basalt and reinforced concrete",
      "Height of 26 meters facing the Arabian Sea",
      "Departure point for the last British troops in 1948",
      "Gateway to ferries visiting Elephanta Caves"
    ],
    coordinates: { lat: 18.9220, lng: 72.8347 }
  },
  {
    id: "konark-temple",
    name: "Konark Sun Temple",
    location: "Konark, Odisha",
    period: "1238-1250 CE",
    image: konarkTempleImage,
    shortDescription: "The magnificent Sun Temple designed as a colossal chariot dedicated to the Sun God",
    fullDescription: "The Konark Sun Temple represents the pinnacle of Odishan architecture and one of India's most magnificent temple complexes. • Built between 1238-1250 CE by King Narasimhadeva I of the Eastern Ganga Dynasty to honor Surya, the Sun God, and celebrate military victories. • Conceived as a colossal stone chariot with 24 elaborately carved wheels, each 10 feet in diameter, pulled by seven spirited horses representing the days of the week. • Each wheel functions as an accurate sundial, with spokes and decorative details precisely positioned to cast shadows indicating time throughout the day. • Originally stood 200 feet tall before the main sanctum collapsed, while the audience hall (jagamohana) still rises majestically at 128 feet. • Constructed entirely from khondalite stone using advanced Kalinga architectural techniques without any binding material, showcasing exceptional medieval engineering. • Features over 2,000 exquisitely carved elephants, lions, horses, and human figures depicting daily life, celestial beings, and mythological scenes. • The temple walls display intricate sculptures representing various aspects of life, including music, dance, and love, reflecting the holistic worldview of ancient Odisha. • UNESCO World Heritage Site since 1984, representing outstanding universal value of Indian temple architecture and sculptural artistry. • Known as the 'Black Pagoda' by European sailors who used it as a navigation landmark due to its dark appearance from the sea.",
    facts: [
      "Architecture: Designed as a colossal chariot with 24 intricately carved stone wheels",
      "Construction: Built using khondalite rocks in the Kalinga architectural style",
      "Wheels: Each of the 24 wheels acts as a sundial, accurately measuring time",
      "Sculptures: Features over 2,000 elephants and countless other carvings",
      "UNESCO: Declared a World Heritage Site in 1984",
      "Legend: Said to have been built in 12 years by 1,200 artisans",
      "Engineering: The main temple was originally 200 feet tall before collapse"
    ],
    coordinates: { lat: 19.8876, lng: 86.0946 }
  },
  {
    id: "brihadeeshwara-temple",
    name: "Brihadeeshwara Temple",
    location: "Thanjavur, Tamil Nadu",
    period: "1003-1010 CE",
    image: brihadeeshwaraTempleImage,
    shortDescription: "The grand Dravidian temple showcasing the architectural brilliance of the Chola dynasty",
    fullDescription: "The Brihadeeshwara Temple stands as the supreme achievement of Chola dynasty architecture and Tamil cultural heritage. • Built between 1003-1010 CE by the great Chola emperor Raja Raja Chola I, representing the golden age of South Indian temple architecture. • The temple's magnificent vimana (tower) rises 216 feet high, making it one of the tallest temple towers in the world and visible from miles away. • Constructed entirely from granite stones, some weighing up to 80 tons, sourced from quarries over 50 miles away using ingenious medieval transportation methods. • The temple's unique design ensures that its shadow never falls on the ground at noon throughout the year due to precise astronomical calculations. • The massive kalasam (capstone) at the apex weighs 80 tons and was raised using a 4-mile long inclined plane, demonstrating extraordinary engineering prowess. • Interior walls feature some of the finest Chola period frescoes depicting scenes from Hindu mythology, court life, and celestial dancers. • The temple complex includes a massive Nandi statue carved from a single granite block, measuring 13 feet long and 16 feet high. • Built without any binding material using sophisticated interlocking stone techniques that have withstood centuries of earthquakes and weather. • UNESCO World Heritage Site as part of the Great Living Chola Temples, representing outstanding value of Dravidian architecture and living Hindu traditions.",
    facts: [
      "Vimana: The tower stands 216 feet tall, one of the tallest temple towers in the world",
      "Stone: Built entirely of granite, sourced from over 50 miles away without modern transport",
      "Shadow: The temple's shadow never falls on the ground at noon due to its design",
      "Kalasam: The apex stone weighs 80 tons and was placed using an inclined plane",
      "UNESCO: Part of the Great Living Chola Temples World Heritage Site",
      "Paintings: Contains rare Chola period frescoes in the inner sanctum",
      "Engineering: Built without any binding material, using interlocking stones"
    ],
    coordinates: { lat: 10.7824, lng: 79.1314 }
  },
  {
    id: "hampi",
    name: "Hampi",
    location: "Karnataka",
    period: "1336-1565 CE",
    image: hampiImage,
    shortDescription: "The ruins of the magnificent Vijayanagara Empire capital scattered across a surreal landscape",
    fullDescription: "Hampi represents one of the world's most fascinating archaeological sites and the magnificent ruins of the Vijayanagara Empire's capital. • Founded in 1336 CE by Harihara I and Bukka Raya I, Hampi grew to become the largest and most prosperous city in medieval India, rivaling Rome and Paris. • Spread across 4,100 hectares along the Tungabhadra River, the site contains over 1,600 surviving monuments including temples, palaces, markets, and fortifications. • The Virupaksha Temple, dedicated to Lord Shiva, remains an active place of worship after 700 years, showcasing continuous religious traditions. • The iconic Stone Chariot in Vittala Temple complex demonstrates exceptional Vijayanagara craftsmanship with its intricate musical pillars that produce melodious sounds. • Royal enclosures feature Indo-Islamic architectural fusion, including the Queen's Bath, Lotus Mahal, and Elephant Stables reflecting cultural synthesis. • Ancient bazaars and markets reveal sophisticated trade networks dealing in precious stones, spices, textiles, and horses from across Asia and Africa. • The landscape features surreal boulder formations, ancient Deccan plateau geology, and sophisticated water management systems including stepped tanks and canals. • Destroyed in 1565 CE after the devastating Battle of Talikota when Deccan Sultanates defeated the Vijayanagara forces. • UNESCO World Heritage Site since 1986, recognized for its outstanding universal value representing medieval South Indian civilization and unique boulder landscape.",
    facts: [
      "Empire: Capital of Vijayanagara Empire, once larger than Rome and Paris combined",
      "Temples: Home to iconic Virupaksha Temple, still an active place of worship",
      "Architecture: Features unique Indo-Islamic fusion architectural style",
      "Bazaars: Contains ruins of ancient markets that traded in precious stones and spices",
      "Landscape: Built amidst spectacular boulder formations and the Tungabhadra River",
      "UNESCO: Designated as World Heritage Site in 1986",
      "Destruction: Destroyed by the Deccan Sultanates in the Battle of Talikota (1565)"
    ],
    coordinates: { lat: 15.3350, lng: 76.4600 }
  },
  {
    id: "ellora-caves",
    name: "Ellora Caves",
    location: "Maharashtra",
    period: "600-1000 CE",
    image: elloraCavesImage,
    shortDescription: "Magnificent rock-cut temples representing Hindu, Buddhist, and Jain traditions",
    fullDescription: "The Ellora Caves stand as an extraordinary testament to India's religious harmony and artistic achievement through 34 monasteries and temples carved from solid rock. • Created between 600-1000 CE by successive dynasties including Chalukyas, Rashtrakutas, and Yadavas, representing four centuries of continuous artistic evolution. • The complex uniquely houses Buddhist (caves 1-12), Hindu (caves 13-29), and Jain (caves 30-34) monuments in a single location, showcasing India's pluralistic spiritual traditions. • Cave 16, the magnificent Kailash Temple, represents the world's largest single monolithic rock excavation, carved from top to bottom removing over 200,000 tons of solid rock. • The Kailash Temple replicates Mount Kailash, Lord Shiva's abode, featuring intricate sculptures of Hindu mythology, celestial beings, and epic narratives from Ramayana and Mahabharata. • Buddhist caves include elaborate monasteries with prayer halls, living quarters, and the three-story Cave 12 known as 'Tin Thal' showcasing early Buddhist art and architecture. • Jain caves demonstrate the religion's principles through detailed sculptures of Tirthankaras, elaborate ceiling carvings, and architectural elements reflecting Jain cosmology. • Advanced rock-cutting techniques employed sophisticated tools, precise measurements, and engineering skills to create multi-story structures within solid basalt cliffs. • The artistic styles showcase evolution from early Buddhist simplicity to elaborate Hindu baroque and refined Jain aesthetics over four centuries. • UNESCO World Heritage Site since 1983, representing outstanding universal value of Indian rock-cut architecture and religious tolerance.",
    facts: [
      "Caves: 34 caves carved over 400 years by multiple dynasties",
      "Religions: Represents Buddhism, Hinduism, and Jainism in a single complex",
      "Kailash Temple: Cave 16 is the world's largest single monolithic rock excavation",
      "Craftsmanship: Carved from top to bottom, removing over 200,000 tons of rock",
      "UNESCO: Designated as World Heritage Site in 1983",
      "Art: Features sculptures, paintings, and architectural elements of three religions",
      "Engineering: Demonstrates advanced rock-cutting and sculptural techniques"
    ],
    coordinates: { lat: 20.0269, lng: 75.1799 }
  }
];

export const getHeritageSiteById = (id: string): HeritageSite | undefined => {
  return heritageSites.find(site => site.id === id);
};
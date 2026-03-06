import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'hi' | 'ta' | 'or';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.explore': 'Explore',
    
    // Home page
    'home.title': 'Discover India\'s Cultural Heritage',
    'home.subtitle': 'Experience the magnificence of India\'s architectural marvels through immersive 3D exploration. Journey through time and witness the grandeur of our cultural heritage.',
    'home.exploreAR': 'Explore',
    'home.360Tours': '360° Virtual Tours',
    'home.360ToursDesc': 'Immerse yourself in panoramic views of India\'s most iconic heritage sites with detailed historical narration.',
    'home.3DModels': 'Interactive 3D Models',
    'home.3DModelsDesc': 'Explore detailed 3D reconstructions with the ability to zoom, rotate, and examine architectural details.',
    'home.historicalContext': 'Rich Historical Context',
    'home.historicalContextDesc': 'Learn fascinating stories and historical facts with AI-powered voice narration in multiple languages.',
    
    // Explore page
    'explore.title': 'Heritage Sites',
    'explore.subtitle': 'Choose Your Heritage Journey',
    'explore.description': 'Select a heritage site to begin your immersive 3D exploration experience',
    'explore.searchPlaceholder': 'Search heritage sites...',
    'explore.viewIn3D': 'Explore in 3D',
    'explore.viewInAR': 'View in AR',
    'explore.enhancedExperience': 'Enhanced Experience',
    'explore.enhancedDesc': 'Each heritage site includes detailed historical information, fascinating facts, and AI-powered voice narration to enrich your exploration journey.',
    
    // Site details
    'site.facts': 'Quick Facts',
    'site.listen': 'Listen to Audio Guide',
    'site.stopAudio': 'Stop Audio',
    'site.location': 'Location Details',
    'site.period': 'Period',
    'site.historicalOverview': 'Historical Overview',
    'site.quickFacts': 'Quick Facts',
    'site.locationDetails': 'Location Details',
    'site.exploreMore': 'Explore More Sites',
    'site.viewOnMap': 'View on Google Maps',
    'site.fullscreen': 'Fullscreen',
    'site.exitFullscreen': 'Exit Fullscreen',
    
    // Heritage site titles
    'sites.tajMahal.title': 'Taj Mahal',
    'sites.redFort.title': 'Red Fort', 
    'sites.qutubMinar.title': 'Qutub Minar',
    'sites.hawaMahal.title': 'Hawa Mahal',
    'sites.gatewayOfIndia.title': 'Gateway of India',
    'sites.konarkTemple.title': 'Konark Sun Temple',
    'sites.brihadeeshwaraTemple.title': 'Brihadeeshwara Temple',
    'sites.hampi.title': 'Hampi',
    'sites.elloraCaves.title': 'Ellora Caves',
    
    // Heritage site descriptions
    'sites.tajMahal.description': 'The Taj Mahal stands as one of the world\'s most magnificent architectural achievements and a symbol of eternal love. • Built by Mughal Emperor Shah Jahan between 1632-1653 CE in memory of his beloved wife Mumtaz Mahal, who died during childbirth. • The structure combines Persian, Islamic, Turkish, and Indian architectural elements, creating a unique Indo-Islamic style. • The main dome is made of white marble and rises 35 meters high, surrounded by four smaller domes and four towering minarets each 40 meters tall. • The marble changes color throughout the day - appearing pinkish at dawn, milky white during the day, and golden under moonlight due to its translucent quality. • Over 1,000 elephants were used to transport building materials, and 20,000 artisans worked on its construction. • The interior features precious stone inlay work called pietra dura, with semi-precious stones forming intricate floral patterns. • The complex includes a mosque, guest house, and beautiful Mughal gardens with fountains and cypress trees representing paradise. • UNESCO designated it as a World Heritage Site in 1983, recognizing its outstanding universal value to humanity.',
    
    'sites.redFort.description': 'The Red Fort represents the pinnacle of Mughal architecture and served as the seat of Mughal power for over 200 years. • Constructed between 1638-1648 CE by Emperor Shah Jahan, who also built the Taj Mahal, showcasing consistent architectural excellence. • The fort\'s massive red sandstone walls stretch 2.5 kilometers and rise 33 meters high on the river side, earning it the name \'Lal Qila\' meaning Red Fort. • Inside the fort complex lies the magnificent Diwan-i-Aam (Hall of Public Audience) where the emperor held court with common people and nobles. • The Diwan-i-Khas (Hall of Private Audience) features the famous Peacock Throne room with intricate marble work and precious stone inlays. • The fort includes the Royal Apartments, Imperial Baths with running water systems, and beautiful Mughal gardens with fountains and water channels. • It witnessed historic events including the 1857 Indian Rebellion and served as the trial venue for the last Mughal emperor Bahadur Shah II. • Since India\'s independence in 1947, every Prime Minister hoists the national flag here on Independence Day, making it a symbol of national sovereignty. • The architecture brilliantly blends Persian, European, and Indian styles with red sandstone exteriors and white marble interiors creating stunning contrasts.',
    
    'sites.qutubMinar.description': 'The Qutub Minar stands as the world\'s tallest brick minaret and a masterpiece of early Indo-Islamic architecture in India. • Built by Qutb-ud-din Aibak in 1199 CE and completed by his successor Iltutmish, representing the establishment of Muslim rule in Delhi. • The 73-meter tall tower comprises five distinct stories, each marked by a projecting balcony supported by elaborate stone brackets and intricate carvings. • The first three stories are constructed from red sandstone featuring intricate geometric patterns, while the upper two stories use marble and sandstone. • Beautiful Quranic verses are inscribed in Arabic and Nagari characters, showcasing the calligraphic artistry of medieval India. • The complex includes the Quwwat-ul-Islam Mosque, the first mosque built in Delhi, constructed using materials from 27 demolished Hindu and Jain temples. • The mysterious Iron Pillar of Delhi, dating to the 4th century CE, stands in the courtyard and has not rusted despite being exposed to weather for over 1,600 years. • Tombs of rulers like Iltutmish and Alauddin Khalji showcase evolving Indo-Islamic funerary architecture within the complex. • The monument represents the synthesis of Islamic architectural principles with local Indian craftsmanship and decorative traditions.',
    
    'sites.hawaMahal.description': 'The Hawa Mahal, or Palace of Winds, represents one of Rajasthan\'s most iconic architectural achievements and Jaipur\'s cultural identity. • Built in 1799 by Maharaja Sawai Pratap Singh and designed by architect Lal Chand Ustad in the distinctive shape of Lord Krishna\'s crown. • The palace features an extraordinary facade with 953 small windows called jharokhas, each decorated with intricate latticework that creates mesmerizing geometric patterns. • These windows served a dual purpose - allowing royal women to observe street festivals and processions while maintaining purdah (seclusion) as per royal customs. • The unique honeycomb structure creates an ingenious natural air conditioning system, with cool breezes flowing through the numerous windows and internal passages. • Constructed using red and pink sandstone, the palace showcases quintessential Rajputana architecture blending Hindu Rajput and Islamic Mughal design elements. • Remarkably, the palace has no conventional foundation and stands entirely on a curved base structure, demonstrating exceptional medieval engineering skills. • The five-story structure rises like a delicate screen with each floor offering spectacular panoramic views of Jaipur\'s bustling bazaars, City Palace, and Jantar Mantar. • The palace embodies the Pink City\'s architectural philosophy of harmonizing functionality with aesthetic beauty, making it a UNESCO World Heritage component.',
    
    'sites.gatewayOfIndia.description': 'The Gateway of India stands as Mumbai\'s most iconic landmark and a testament to India\'s colonial and post-independence history. • Built between 1911-1924 to commemorate the visit of King George V and Queen Mary to Bombay (now Mumbai) in December 1911. • Designed by Scottish architect George Wittet in the distinctive Indo-Saracenic architectural style, blending Islamic arches with Hindu and European decorative elements. • The 26-meter tall structure is constructed from yellow basalt stone sourced locally and reinforced concrete, ensuring durability against Mumbai\'s monsoon climate. • Features a central arch 15 meters high flanked by smaller arches, with four turrets and intricate stone lattice work showcasing Indo-Islamic craftsmanship. • Served as the ceremonial entrance point to India for British Viceroys, governors, and other colonial dignitaries arriving by steamship. • Historically significant as the departure point for the last British regiment, the Somerset Light Infantry, on February 28, 1948, symbolically ending British rule in India. • Today functions as the main jetty for ferries to Elephanta Caves, Mandwa, and other coastal destinations in Mumbai harbor. • The surrounding plaza hosts thousands of daily visitors, street photographers, vendors, and cultural events, making it Mumbai\'s vibrant social and tourist hub overlooking the Arabian Sea.',
    
    'sites.konarkTemple.description': 'The Konark Sun Temple represents the pinnacle of Odishan architecture and one of India\'s most magnificent temple complexes. • Built between 1238-1250 CE by King Narasimhadeva I of the Eastern Ganga Dynasty to honor Surya, the Sun God, and celebrate military victories. • Conceived as a colossal stone chariot with 24 elaborately carved wheels, each 10 feet in diameter, pulled by seven spirited horses representing the days of the week. • Each wheel functions as an accurate sundial, with spokes and decorative details precisely positioned to cast shadows indicating time throughout the day. • Originally stood 200 feet tall before the main sanctum collapsed, while the audience hall (jagamohana) still rises majestically at 128 feet. • Constructed entirely from khondalite stone using advanced Kalinga architectural techniques without any binding material, showcasing exceptional medieval engineering. • Features over 2,000 exquisitely carved elephants, lions, horses, and human figures depicting daily life, celestial beings, and mythological scenes. • The temple walls display intricate sculptures representing various aspects of life, including music, dance, and love, reflecting the holistic worldview of ancient Odisha. • UNESCO World Heritage Site since 1984, representing outstanding universal value of Indian temple architecture and sculptural artistry. • Known as the \'Black Pagoda\' by European sailors who used it as a navigation landmark due to its dark appearance from the sea.',
    
    'sites.brihadeeshwaraTemple.description': 'The Brihadeeshwara Temple stands as the supreme achievement of Chola dynasty architecture and Tamil cultural heritage. • Built between 1003-1010 CE by the great Chola emperor Raja Raja Chola I, representing the golden age of South Indian temple architecture. • The temple\'s magnificent vimana (tower) rises 216 feet high, making it one of the tallest temple towers in the world and visible from miles away. • Constructed entirely from granite stones, some weighing up to 80 tons, sourced from quarries over 50 miles away using ingenious medieval transportation methods. • The temple\'s unique design ensures that its shadow never falls on the ground at noon throughout the year due to precise astronomical calculations. • The massive kalasam (capstone) at the apex weighs 80 tons and was raised using a 4-mile long inclined plane, demonstrating extraordinary engineering prowess. • Interior walls feature some of the finest Chola period frescoes depicting scenes from Hindu mythology, court life, and celestial dancers. • The temple complex includes a massive Nandi statue carved from a single granite block, measuring 13 feet long and 16 feet high. • Built without any binding material using sophisticated interlocking stone techniques that have withstood centuries of earthquakes and weather. • UNESCO World Heritage Site as part of the Great Living Chola Temples, representing outstanding value of Dravidian architecture and living Hindu traditions.',
    
    'sites.hampi.description': 'Hampi represents one of the world\'s most fascinating archaeological sites and the magnificent ruins of the Vijayanagara Empire\'s capital. • Founded in 1336 CE by Harihara I and Bukka Raya I, Hampi grew to become the largest and most prosperous city in medieval India, rivaling Rome and Paris. • Spread across 4,100 hectares along the Tungabhadra River, the site contains over 1,600 surviving monuments including temples, palaces, markets, and fortifications. • The Virupaksha Temple, dedicated to Lord Shiva, remains an active place of worship after 700 years, showcasing continuous religious traditions. • The iconic Stone Chariot in Vittala Temple complex demonstrates exceptional Vijayanagara craftsmanship with its intricate musical pillars that produce melodious sounds. • Royal enclosures feature Indo-Islamic architectural fusion, including the Queen\'s Bath, Lotus Mahal, and Elephant Stables reflecting cultural synthesis. • Ancient bazaars and markets reveal sophisticated trade networks dealing in precious stones, spices, textiles, and horses from across Asia and Africa. • The landscape features surreal boulder formations, ancient Deccan plateau geology, and sophisticated water management systems including stepped tanks and canals. • Destroyed in 1565 CE after the devastating Battle of Talikota when Deccan Sultanates defeated the Vijayanagara forces. • UNESCO World Heritage Site since 1986, recognized for its outstanding universal value representing medieval South Indian civilization and unique boulder landscape.',
    
    'sites.elloraCaves.description': 'The Ellora Caves stand as an extraordinary testament to India\'s religious harmony and artistic achievement through 34 monasteries and temples carved from solid rock. • Created between 600-1000 CE by successive dynasties including Chalukyas, Rashtrakutas, and Yadavas, representing four centuries of continuous artistic evolution. • The complex uniquely houses Buddhist (caves 1-12), Hindu (caves 13-29), and Jain (caves 30-34) monuments in a single location, showcasing India\'s pluralistic spiritual traditions. • Cave 16, the magnificent Kailash Temple, represents the world\'s largest single monolithic rock excavation, carved from top to bottom removing over 200,000 tons of solid rock. • The Kailash Temple replicates Mount Kailash, Lord Shiva\'s abode, featuring intricate sculptures of Hindu mythology, celestial beings, and epic narratives from Ramayana and Mahabharata. • Buddhist caves include elaborate monasteries with prayer halls, living quarters, and the three-story Cave 12 known as \'Tin Thal\' showcasing early Buddhist art and architecture. • Jain caves demonstrate the religion\'s principles through detailed sculptures of Tirthankaras, elaborate ceiling carvings, and architectural elements reflecting Jain cosmology. • Advanced rock-cutting techniques employed sophisticated tools, precise measurements, and engineering skills to create multi-story structures within solid basalt cliffs. • The artistic styles showcase evolution from early Buddhist simplicity to elaborate Hindu baroque and refined Jain aesthetics over four centuries. • UNESCO World Heritage Site since 1983, representing outstanding universal value of Indian rock-cut architecture and religious tolerance.',
    
    // Footer
    'footer.about': 'This website was made for SIH 2025 by the students of SSN College of Engineering',
    'footer.contact': 'Contact: santa291006@gmail.com or jeevansaiv2007@gmail.com',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.back': 'Back',
    'common.search': 'Search',
    'common.feedback': 'Feedback',
    'common.arNotSupported': 'AR is only available on mobile devices with camera support',
  },
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.explore': 'अन्वेषण',
    
    // Home page
    'home.title': 'भारत की सांस्कृतिक विरासत की खोज करें',
    'home.subtitle': 'इमर्सिव 3डी अन्वेषण के माध्यम से भारत के स्थापत्य चमत्कारों की भव्यता का अनुभव करें। समय की यात्रा करें और हमारी सांस्कृतिक विरासत की भव्यता को देखें।',
    'home.exploreAR': 'अन्वेषण',
    'home.360Tours': '360° वर्चुअल टूर',
    'home.360ToursDesc': 'विस्तृत ऐतिहासिक वर्णन के साथ भारत की सबसे प्रतिष्ठित विरासत स्थलों के पैनोरमिक दृश्यों में खुद को डुबो दें।',
    'home.3DModels': 'इंटरैक्टिव 3डी मॉडल',
    'home.3DModelsDesc': 'ज़ूम, रोटेट और स्थापत्य विवरणों की जांच करने की क्षमता के साथ विस्तृत 3डी पुनर्निर्माण का अन्वेषण करें।',
    'home.historicalContext': 'समृद्ध ऐतिहासिक संदर्भ',
    'home.historicalContextDesc': 'कई भाषाओं में एआई-संचालित आवाज़ वर्णन के साथ आकर्षक कहानियाँ और ऐतिहासिक तथ्य जानें।',
    
    // Explore page
    'explore.title': 'विरासत स्थल',
    'explore.subtitle': 'अपनी विरासत यात्रा चुनें',
    'explore.description': 'अपना इमर्सिव 3डी अन्वेषण अनुभv शुरू करने के लिए एक विरासत स्थल चुनें',
    'explore.searchPlaceholder': 'विरासत स्थल खोजें...',
    'explore.viewIn3D': '3डी में अन्वेषण करें',
    'explore.viewInAR': 'एआर में देखें',
    'explore.enhancedExperience': 'उन्नत अनुभव',
    'explore.enhancedDesc': 'प्रत्येक विरासत स्थल में विस्तृत ऐतिहासिक जानकारी, आकर्षक तथ्य और एआई-संचालित आवाज़ वर्णन शामिल है।',
    
    // Site details
    'site.facts': 'त्वरित तथ्य',
    'site.listen': 'ऑडियो गाइड सुनें',
    'site.stopAudio': 'ऑडियो बंद करें',
    'site.location': 'स्थान विवरण',
    'site.period': 'काल',
    'site.historicalOverview': 'ऐतिहासिक अवलोकन',
    'site.quickFacts': 'त्वरित तथ्य',
    'site.locationDetails': 'स्थान विवरण',
    'site.exploreMore': 'और साइटें देखें',
    'site.viewOnMap': 'गूगल मैप्स पर देखें',
    'site.fullscreen': 'फुलस्क्रीन',
    'site.exitFullscreen': 'फुलस्क्रीन से बाहर निकलें',
    
    // Heritage site titles in Hindi
    'sites.tajMahal.title': 'ताज महल',
    'sites.redFort.title': 'लाल किला', 
    'sites.qutubMinar.title': 'कुतुब मीनार',
    'sites.hawaMahal.title': 'हवा महल',
    'sites.gatewayOfIndia.title': 'गेटवे ऑफ इंडिया',
    'sites.konarkTemple.title': 'कोणार्क सूर्य मंदिर',
    'sites.brihadeeshwaraTemple.title': 'बृहदेश्वर मंदिर',
    'sites.hampi.title': 'हम्पी',
    'sites.elloraCaves.title': 'एलोरा की गुफाएं',
    
    // Heritage site descriptions in Hindi
    'sites.tajMahal.description': 'ताज महल दुनिया की सबसे शानदार स्थापत्य उपलब्धियों में से एक है और शाश्वत प्रेम का प्रतीक है। • मुगल सम्राट शाहजहां द्वारा 1632-1653 ईस्वी के बीच अपनी प्रिय पत्नी मुमताज महल की स्मृति में बनवाया गया, जिनकी प्रसव के दौरान मृत्यु हो गई थी। • इस संरचना में फारसी, इस्लामी, तुर्की और भारतीय स्थापत्य तत्वों का संयोजन है, जो एक अनूठी इंडो-इस्लामिक शैली बनाती है। • मुख्य गुंबद सफेद संगमरमर से बना है और 35 मीटर ऊंचा है, जो चार छोटे गुंबदों और चार 40 मीटर ऊंची मीनारों से घिरा हुआ है। • संगमरमर दिन भर रंग बदलता रहता है - भोर में गुलाबी, दिन में दूधिया सफेद, और चांदनी में सुनहरा दिखाई देता है। • निर्माण सामग्री के परिवहन के लिए 1,000 से अधिक हाथियों का उपयोग किया गया और 20,000 कारीगरों ने इसके निर्माण पर काम किया। • अंदरूनी हिस्से में पीट्रा ड्यूरा नामक कीमती पत्थर की जड़ाई का काम है। • परिसर में एक मस्जिद, अतिथि गृह और खूबसूरत मुगल बगीचे हैं। • यूनेस्को ने 1983 में इसे विश्व धरोहर स्थल घोषित किया।',
    'sites.redFort.description': 'लाल किला, हिंदी में लाल किला के नाम से जाना जाता है, मुगल वास्तुकला और शक्ति के शिखर का प्रतिनिधित्व करता है। सम्राट शाहजहां द्वारा निर्मित, यह विशाल किला परिसर लगभग 200 वर्षों तक मुगल सम्राटों का मुख्य निवास था।',
    'sites.qutubMinar.description': 'कुतुब मीनार प्रारंभिक इंडो-इस्लामिक वास्तुकला का एक शानदार उदाहरण है और दुनिया की सबसे ऊंची ईंट की मीनार है। कुतुब-उद-दीन ऐबक द्वारा निर्मित और बाद में उनके उत्तराधिकारी इल्तुतमिश द्वारा पूरा किया गया।',
    'sites.hawaMahal.description': 'हवा महल, या पवन महल, जयपुर की समृद्ध विरासत का एक स्थापत्य चमत्कार और प्रतीक है। महाराजा सवाई प्रताप सिंह द्वारा निर्मित, यह पांच मंजिला महल भगवान कृष्ण के मुकुट के रूप में डिजाइन किया गया था।',
    'sites.gatewayOfIndia.description': 'गेटवे ऑफ इंडिया मुंबई के वाटरफ्रंट पर राजसी रूप से खड़ा है, जो शहर के प्रतीक और ब्रिटिश औपनिवेशिक इतिहास के स्मारक दोनों के रूप में कार्य करता है।',
    'sites.konarkTemple.description': 'कोणार्क सूर्य मंदिर, जिसे काला पैगोडा भी कहा जाता है, उड़िया वास्तुकला की एक कृति और भारत के सबसे प्रसिद्ध स्मारकों में से एक है।',
    'sites.brihadeeshwaraTemple.description': 'बृहदेश्वर मंदिर, जिसे राजराजेश्वरम भी कहा जाता है, चोल वास्तुकला और तमिल विरासत का मुकुट मणि है।',
    'sites.hampi.description': 'हम्पी, शक्तिशाली विजयनगर साम्राज्य की पूर्व राजधानी, एक असाधारण पुरातत्व स्थल है जो मध्यकालीन दक्षिण भारत के सबसे शक्तिशाली राज्य की कहानी कहती है।',
    'sites.elloraCaves.description': 'एलोरा की गुफाएं भारत की सबसे उल्लेखनीय पुरातत्व स्थलों में से एक का प्रतिनिधित्व करती हैं, जो चरणांद्री पहाड़ियों में सीधे उत्कीर्णित 34 मठों और मंदिरों के माध्यम से धार्मिक सद्भाव को प्रदर्शित करती हैं।',
    
    // Footer
    'footer.about': 'यह वेबसाइट एसएसएन कॉलेज ऑफ इंजीनियरिंग के छात्रों द्वारा SIH 2025 के लिए बनाई गई थी',
    'footer.contact': 'संपर्क: santa291006@gmail.com या jeevansaiv2007@gmail.com',
    
    // Common
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'एक त्रुटि हुई',
    'common.back': 'वापस',
    'common.search': 'खोज',
    'common.feedback': 'प्रतिक्रिया',
    'common.arNotSupported': 'एआर केवल कैमरा सपोर्ट वाले मोबाइल डिवाइस पर उपलब्ध है',
  },
  ta: {
    // Navigation
    'nav.home': 'முகப்பு',
    'nav.explore': 'ஆராய்க',
    
    // Home page
    'home.title': 'இந்தியாவின் கலாச்சார பாரம்பரியத்தை கண்டறியுங்கள்',
    'home.subtitle': 'அமுக்தமான 3டி ஆய்வின் மூலம் இந்தியாவின் கட்டிடக்கலை அற்புதங்களின் மகத்துவத்தை அனுபவிக்கவும். காலத்தின் வழியாக பயணம் செய்து எங்கள் கலாச்சார பாரம்பரியத்தின் மகத்துவத்தை காணுங்கள்.',
    'home.exploreAR': 'ஆராயுங்கள்',
    'home.360Tours': '360° மெய்நிகர் சுற்றுலாக்கள்',
    'home.360ToursDesc': 'விரிவான வரலாற்று விவரணையுடன் இந்தியாவின் மிக சின்னமான பாரம்பரிய தளங்களின் பனோரமிக் காட்சிகளில் உங்களை மூழ்கடிக்கவும்.',
    'home.3DModels': 'ஊடாடும் 3டி மாதிரிகள்',
    'home.3DModelsDesc': 'சூம், சுழற்று மற்றும் கட்டிடக்கலை விவரங்களை ஆய்வு செய்யும் திறனுடன் விரிவான 3டி மறுகட்டமைப்புகளை ஆராயுங்கள்.',
    'home.historicalContext': 'செறிவான வரலாற்று சூழல்',
    'home.historicalContextDesc': 'பல மொழிகளில் AI-இயக்கப்படும் குரல் விவரணையுடன் கவர்ச்சிகரமான கதைகள் மற்றும் வரலாற்று உண்மைகளை அறியுங்கள்.',
    
    // Explore page
    'explore.title': 'பாரம்பரிய இடங்கள்',
    'explore.subtitle': 'உங்கள் பாரம்பரிய பயணத்தை தேர்வு செய்யுங்கள்',
    'explore.description': 'உங்கள் அமுக்தமான 3டி ஆய்வு அனுபவத்தை தொடங்க ஒரு பாரம்பரிய தளத்தை தேர்வு செய்யுங்கள்',
    'explore.searchPlaceholder': 'பாரம்பரிய இடங்களை தேடுங்கள்...',
    'explore.viewIn3D': '3டியில் ஆராயுங்கள்',
    'explore.viewInAR': 'AR இல் பார்க்கவும்',
    'explore.enhancedExperience': 'மேம்படுத்தப்பட்ட அனுபவம்',
    'explore.enhancedDesc': 'ஒவ்வொரு பாரம்பரிய தளமும் விரிவான வரலாற்று தகவல், கவர்ச்சிகரமான உண்மைகள் மற்றும் AI-இயக்கப்படும் குரல் விவரணையை உள்ளடக்கியது.',
    
    // Site details
    'site.facts': 'விரைவான உண்மைகள்',
    'site.listen': 'ஆடியோ வழிகாட்டியை கேளுங்கள்',
    'site.location': 'இட விவரங்கள்',
    'site.period': 'காலம்',
    'site.historicalOverview': 'வரலாற்று மேலோட்டம்',
    'site.quickFacts': 'விரைவான உண்மைகள்',
    'site.locationDetails': 'இட விவரங்கள்',
    'site.exploreMore': 'மேலும் இடங்களை ஆராயுங்கள்',
    'site.viewOnMap': 'Google வரைபடத்தில் பார்க்கவும்',
    'site.fullscreen': 'முழுத்திரை',
    'site.exitFullscreen': 'முழுத்திரையில் இருந்து வெளியேறு',
    
    // Footer
    'footer.about': 'இந்த வலைத்தளம் SSN கல்லூரி பொறியியல் மாணவர்களால் SIH 2025 க்காக உருவாக்கப்பட்டது',
    'footer.contact': 'தொடர்பு: santa291006@gmail.com அல்லது jeevansaiv2007@gmail.com',
    
    // Common
    'common.loading': 'ஏற்றுகிறது...',
    'common.error': 'ஒரு பிழை ஏற்பட்டது',
    'common.back': 'பின்னோக்கி',
    'common.search': 'தேடல்',
    'common.feedback': 'கருத்து',
    'common.arNotSupported': 'AR கேமரா ஆதரவுடன் மொபைல் சாதனங்களில் மட்டுமே கிடைக்கும்',
  },
  or: {
    // Navigation
    'nav.home': 'ଘର',
    'nav.explore': 'ଅନ୍ବେଷଣ',
    
    // Home page
    'home.title': 'ଭାରତର ସାଂସ୍କୃତିକ ଐତିହ୍ୟ ଆବିଷ୍କାର କରନ୍ତୁ',
    'home.subtitle': 'ଇମର୍ସିଭ 3D ଅନ୍ବେଷଣ ମାଧ୍ୟମରେ ଭାରତର ସ୍ଥାପତ୍ୟ ଚମତ୍କାରର ମହିମା ଅନୁଭବ କରନ୍ତୁ। ସମୟର ଯାତ୍ରା କରନ୍ତୁ ଏବଂ ଆମର ସାଂସ୍କୃତିକ ଐତିହ୍ୟର ମହିମା ଦେଖନ୍ତୁ।',
    'home.exploreAR': 'ଅନ୍ବେଷଣ',
    'home.360Tours': '360° ଭର୍ଚୁଆଲ ଟୁର',
    'home.360ToursDesc': 'ବିସ୍ତୃତ ଐତିହାସିକ ବର୍ଣ୍ଣନା ସହିତ ଭାରତର ସବୁଠାରୁ ପ୍ରତିଷ୍ଠିତ ଐତିହ୍ୟ ସ୍ଥଳର ପାନୋରାମିକ ଦୃଶ୍ୟରେ ନିଜକୁ ନିମଗ୍ନ କରନ୍ତୁ।',
    'home.3DModels': 'ଇଣ୍ଟରାକ୍ଟିଭ 3D ମଡେଲ',
    'home.3DModelsDesc': 'ଜୁମ, ଘୂର୍ଣ୍ଣନ ଏବଂ ସ୍ଥାପତ୍ୟ ବିବରଣୀ ପରୀକ୍ଷା କରିବାର କ୍ଷମତା ସହିତ ବିସ୍ତୃତ 3D ପୁନର୍ନିର୍ମାଣ ଅନ୍ବେଷଣ କରନ୍ତୁ।',
    'home.historicalContext': 'ସମୃଦ୍ଧ ଐତିହାସିକ ପ୍ରସଙ୍ଗ',
    'home.historicalContextDesc': 'ଏକାଧିକ ଭାଷାରେ AI-ଚାଳିତ ସ୍ୱର ବର୍ଣ୍ଣନା ସହିତ ଆକର୍ଷଣୀୟ କାହାଣୀ ଏବଂ ଐତିହାସିକ ତଥ୍ୟ ଜାଣନ୍ତୁ।',
    
    // Explore page
    'explore.title': 'ଐତିହ୍ୟ ସ୍ଥଳ',
    'explore.subtitle': 'ଆପଣଙ୍କର ଐତିହ୍ୟ ଯାତ୍ରା ବାଛନ୍ତୁ',
    'explore.description': 'ଆପଣଙ୍କର ଇମର୍ସିଭ 3D ଅନ୍ବେଷଣ ଅଭିଜ୍ଞତା ଆରମ୍ଭ କରିବାକୁ ଏକ ଐତିହ୍ୟ ସ୍ଥଳ ବାଛନ୍ତୁ',
    'explore.searchPlaceholder': 'ଐତିହ୍ୟ ସ୍ଥଳ ଖୋଜନ୍ତୁ...',
    'explore.viewIn3D': '3Dରେ ଅନ୍ବେଷଣ କରନ୍ତୁ',
    'explore.viewInAR': 'ARରେ ଦେଖନ୍ତୁ',
    'explore.enhancedExperience': 'ଉନ୍ନତ ଅଭିଜ୍ଞତା',
    'explore.enhancedDesc': 'ପ୍ରତ୍ୟେକ ଐତିହ୍ୟ ସ୍ଥଳରେ ବିସ୍ତୃତ ଐତିହାସିକ ସୂଚନା, ଆକର୍ଷଣୀୟ ତଥ୍ୟ ଏବଂ AI-ଚାଳିତ ସ୍ୱର ବର୍ଣ୍ଣନା ଅନ୍ତର୍ଭୁକ୍ତ।',
    
    // Site details
    'site.facts': 'ଦ୍ରୁତ ତଥ୍ୟ',
    'site.listen': 'ଅଡିଓ ଗାଇଡ ଶୁଣନ୍ତୁ',
    'site.location': 'ସ୍ଥାନ ବିବରଣୀ',
    'site.period': 'କାଳ',
    'site.historicalOverview': 'ଐତିହାସିକ ସମୀକ୍ଷା',
    'site.quickFacts': 'ଦ୍ରୁତ ତଥ୍ୟ',
    'site.locationDetails': 'ସ୍ଥାନ ବିବରଣୀ',
    'site.exploreMore': 'ଅଧିକ ସ୍ଥଳ ଅନ୍ବେଷଣ କରନ୍ତୁ',
    'site.viewOnMap': 'ଗୁଗଲ ମ୍ୟାପରେ ଦେଖନ୍ତୁ',
    'site.fullscreen': 'ପୂର୍ଣ୍ଣ ପରଦା',
    'site.exitFullscreen': 'ପୂର୍ଣ୍ଣ ପରଦାରୁ ବାହାରନ୍ତୁ',
    
    // Footer
    'footer.about': 'ଏହି ୱେବସାଇଟ SSN କଲେଜ ଅଫ ଇଞ୍ଜିନିୟରିଂର ଛାତ୍ରମାନଙ୍କ ଦ୍ୱାରା SIH 2025 ପାଇଁ ତିଆରି କରାଯାଇଛି',
    'footer.contact': 'ଯୋଗାଯୋଗ: santa291006@gmail.com କିମ୍ବା jeevansaiv2007@gmail.com',
    
    // Common
    'common.loading': 'ଲୋଡ ହେଉଛି...',
    'common.error': 'ଏକ ତ୍ରୁଟି ଘଟିଛି',
    'common.back': 'ପଛକୁ',
    'common.search': 'ଖୋଜନ୍ତୁ',
    'common.feedback': 'ମତାମତ',
    'common.arNotSupported': 'AR କେବଳ କ୍ୟାମେରା ସାପୋର୍ଟ ସହିତ ମୋବାଇଲ ଡିଭାଇସରେ ଉପଲବ୍ଧ',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
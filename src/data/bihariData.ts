export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  youtubeId: string; // Video ID or index in playlist
  category: 'Folk' | 'Cinema' | 'Radio' | 'Chhath' | 'Classic';
  quote: string;
}

export interface Quote {
  id: number;
  textHindi: string;
  textEnglish: string;
  authorOrSource: string;
  tag: string;
}

export interface MemoryCard {
  id: string;
  title: string;
  titleHindi: string;
  subtitle: string;
  description: string;
  imagePrompt: string;
  tag: string;
  iconName: string;
  soundType: 'chai' | 'dholak' | 'harmonium' | 'whistle' | 'radio' | 'garda';
}

export interface SlangCard {
  id: string;
  phrase: string;
  phraseHindi: string;
  meaning: string;
  example: string;
  audioCategory: 'garda' | 'dholak' | 'harmonium' | 'whistle';
}

export interface RadioChannel {
  id: number;
  freq: string;
  name: string;
  subtitle: string;
  description: string;
  genre: string;
}

export const PLAYLIST_ID = 'PLmZzEd9Tg_lURc7Q1EP7PhYBapMGBiSsR';

export const PLAYLIST_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Jiyo Ho Bihar Ke Lala',
    artist: 'Manoj Tiwari & Sneha Khanwalkar',
    album: 'Gangs of Wasseypur',
    duration: '5:12',
    youtubeId: '7Q3oY3Tz364',
    category: 'Cinema',
    quote: 'Jiyo tu hazar saal! Tani naachi ke, tani gaayi ke...!'
  },
  {
    id: '2',
    title: 'Rinkiya Ke Papa',
    artist: 'Manoj Tiwari',
    album: 'Bhojpuri Hits Retro',
    duration: '4:35',
    youtubeId: '9bZkp7q19f0',
    category: 'Classic',
    quote: 'Chatdeni maar deli khainch ke tamacha, he-he has deli!'
  },
  {
    id: '3',
    title: 'Kaun Disha Mein Leke Chala Re Watohiya',
    artist: 'Jaspal Singh & Hemlata',
    album: 'Nadiya Ke Paar',
    duration: '6:18',
    youtubeId: 'V4yU2y6Jz_Q',
    category: 'Folk',
    quote: 'Thahri thahri si hawa, behte hue jharne...'
  },
  {
    id: '4',
    title: 'Patna Junction Akashvani Special',
    artist: 'Air Patna Archives',
    album: 'Desi Transistor Medley',
    duration: '7:40',
    youtubeId: 'Kz1f5Lg1YvA',
    category: 'Radio',
    quote: 'Ab Akashvani Patna se suniye Aaj Ke Samachar aur Kheti Baari.'
  },
  {
    id: '5',
    title: 'Kelwa Ke Paat Par Ugalen Suruj Dev',
    artist: 'Sharda Sinha',
    album: 'Chhath Mahaparv Songs',
    duration: '8:05',
    youtubeId: 'h8x2B5Z9sMo',
    category: 'Chhath',
    quote: 'Ganga ghat ki pawan dhoop aur Bihari sanskriti ka prateek.'
  },
  {
    id: '6',
    title: 'Ganga Kinare Tora Gaon Ho Sawariya',
    artist: 'Bhojpuri Vintage Gold',
    album: 'Purvanchal Classics',
    duration: '5:45',
    youtubeId: 'e2k2p6Y1z5k',
    category: 'Folk',
    quote: 'Khatiya pe baith ke sattu peena aur Ganga ji ko niharna.'
  },
  {
    id: '7',
    title: 'Lollypop Lagelu',
    artist: 'Pawan Singh',
    album: 'Kamariya Kamaniya',
    duration: '4:10',
    youtubeId: 'mC6k42yG_xQ',
    category: 'Classic',
    quote: 'Jab lagaawelu tu lipistic, hilaawela aara district!'
  },
  {
    id: '8',
    title: 'Bidesiya - Maithili & Magahi Heritage',
    artist: 'Bhikhari Thakur Legacy',
    album: 'Bihari Folk Theater',
    duration: '6:50',
    youtubeId: 'u4O528X_K7s',
    category: 'Folk',
    quote: 'Mati ke khushboo aur Bhikhari Thakur ke amar bol.'
  }
];

export const NOSTALGIC_QUOTES: Quote[] = [
  {
    id: 1,
    textHindi: "बाबू, UPSC क्लियर होबी तबहि बियाह के बात होइबा!",
    textEnglish: "Babu, focus on your dreams! Clear the competitive exams first!",
    authorOrSource: "Ghar Ke Siyan (Village Elders)",
    tag: "Aspiration & Pride"
  },
  {
    id: 2,
    textHindi: "सुबह की गरमा-गरम लिट्टी चोखा और सरसों का खालिस तेल!",
    textEnglish: "Steaming hot Litti Chokha roasted over cow-dung embers with pure mustard oil.",
    authorOrSource: "Bihari Swad (Culinary Soul)",
    tag: "Taste of Home"
  },
  {
    id: 3,
    textHindi: "पटना जंक्शन के प्लेटफॉर्म नंबर 1 पे कुल्हड़ वाली चाय और दैनिक जागरण!",
    textEnglish: "Clay-cup steaming tea at Patna Junction Platform 1 with morning newspaper.",
    authorOrSource: "Railway Station Memories",
    tag: "Travel & Nostalgia"
  },
  {
    id: 4,
    textHindi: "गंगा घाट की शाम, धूप-बत्ती की खुशबू और छठी मइया के पावन गीत...",
    textEnglish: "Dusk at Ganga Ghat, fragrant incense, and the soulful chants of Chhath Puja.",
    authorOrSource: "Divine Spirit of Bihar",
    tag: "Cultural Roots"
  },
  {
    id: 5,
    textHindi: "आकाशवाणी पटना से अब आप खेती-बारी और लोक संगीत का कार्यक्रम सुनिए!",
    textEnglish: "Tune into Akashvani Patna 102.6 MHz for agriculture news and evergreen folk tunes.",
    authorOrSource: "Transistor Radio Days",
    tag: "Retro Airwaves"
  },
  {
    id: 6,
    textHindi: "एक बिहारी, सौ पे भारी! गरदा उड़ा दिए एकदम!",
    textEnglish: "Unstoppable grit, intellect, and unmatched determination. We set the bar high!",
    authorOrSource: "Bihari Swabhimaan",
    tag: "Grit & Glory"
  },
  {
    id: 7,
    textHindi: "गाँव का आँगन, नीम का दातून, पीपल की छाँव और खटिया पे दोपहर की नींद...",
    textEnglish: "Courtyard breeze, neem toothbrush stick, resting under the sacred fig tree shadow.",
    authorOrSource: "Simple Village Life",
    tag: "Peaceful Times"
  }
];

export const MEMORY_VAULT: MemoryCard[] = [
  {
    id: 'litti-chokha',
    title: 'Litti Chokha & Embers',
    titleHindi: 'लिट्टी चोखा और उपले की आग',
    subtitle: 'The Soul Food of Bihar',
    description: 'Whole wheat dough balls stuffed with spiced Sattu (roasted gram flour), baked on authentic goitha (cow-dung cake) fires, dipped in ghee, served with smoky roasted eggplant-tomato chokha.',
    imagePrompt: 'Traditional Bihari Litti Chokha served in brass thali with ghee bowl and green chillies',
    tag: 'Culinary Masterpiece',
    iconName: 'Flame',
    soundType: 'chai'
  },
  {
    id: 'transistor-radio',
    title: 'Akashvani Murphy Radio',
    titleHindi: 'आकाशवाणी पटना मर्फ़ी रेडियो',
    subtitle: 'Voice of Every Household',
    description: 'The iconic wooden cabinet radio placed in the aangan (courtyard). Farmers and students gathered every morning for cricket commentary, news, and Lok Sangeet.',
    imagePrompt: 'Vintage Murphy radio receiver with glowing dial and brass volume knob',
    tag: 'Sonic Nostalgia',
    iconName: 'Radio',
    soundType: 'radio'
  },
  {
    id: 'patna-junction',
    title: 'Patna Junction Clock & Tea',
    titleHindi: 'पटना जंक्शन और कुल्हड़ चाय',
    subtitle: 'Gateway to Dreams',
    description: 'The monumental clock tower at Patna Junction, steam engines chugging, coolie chatter, and the aroma of freshly boiled cardamom kulhad chai at 5 AM.',
    imagePrompt: 'Nostalgic retro Patna Junction railway station with train engine and kulhad tea stall',
    tag: 'Railways & Journeys',
    iconName: 'TrainTrack',
    soundType: 'whistle'
  },
  {
    id: 'bihari-gamchha',
    title: 'Red-Checkered Gamchha',
    titleHindi: 'लाल छपेदार गमछा',
    subtitle: 'The Multi-Tool Garment',
    description: 'Worn proudly over the shoulder. Used as a sunshade, towel, napkin, turban, makeshift bag, and iconic style statement of every proud Bihari.',
    imagePrompt: 'Red and white checkered traditional Bihari Gamchha cloth gracefully draped',
    tag: 'Cultural Symbol',
    iconName: 'Shirt',
    soundType: 'garda'
  },
  {
    id: 'sattu-sharbat',
    title: 'Desi Sattu Energy Drink',
    titleHindi: 'देसी सत्तू का शर्बत',
    subtitle: 'Nature’s High-Protein Superfood',
    description: 'Roasted chana powder mixed with cold water, roasted cumin (bhuna jeera), rock salt, green chillies, finely chopped onions, and lemon juice. Pure natural energy!',
    imagePrompt: 'Glass of spiced Sattu Sharbat with mint leaf and lemon wedge on wooden table',
    tag: 'Health & Refreshment',
    iconName: 'CupSoda',
    soundType: 'chai'
  },
  {
    id: 'madhubani-art',
    title: 'Mithila & Madhubani Art',
    titleHindi: 'मिथिला और मधुबनी चित्रकला',
    subtitle: '3000-Year Ancient Legacy',
    description: 'Intricate folk paintings made with twig pens, fingers, and natural mineral dyes depicting fish, peacocks, lotus, and cosmic weddings on mud-plastered walls.',
    imagePrompt: 'Authentic Madhubani Mithila painting with peacock and floral motifs in vibrant natural dyes',
    tag: 'Artistic Heritage',
    iconName: 'Palette',
    soundType: 'harmonium'
  },
  {
    id: 'single-screen-talkies',
    title: 'Veena & Mona Talkies',
    titleHindi: 'सिंगल स्क्रीन टॉकीज - वीणा और मोना',
    subtitle: 'Cinema Era of Whistles & Claps',
    description: 'Balanched paper tickets, wooden balcony chairs, loud ceiling fans, samosa in butter paper, and wild whistles whenever the hero stepped onto the silver screen.',
    imagePrompt: '1980s retro single screen cinema hall theatre with hand painted movie poster banner',
    tag: 'Retro Cinema',
    iconName: 'Film',
    soundType: 'dholak'
  },
  {
    id: 'ambassador-car',
    title: 'White Ambassador with Lal Batti',
    titleHindi: 'सफ़ेद एंबेसडर गाड़ी',
    subtitle: 'Symbol of Power & Prestige',
    description: 'The white Hindustan Ambassador car parked outside the Secretariat or DM bungalow with red beacon light, white curtained windows, and plush spring seats.',
    imagePrompt: 'Vintage white Ambassador car parked in front of grand colonial Bihar secretariat building',
    tag: 'Administrative Era',
    iconName: 'Car',
    soundType: 'whistle'
  }
];

export const BIHARI_SLANG: SlangCard[] = [
  {
    id: 's1',
    phrase: 'Garda Uda Diye!',
    phraseHindi: 'गरदा उड़ा दिए!',
    meaning: 'Smashed it! Outstanding performance beyond expectations!',
    example: 'Exam mein poora paper top karke garda uda diye babu!',
    audioCategory: 'garda'
  },
  {
    id: 's2',
    phrase: 'Ka Ho? Kya Haal Chaal?',
    phraseHindi: 'का हो? क्या हाल चाल?',
    meaning: 'What’s up my friend? How are things going with you?',
    example: 'Ka ho lala! Kahan chale itni subah-subah?',
    audioCategory: 'harmonium'
  },
  {
    id: 's3',
    phrase: 'Ek Bihari, Sau Pe Bhari!',
    phraseHindi: 'एक बिहारी, सौ पे भारी!',
    meaning: 'One Bihari alone is equal to a hundred! Sheer resilience.',
    example: 'Jab zid pe aa jayein, toh pahad bhi kaat ke rasta bana de!',
    audioCategory: 'dholak'
  },
  {
    id: 's4',
    phrase: 'Tani Khawkh Garam Chai Liyo!',
    phraseHindi: 'तनि खौख गरम चाय लियौ!',
    meaning: 'Bring a piping hot boiling cup of ginger cardamom tea!',
    example: 'Baarish ka mausam ba, tani khawkh garam chai pilao station pe.',
    audioCategory: 'whistle'
  },
  {
    id: 's5',
    phrase: 'Arey Dhat Tere Ki!',
    phraseHindi: 'अरे धत तेरे की!',
    meaning: 'Oh darn it! (Classic expression of mild annoyance or surprise)',
    example: 'Arey dhat tere ki, train chhoot gayi 5 minute se!',
    audioCategory: 'harmonium'
  },
  {
    id: 's6',
    phrase: 'Tension Nahi Lene Ka, Rangbaz Hain Hum!',
    phraseHindi: 'टेंशन नहीं लेने का, रंगबाज़ हैं हम!',
    meaning: 'No stress at all, we handle everything with flair and courage.',
    example: 'Koi kitno roke, apan mehnat se aage badhenge!',
    audioCategory: 'garda'
  }
];

export const RADIO_CHANNELS: RadioChannel[] = [
  {
    id: 1,
    freq: '102.6 MHz',
    name: 'Akashvani Patna Primetime',
    subtitle: 'News, Agriculture & Classic Folk',
    description: 'Broadcasting live from Bihar. Morning Raga, krishi samachar, and timeless Maithili-Bhojpuri-Magahi melodies.',
    genre: 'Classic Radio'
  },
  {
    id: 2,
    freq: '98.4 MHz',
    name: 'Purvanchal Retro Beats',
    subtitle: 'Golden Era 70s-90s Cinema',
    description: 'Featuring Manoj Tiwari, Sharda Sinha, Bhikhari Thakur, and timeless Bollywood-Bhojpuri crossover hits.',
    genre: 'Retro Cinema'
  },
  {
    id: 3,
    freq: '105.1 MHz',
    name: 'Ganga Ghat Chhath Special',
    subtitle: 'Spiritual Chants & Holy Melodies',
    description: 'Sacred Chhath Puja geets, Ganga aarti recordings, and soulful dholak-harmonium devotional kirtans.',
    genre: 'Devotional & Spiritual'
  },
  {
    id: 4,
    freq: '91.2 MHz',
    name: 'Bihari Baithak & Shayari',
    subtitle: 'Kissa Khazana & Courtyard Stories',
    description: 'Poetry, humorous rural anecdotes, IAS interview preparation tips, and nostalgia conversations.',
    genre: 'Storytelling & Kissa'
  }
];

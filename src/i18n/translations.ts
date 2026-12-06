export type Language = 'de' | 'en';

export const TRANSLATIONS = {
  de: {
    appTitle: 'Sonnental Hof',
    subtitle: 'Gemütliches 2D-Pixel-Bauernhofspiel',
    continueFarm: 'Hof fortsetzen',
    startFarm: 'Spiel starten',
    startFarmWith: 'Neuen Hof mit {pet} starten',
    randomAvatar: 'Zufalls-Avatar',
    options: 'Optionen',
    optionsTitle: 'Optionen & Einstellungen',
    optionsSubtitle: 'Auflösung, ruhige MIDI-Hintergrundmusik, Tastatur-Shortcuts & lokaler Spielstand',
    displayAndGraphics: 'Auflösung & Grafik',
    soundAndMusic: 'Sound & Musik',
    keyboardShortcuts: 'Tastatur-Shortcuts',
    saveAndDesktop: 'Speicherstand',
    info: 'Info',
    resolutionHeading: 'Render-Auflösung (Pixel-Art-Skalierung)',
    resolutionDesc: 'Wähle die interne Pixel-Canvas-Auflösung passend zu deinem Monitor (Windows 10/11 oder CachyOS).',
    graphicsQuality: 'Grafik-Qualität (Licht, Schatten & Details)',
    graphicsQualityDesc: 'Wähle zwischen dem ressourcenschonenden Klassik-Modus oder dem erweiterten Grafik-Profil mit Echtzeit-Schatten und Effekten.',
    qualityStandard: 'Standard (Klassisch)',
    qualityStandardDesc: 'Ohne dynamische Schatten, Nacht-Lichtmaske & Zusatzpartikel — maximal ressourcenschonend.',
    qualityHigh: 'Hoch (Empfohlen)',
    qualityHighDesc: 'Echtzeit-Bodenschatten, weiche Bodenübergänge, Nacht-Lichtkegel, Wind- & Aktions-Partikel.',
    languageHeading: 'Sprache / Language',
    languageDesc: 'Wähle deine bevorzugte Sprache für die Menüs und Benutzeroberfläche.',
    langDe: 'Deutsch',
    langEn: 'English (US)',
    displayHelpers: 'Anzeige-Hilfen',
    showGrid: 'Rasterlinien auf freigeschalteten Feldern anzeigen',
    showTimers: 'Feld-Info & Restzeit beim Überfahren einblenden',
    soundSliders: 'Lautstärke-Regler',
    muteAll: 'Alles stummschalten',
    masterVol: 'Gesamtlautstärke',
    musicVol: 'Hintergrundmusik (MIDI-Synthesizer)',
    sfxVol: 'Soundeffekte (Ernte, Wasser, Münzen)',
    midiTracksTitle: 'Ruhige MIDI-Titelauswahl ({count} Stücke)',
    musicStart: 'Musik starten',
    musicPause: 'Musik pausieren',
    controlsCustom: 'Tastatur-Shortcuts anpassen',
    controlsDesc: 'Klicke auf eine Taste und drücke die gewünschte neue Taste. Bewegung der Figur: WASD oder Pfeiltasten.',
    defaultRestore: 'Standard wiederherstellen',
    saveGameTitle: 'Lokaler Spielstand (100% Offline)',
    saveGameDesc: 'Dein Spielfortschritt wird automatisch alle 15 Minuten (und beim Beenden) lokal gespeichert. Zusätzlich kannst du jederzeit einen Spielstand unter beliebigem Dateinamen als .json sichern.',
    saveFileName: 'Dateiname zum Speichern (ohne .json)',
    saveFileBtn: 'Savegame speichern (.json)',
    saveQuick: 'Sofort lokal zwischenspeichern',
    saveLoad: 'Anderes Savegame laden (.json)',
    resetFarmTitle: 'Neuen Hof beginnen',
    resetFarmDesc: 'Löscht den aktuellen lokalen Spielstand unwiderruflich.',
    resetBtn: 'Spielstand zurücksetzen',
    confirmResetBtn: 'Ja, neu starten',
    cancel: 'Abbrechen',
    close: 'Schließen',
    developer: 'Entwickler',
    versionNum: 'Versionsnummer',
    newInVersion: 'Neu in {version}:',
    heroIntro: 'Lege Felder im Sonnental an, baue dein <strong>Bauernhaus auf bis zu 4 Etagen</strong> aus, züchte Pflanzen, Pilze und Tiere und ziehe mit der rechten Maustaste frei über die Weltkarte.',
    selectPetLabel: 'Wähle deinen tierischen Hof-Helfer (levelbar):',
    footerInfo: '{version} · Entwickler: {dev} · 11 ruhige MIDI-Stücke · Level 1–249 · 100 % lokal gespeichert',

    // HUD & Common
    gold: 'Gold',
    energy: 'Energie',
    level: 'Stufe',
    exp: 'XP',
    dayLabel: 'Tag',
    timeLabel: 'Zeit',
    seasonLabel: 'Jahreszeit',
    weatherLabel: 'Wetter',
    menu: 'Menü',
    inventory: 'Inventar',
    shop: 'Hof-Laden',
    craft: 'Werkbank',
    house: 'Bauernhaus',
    quests: 'Aufgaben',
    workers: 'Helfer',
    pet: 'Haustier',
    market: 'Markt',
    mine: 'Mine',
    village: 'Dorf',
    almanach: 'Almanach',
    mailbox: 'Post',
    neighbors: 'Nachbarn',
    themePark: 'Freizeitpark',
    settings: 'Einstellungen',
    save: 'Speichern',
    buy: 'Kaufen',
    sell: 'Verkaufen',
    sellAll: 'Alle verkaufen',
    upgrade: 'Ausbauen',
    claim: 'Abholen',
    claimReward: 'Belohnung abholen',
    completed: 'Abgeschlossen',
    locked: 'Gesperrt',
    available: 'Verfügbar',
    inProgress: 'In Arbeit',
    reroll: 'Tauschen',
    ready: 'fertig',
    stepOf: 'Schritt {step} von {total}',
    hide: 'Ausblenden',
    viewAllQuests: 'Alle {count} Quests ansehen',
    activeQuestsCount: 'Aktive Quests ({count})',
    tutorialHeader: 'Hof-Leitfaden (Lvl 1–5)',
    objectiveActive: 'Aufgabe aktiv...',
    coinsReward: '+{coins} Münzen',
    xpReward: '+{xp} XP',
    fertilizerReward: '+{count} Dünger',
    baitReward: '+{count} Profi-Köder',
    qty: 'Anzahl',
    price: 'Preis',
    cost: 'Kosten',
    total: 'Gesamt',
    success: 'Erfolgreich',
    activeOrdersTab: 'Laufende Aufträge',
    milestonesTab: 'Hof-Kapitel ({claimed}/{total})',
    questsModalHeader: 'Hof-Quests & Kapitel',
    questsModalSub: 'Abgeschlossene Aufträge: {completed} · Kapitel: {claimed}/{total}',
    tutorialNoticeTitle: 'Zuerst den Hof-Leitfaden abschließen',
    tutorialNoticeDesc: 'Die laufenden Dorf- und Veredelungs-Aufträge schalten sich direkt nach dem Tutorial (Level 1–5 Leitfaden oben links) frei. Schau solange gerne schon in den Reiter „Hof-Kapitel“!',
    milestonesIntro: '82 Hof-Kapitel begleiten deinen gesamten Weg vom ersten Acker bis zum Groß-Imperium und Level 249. Bereite Kapitel stehen automatisch ganz oben.',
    filterAll: 'Alle ({count})',
    filterReady: 'Bereit ({count})',
    filterOpen: 'Offen ({count})',
    filterLocked: 'Gesperrt ({count})',
    filterDone: 'Erledigt ({count})',

    // Tools
    tools: {
      hand: 'Ernten',
      hoe: 'Acker',
      water: 'Gießen',
      fertilize: 'Dünger',
      plant: 'Säen',
      build: 'Bau',
      move: 'Bewegen',
      remove: 'Räumen',
      fishing: 'Angel',
    },

    // Categories
    categories: {
      crop: 'Saatgut',
      mushroom: 'Pilzsporen',
      tree: 'Obstbaum',
      animal: 'Nutztier',
      decoration: 'Dekoration & Bau',
      fish: 'Fisch',
      artisan: 'Hof-Spezialität',
      meat: 'Frischfleisch (Luxus)',
    },

    // Weather
    weather: {
      sunny: 'Sonnig',
      cloudy: 'Wolkig',
      rainy: 'Regnerisch',
      foggy: 'Nebelig',
      windy: 'Windig',
      stormy: 'Stürmisch',
      frost: 'Frost',
    },

    // Seasons
    seasons: {
      spring: 'Frühling',
      summer: 'Sommer',
      autumn: 'Herbst',
      winter: 'Winter',
    },

    // Modals generic headers & tabs
    inventoryTitle: 'Hof-Inventar & Lager',
    farmShopTitle: 'Sonnental Hof-Laden',
    craftTitle: 'Werkbank & Handwerk',
    houseTitle: 'Bauernhaus & Zimmer',
    questsTitle: 'Tages- & Hof-Aufgaben',
    workersTitle: 'Hof-Helfer & Arbeiter',
    petTitle: 'Haustier-Gefährte',
    marketTitle: 'Marktplatz & Börse',
    mineTitle: 'Kristall- & Erz-Mine',
    villageTitle: 'Dorf & Nachbarschaft',
    almanachTitle: 'Hof-Almanach (Lexikon)',
    mailboxTitle: 'Briefkasten',
    neighborsTitle: 'Nachbarn & Freundschaften',
    themeParkTitle: 'Sonnental Freizeitpark',
    seasonalEventTitle: 'Jahreszeitliches Fest',
    villageBoardTitle: 'Dorf-Schobrand & Aufträge',
    villageBusinessTitle: 'Dorf-Betriebe & Handwerk',
    villageFairTitle: 'Sonnental Erntefest-Prämierung',
    avatarTitle: 'Avatar & Hof-Identität',
    merchantTitle: 'Wanderhändler-Karawane',
  },
  en: {
    appTitle: 'Sonnental Farm',
    subtitle: 'Cozy 2D Pixel Farm Game',
    continueFarm: 'Continue Farm',
    startFarm: 'Start Game',
    startFarmWith: 'Start New Farm with {pet}',
    randomAvatar: 'Random Avatar',
    options: 'Options',
    optionsTitle: 'Options & Settings',
    optionsSubtitle: 'Resolution, calming MIDI background music, keyboard shortcuts & local savegame',
    displayAndGraphics: 'Display & Graphics',
    soundAndMusic: 'Sound & Music',
    keyboardShortcuts: 'Keyboard Shortcuts',
    saveAndDesktop: 'Savegame',
    info: 'Info',
    resolutionHeading: 'Render Resolution (Pixel Art Scaling)',
    resolutionDesc: 'Choose internal pixel canvas resolution matching your monitor (Windows 10/11 or CachyOS).',
    graphicsQuality: 'Graphics Quality (Lighting, Shadows & Details)',
    graphicsQualityDesc: 'Choose between the lightweight classic mode or the advanced graphics profile with real-time shadows and effects.',
    qualityStandard: 'Standard (Classic)',
    qualityStandardDesc: 'Without dynamic shadows, night lighting masks & extra particles — maximum performance.',
    qualityHigh: 'High (Recommended)',
    qualityHighDesc: 'Real-time ground shadows, soft tile transitions, night light cones, wind & action particles.',
    languageHeading: 'Language / Sprache',
    languageDesc: 'Choose your preferred language for menus and user interface.',
    langDe: 'Deutsch',
    langEn: 'English (US)',
    displayHelpers: 'Display Helpers',
    showGrid: 'Show grid lines on unlocked tiles',
    showTimers: 'Show tile info & timer on hover',
    soundSliders: 'Volume Sliders',
    muteAll: 'Mute All',
    masterVol: 'Master Volume',
    musicVol: 'Background Music (MIDI Synth)',
    sfxVol: 'Sound Effects (Harvest, Water, Coins)',
    midiTracksTitle: 'Calming MIDI Track Selection ({count} tracks)',
    musicStart: 'Start Music',
    musicPause: 'Pause Music',
    controlsCustom: 'Customize Keyboard Shortcuts',
    controlsDesc: 'Click a key and press your desired new key. Player movement: WASD or arrow keys.',
    defaultRestore: 'Restore Defaults',
    saveGameTitle: 'Local Savegame (100% Offline)',
    saveGameDesc: 'Your progress is saved locally every 15 minutes and on exit. You can also export your save as a .json file at any time with any custom filename.',
    saveFileName: 'Save filename (without .json)',
    saveFileBtn: 'Save Savegame (.json)',
    saveQuick: 'Quick Save Locally',
    saveLoad: 'Load Other Savegame (.json)',
    resetFarmTitle: 'Start New Farm',
    resetFarmDesc: 'Permanently deletes your current local savegame.',
    resetBtn: 'Reset Farm',
    confirmResetBtn: 'Yes, Restart',
    cancel: 'Cancel',
    close: 'Close',
    developer: 'Developer',
    versionNum: 'Version',
    newInVersion: 'New in {version}:',
    heroIntro: 'Till fields in Sonnental, expand your <strong>farmhouse up to 4 floors</strong>, grow crops, mushrooms and animals, and pan freely across the world map with the right mouse button.',
    selectPetLabel: 'Choose your animal farm helper (levelable):',
    footerInfo: '{version} · Developer: {dev} · 11 calming MIDI tracks · Level 1–249 · 100% local save',

    // HUD & Common
    gold: 'Gold',
    energy: 'Energy',
    level: 'Level',
    exp: 'XP',
    dayLabel: 'Day',
    timeLabel: 'Time',
    seasonLabel: 'Season',
    weatherLabel: 'Weather',
    menu: 'Menu',
    inventory: 'Inventory',
    shop: 'Farm Shop',
    craft: 'Workbench',
    house: 'Farmhouse',
    quests: 'Quests',
    workers: 'Workers',
    pet: 'Pet',
    market: 'Market',
    mine: 'Mine',
    village: 'Village',
    almanach: 'Almanac',
    mailbox: 'Mailbox',
    neighbors: 'Neighbors',
    themePark: 'Theme Park',
    settings: 'Settings',
    save: 'Save',
    buy: 'Buy',
    sell: 'Sell',
    sellAll: 'Sell All',
    upgrade: 'Upgrade',
    claim: 'Claim',
    claimReward: 'Claim Reward',
    completed: 'Completed',
    locked: 'Locked',
    available: 'Available',
    inProgress: 'In Progress',
    reroll: 'Reroll',
    ready: 'ready',
    stepOf: 'Step {step} of {total}',
    hide: 'Hide',
    viewAllQuests: 'View all {count} Quests',
    activeQuestsCount: 'Active Quests ({count})',
    tutorialHeader: 'Farm Guide (Lvl 1–5)',
    objectiveActive: 'Objective in progress...',
    coinsReward: '+{coins} Coins',
    xpReward: '+{xp} XP',
    fertilizerReward: '+{count} Fertilizer',
    baitReward: '+{count} Pro Bait',
    qty: 'Qty',
    price: 'Price',
    cost: 'Cost',
    total: 'Total',
    success: 'Success',
    activeOrdersTab: 'Active Orders',
    milestonesTab: 'Farm Chapters ({claimed}/{total})',
    questsModalHeader: 'Farm Quests & Chapters',
    questsModalSub: 'Completed Orders: {completed} · Chapters: {claimed}/{total}',
    tutorialNoticeTitle: 'Complete the Farm Guide First',
    tutorialNoticeDesc: 'Active village and artisan orders unlock right after the tutorial (Level 1–5 guide top left). Feel free to explore the Farm Chapters tab in the meantime!',
    milestonesIntro: '82 Farm Chapters guide your journey from your very first plot to a grand empire and Level 249. Completed chapters are automatically pinned to the top.',
    filterAll: 'All ({count})',
    filterReady: 'Ready ({count})',
    filterOpen: 'Open ({count})',
    filterLocked: 'Locked ({count})',
    filterDone: 'Done ({count})',

    // Tools
    tools: {
      hand: 'Harvest',
      hoe: 'Hoe',
      water: 'Water',
      fertilize: 'Fertilizer',
      plant: 'Plant',
      build: 'Build',
      move: 'Move',
      remove: 'Remove',
      fishing: 'Fishing',
    },

    // Categories
    categories: {
      crop: 'Crops',
      mushroom: 'Mushroom Spores',
      tree: 'Fruit Tree',
      animal: 'Livestock',
      decoration: 'Decoration & Build',
      fish: 'Fish',
      artisan: 'Artisan Good',
      meat: 'Fresh Meat (Luxury)',
    },

    // Weather
    weather: {
      sunny: 'Sunny',
      cloudy: 'Cloudy',
      rainy: 'Rainy',
      foggy: 'Foggy',
      windy: 'Windy',
      stormy: 'Stormy',
      frost: 'Frost',
    },

    // Seasons
    seasons: {
      spring: 'Spring',
      summer: 'Summer',
      autumn: 'Autumn',
      winter: 'Winter',
    },

    // Modals generic headers & tabs
    inventoryTitle: 'Farm Inventory & Storage',
    farmShopTitle: 'Sonnental Farm Shop',
    craftTitle: 'Workbench & Crafting',
    houseTitle: 'Farmhouse & Rooms',
    questsTitle: 'Daily & Farm Quests',
    workersTitle: 'Farm Workers & Helpers',
    petTitle: 'Pet Companion',
    marketTitle: 'Marketplace & Exchange',
    mineTitle: 'Crystal & Ore Mine',
    villageTitle: 'Village & Neighborhood',
    almanachTitle: 'Farm Almanac (Encyclopedia)',
    mailboxTitle: 'Mailbox',
    neighborsTitle: 'Neighbors & Friendships',
    themeParkTitle: 'Sonnental Theme Park',
    seasonalEventTitle: 'Seasonal Festival',
    villageBoardTitle: 'Village Notice Board & Orders',
    villageBusinessTitle: 'Village Businesses & Craft',
    villageFairTitle: 'Sonnental Harvest Fair Judging',
    avatarTitle: 'Avatar & Farm Identity',
    merchantTitle: 'Traveling Merchant Caravan',
  },
};

// === ITEM TRANSLATIONS (GERMAN -> ENGLISH) ===
export const ITEM_TRANSLATIONS_EN: Record<
  string,
  { name: string; description: string; produceName?: string }
> = {
  radish: {
    name: 'Radish',
    description: 'Crisp red roots. Perfect for quick and reliable harvests.',
    produceName: 'Fresh Radishes',
  },
  wheat: {
    name: 'Golden Wheat',
    description: 'Sturdy golden stalks basking warmly in the summer sun.',
    produceName: 'Wheat Bundle',
  },
  carrot: {
    name: 'Honey Carrot',
    description: 'Sweet orange carrots adored by townspeople and farm animals.',
    produceName: 'Honey Carrots',
  },
  strawberry: {
    name: 'Wild Strawberry',
    description: 'Fragrant sweet berries yielding high profit at the market.',
    produceName: 'Sweet Strawberries',
  },
  corn: {
    name: 'Summer Corn',
    description: 'Towering stalks loaded with plump sweet golden kernels.',
    produceName: 'Corn Cobs',
  },
  sunflower: {
    name: 'Sunflower',
    description: 'Radiant yellow blossoms spreading farm charm and joy.',
    produceName: 'Sunflower Seeds',
  },
  seal_hops: {
    name: 'Royal Hops',
    description: 'Fragrant aromatic hops essential for crisp farm ale.',
    produceName: 'Fine Hops Cones',
  },
  blueberry: {
    name: 'Forest Blueberry',
    description: 'Succulent wild mountain berries bursting with sweet juice.',
    produceName: 'Fresh Blueberries',
  },
  pumpkin: {
    name: 'Giant Pumpkin',
    description: 'Heavy orange autumn pumpkins ideal for creamy pies.',
    produceName: 'Pumpkin Fruit',
  },
  golden_hops: {
    name: 'Golden Hops',
    description: 'Sun-drenched golden hops coveted by master brewers.',
    produceName: 'Noble Hops Cones',
  },
  moon_melon: {
    name: 'Moon Melon',
    description: 'Mystical fruit shimmering faintly under the night starlight.',
    produceName: 'Moon Melon Slices',
  },
  star_saffron: {
    name: 'Star Saffron',
    description: 'The most prized and exquisite spice across the valley.',
    produceName: 'Saffron Threads',
  },
  crystal_lotus: {
    name: 'Crystal Lotus',
    description: 'Ethereal glowing water blossoms gathered from mountain streams.',
    produceName: 'Crystal Lotus Blossom',
  },
  frostberry: {
    name: 'Frostberry',
    description: 'Chilled winter berries encased in natural glistening sugar ice.',
    produceName: 'Frozen Frostberries',
  },
  potato: {
    name: 'Russet Potato',
    description: 'Hearty earthy tubers that form the backbone of rustic meals.',
    produceName: 'Potatoes',
  },
  cucumber: {
    name: 'Garden Cucumber',
    description: 'Cool crisp cucumbers delicious fresh or pickled in jars.',
    produceName: 'Crisp Cucumbers',
  },
  asparagus: {
    name: 'Noble Asparagus',
    description: 'Tender white asparagus celebrated by gourmet valley cooks.',
    produceName: 'White Asparagus',
  },
  bell_pepper: {
    name: 'Bell Pepper',
    description: 'Sweet crunchy bell peppers vibrant in colors and vitamins.',
    produceName: 'Sweet Peppers',
  },
  chili_pepper: {
    name: 'Fire Chili',
    description: 'Fiery red chilies to bring blazing heat to stews and sausages.',
    produceName: 'Hot Chili Peppers',
  },
  celestial_wheat: {
    name: 'Celestial Wheat',
    description: 'Legendary crops glowing with dawn luminescence.',
    produceName: 'Celestial Sheaves',
  },
  aurora_orchid: {
    name: 'Aurora Orchid',
    description: 'Luminous northern orchid reflecting dancing aurora ribbons.',
    produceName: 'Shimmering Orchid',
  },
  imperial_truffle_melon: {
    name: 'Imperial Truffle Melon',
    description: 'Peerless imperial wonder prized in capital palace banquets.',
    produceName: 'Imperial Fruit',
  },
  champignon: {
    name: 'Meadow Champignon',
    description: 'Gentle white mushrooms thriving in moist forest loam.',
    produceName: 'Fresh Champignons',
  },
  chanterelle: {
    name: 'Golden Chanterelle',
    description: 'Aromatic golden cup mushrooms beloved in creamy pan dishes.',
    produceName: 'Golden Chanterelles',
  },
  porcini: {
    name: 'Porcini Mushroom',
    description: 'Thick-stemmed king boletes with rich nutty forest aroma.',
    produceName: 'King Porcini',
  },
  glowmorel: {
    name: 'Glowing Morel',
    description: 'Spongy night morels glowing with faint bioluminescent green.',
    produceName: 'Night Morels',
  },
  truffle: {
    name: 'Black Noble Truffle',
    description: 'Rare black diamond of the earth hunted by farm pigs.',
    produceName: 'Black Truffles',
  },
  royal_amber_cap: {
    name: 'Royal Amber Cap',
    description: 'Glistening amber fungal caps rich in rejuvenating essences.',
    produceName: 'Amber Caps',
  },
  moon_truffle: {
    name: 'Celestial Star Truffle',
    description: 'Extremely rare subterranean tuber glowing with starlight.',
    produceName: 'Star Truffles',
  },
  chicken: {
    name: 'Country Chicken',
    description: 'Clucking hens laying warm golden eggs each morning.',
    produceName: 'Egg Basket',
  },
  cow: {
    name: 'Dairy Cow',
    description: 'Gentle spotted cow providing creamy fresh morning milk.',
    produceName: 'Fresh Jug Milk',
  },
  sheep: {
    name: 'Fluffy Sheep',
    description: 'Soft woolly sheep whose fleece spins into warm knitwear.',
    produceName: 'Fine Sheep Wool',
  },
  goat: {
    name: 'Mountain Goat',
    description: 'Agile horned goat yielding tangy rich milk for cheeses.',
    produceName: 'Fresh Goat Milk',
  },
  pig: {
    name: 'Sonnental Pig',
    description: 'Happy snuffling pig skilled at rooting out valuable truffles.',
    produceName: 'Truffle Find',
  },
  bee: {
    name: 'Beehive Box',
    description: 'Buzzing colony gathering wildflower nectar into golden combs.',
    produceName: 'Honeycomb Honey',
  },
  fruit_apple_tree: {
    name: 'Apple Tree',
    description: 'Hearty fruit tree bearing crisp red and green apples.',
    produceName: 'Sonnental Apples',
  },
  fruit_cherry_tree: {
    name: 'Sweet Cherry Tree',
    description: 'Orchard tree laden with clusters of deep ruby cherries.',
    produceName: 'Sweet Cherries',
  },
  fruit_pear_tree: {
    name: 'Pear Tree',
    description: 'Tall slender tree with aromatic bell-shaped golden pears.',
    produceName: 'Juicy Pears',
  },
  fruit_plum_tree: {
    name: 'Plum Tree',
    description: 'Rich purple plums sweet and tart, ideal for jams and baking.',
    produceName: 'Ripe Plums',
  },
  fruit_golden_tree: {
    name: 'Golden Apple Tree',
    description: 'Rare enchanted fruit tree bearing glittering golden apples.',
    produceName: 'Golden Apples',
  },
  fruit_diamond_plum: {
    name: 'Diamond Plum Tree',
    description: 'Legendary tree whose fruit sparkles like polished gemstones.',
    produceName: 'Diamond Plums',
  },
  fence: {
    name: 'Wooden Fence',
    description: 'Sturdy rustic fence post to section off farm plots.',
  },
  fence_gate: {
    name: 'Fence Gate',
    description: 'Swinging wooden gate for livestock enclosures.',
  },
  flowerbed: {
    name: 'Flower Bed',
    description: 'Decorative fragrant floral border to beautify paths.',
  },
  lantern: {
    name: 'Iron Lantern',
    description: 'Warm glowing evening lamp for cozy farm illumination.',
  },
  scarecrow: {
    name: 'Scarecrow',
    description: 'Friendly straw guardian keeping pesky birds off crops.',
  },
  well: {
    name: 'Stone Well',
    description: 'Deep stone well brimming with crystal clear mountain spring water.',
  },
  windmill: {
    name: 'Windmill',
    description: 'Grand scenic mill that turns steady valley breezes into farm power.',
  },
  greenhouse_dome: {
    name: 'Greenhouse Dome',
    description: 'Glass geodesic dome keeping crops warm in all seasons.',
  },
  sprinkler: {
    name: 'Farm Sprinkler',
    description: 'Automated brass sprinkler watering adjacent tilled tiles daily.',
  },
  super_sprinkler: {
    name: 'Turbo Sprinkler',
    description: 'Advanced sprinkler providing large-radius automatic irrigation.',
  },
  winter_greenhouse: {
    name: 'Winter Greenhouse',
    description: 'Insulated glass conservatory sheltering crops against frost.',
  },
  stone_path: {
    name: 'Stone Paver Path',
    description: 'Clean cobbled flagstones for muddy spring seasons.',
  },
  hay_bale: {
    name: 'Hay Bale',
    description: 'Golden harvested straw bale for farm animal comfort.',
  },
  water_trough: {
    name: 'Water Trough',
    description: 'Deep wooden drinking trough kept topped up for livestock.',
  },
  wheelbarrow: {
    name: 'Wooden Wheelbarrow',
    description: 'Rustic wooden cart symbolizing honest agrarian toil.',
  },
  mailbox: {
    name: 'Farm Mailbox',
    description: 'Quaint roadside postbox receiving letters and gifts.',
  },
  oak_barrel: {
    name: 'Aged Oak Barrel',
    description: 'Charred oak cask seasoned for aging cider and beer.',
  },
  campfire: {
    name: 'Campfire',
    description: 'Crackling open fire circle for cozy evening storytelling.',
  },
  solar_conservatory: {
    name: 'Solar Conservatory',
    description: 'Grand glass pavilion radiating warmth across the farm.',
  },
  master_fountain: {
    name: 'Palace Fountain',
    description: 'Elegant marble fountain with dancing crystalline water jets.',
  },
  golden_statue: {
    name: 'Golden Harvest Statue',
    description: 'Monument of pure gold celebrating centuries of farm bounty.',
  },
  station_clock: {
    name: 'Sonnental Station Clock',
    description: 'Wrought-iron railway clock with a gilded dial (+28 Charm).',
  },
  vintage_locomotive_decor: {
    name: 'Miniature Steam Engine',
    description: 'Nostalgic garden locomotive awarded for grand freight exports (+34 Charm).',
  },
  museum_sun_globe: {
    name: 'Sonnental Armillary Sphere',
    description: 'Magnificent brass celestial globe from the Village Museum with growth aura (+44 Charm).',
  },
  preserve_jar: {
    name: 'Preserve Jar Station',
    description: 'Simmering cauldron for bottling sweet jams and tangy pickles.',
  },
  bakery_oven: {
    name: 'Stone Bakery Oven',
    description: 'Wood-fired brick hearth baking crusty bread and sweet pastries.',
  },
  cheese_press: {
    name: 'Artisan Cheese Press',
    description: 'Heavy wooden press aging creamy curd into wheels of cheese.',
  },
  fish_smoker: {
    name: 'Smokehouse',
    description: 'Aromatic woodchip smoker for rich cured fish delicacies.',
  },
  brewery: {
    name: 'Farmhouse Brewery',
    description: 'Copper brew kettles fermenting hops and malt into valley beer.',
  },
  feast_kitchen: {
    name: 'Master Feast Kitchen',
    description: 'Gourmet cooking range preparing lavish multi-course banquets.',
  },
  strawberry_jam: {
    name: 'Strawberry Jam',
    description: 'Rich ruby-red preserve boiled with farm strawberries.',
  },
  carrot_pickles: {
    name: 'Pickled Honey Carrots',
    description: 'Crunchy sweet pickled carrots with vinegar and herb spices.',
  },
  mushroom_ragout: {
    name: 'Wild Mushroom Ragout',
    description: 'Earthy pan-seared mushrooms finished with thick fresh cream.',
  },
  frost_jelly: {
    name: 'Frostberry Jelly',
    description: 'Shimmering cool berry jelly with a hint of winter mint.',
  },
  farmhouse_bread: {
    name: 'Farmhouse Bread',
    description: 'Crusty sourdough loaf baked golden-brown over wood embers.',
  },
  honey_cake: {
    name: 'Sonnental Honey Cake',
    description: 'Spiced aromatic holiday sponge drenched in wildflower honey.',
  },
  pumpkin_pie: {
    name: 'Spiced Pumpkin Pie',
    description: 'Creamy spiced pumpkin filling in a flaky buttery crust.',
  },
  cream_cheese: {
    name: 'Farmstead Cream Cheese',
    description: 'Soft spreadable cow milk curd with a gentle sweet tang.',
  },
  herb_goat_cheese: {
    name: 'Herbed Goat Cheese',
    description: 'Piquant goat cheese rolled in rosemary, thyme and chives.',
  },
  truffle_butter: {
    name: 'Black Truffle Butter',
    description: 'Velvety churned butter folded with shaved black truffles.',
  },
  smoked_trout: {
    name: 'Smoked Trout',
    description: 'Fresh river brook trout gently cold-smoked over beechwood.',
  },
  smoked_carp: {
    name: 'Smoked Carp',
    description: 'Hearty lake carp hot-smoked to tender perfection.',
  },
  smoked_deluxe: {
    name: 'Deluxe Smoked Platter',
    description: 'Lavish spread of smoked salmon, sturgeon, and brook trout.',
  },
  saffron_cheese: {
    name: 'Saffron Gouda',
    description: 'Aged firm cheese marbled with fragrant golden saffron veins.',
  },
  moonlight_essence: {
    name: 'Moonlight Elixir',
    description: 'Mystic glowing tonic distilled from rare night flora.',
  },
  royal_feast_cake: {
    name: 'Royal Holiday Cake',
    description: 'Spectacular multi-tiered cake adorned with sugar flowers.',
  },
  imperial_melon_elixir: {
    name: 'Imperial Melon Elixir',
    description: 'Rare potent vintage brewed from sweet imperial truffle melons.',
  },
  diamond_plum_tart: {
    name: 'Diamond Plum Tart',
    description: 'Crisp French pastry topped with jewel-like caramelized plums.',
  },
  farm_beer: {
    name: 'Sonnental Farm Ale',
    description: 'Golden cellar-conditioned ale with a creamy frothy head.',
  },
  nonalcoholic_beer: {
    name: 'Crisp Non-Alcoholic Ale',
    description: 'Refreshing hop-forward brew for a sunny afternoon of farming.',
  },
  chili_stout: {
    name: 'Fiery Chili Stout',
    description: 'Dark roasted stout with a bold warming chili pepper kick.',
  },
  apple_cider: {
    name: 'Chilled Apple Cider',
    description: 'Effervescent pressed apple must served ice cold.',
  },
  pickled_cucumbers: {
    name: 'Pickled Cucumbers',
    description: 'Crunchy dills steeped in brine with garlic and mustard seeds.',
  },
  chili_sauce: {
    name: 'Spicy Farmhouse Hot Sauce',
    description: 'Fiery aged chili sauce adding heat to roasted farm meats.',
  },
  cherry_jam: {
    name: 'Sweet Cherry Jam',
    description: 'Dark decadent cherry preserve bursting with whole fruit chunks.',
  },
  potato_bread: {
    name: 'Potato Sourdough Bread',
    description: 'Dense chewy loaf baked with boiled farm russet potatoes.',
  },
  asparagus_quiche: {
    name: 'Spring Asparagus Quiche',
    description: 'Savory custard tart baked with tender spears of white asparagus.',
  },
  apple_pie: {
    name: "Grandma's Apple Pie",
    description: 'Classic double-crust pie stuffed with cinnamon glazed apples.',
  },
  pepper_chili_cheese: {
    name: 'Pepper Chili Cheese',
    description: 'Sharp hard cheese embedded with flakes of sun-dried red chilies.',
  },
  meat_poultry: { name: 'Farm Chicken Meat', description: 'Fresh tender cuts of farm-raised poultry.' },
  meat_beef: { name: 'Prime Beef Cut', description: 'Richly marbled prime cut of grass-fed farm beef.' },
  meat_lamb: { name: 'Tender Lamb Cut', description: 'Delicate pasture lamb cut prized for slow roasting.' },
  meat_goat: { name: 'Mountain Goat Cut', description: 'Lean savory goat meat ideal for fragrant braises.' },
  meat_pork: { name: 'Heritage Pork Cut', description: 'Flavorful cuts from acorn-foraged heritage pigs.' },
  feast_roast_chicken: {
    name: 'Crispy Roast Chicken',
    description: 'Whole pasture chicken basted with butter and aromatic herbs.',
  },
  feast_lamb_ragout: {
    name: 'Sonnental Lamb Ragout',
    description: 'Slow-simmered lamb stew with garden root vegetables.',
  },
  feast_chili_beef: {
    name: 'Spicy Beef Goulash',
    description: 'Tender beef chuck simmered in rich spicy paprika gravy.',
  },
  feast_herb_goat: {
    name: 'Braised Herb Goat Shank',
    description: 'Melt-in-your-mouth goat shank braised in farmhouse ale.',
  },
  feast_pork_knuckle: {
    name: 'Crispy Pork Knuckle',
    description: 'Bavarian style pork knuckle with crackling skin and cider sauce.',
  },
  feast_truffle_beef: {
    name: 'Imperial Truffle Tenderloin',
    description: 'Pan-seared prime beef tenderloin crowned with black truffles.',
  },
  fish_roach: { name: 'Common Roach', description: 'Small silvery river fish common in gentle currents.' },
  fish_perch: { name: 'River Perch', description: 'Spiky predatory fish with distinctive olive-green stripes.' },
  fish_trout: { name: 'Brook Trout', description: 'Agile speckled trout darting through cold mountain brooks.' },
  fish_carp: { name: 'Mirror Carp', description: 'Large calm freshwater carp basking in sunny riverbends.' },
  fish_pike: { name: 'Northern Pike', description: 'Long ferocious predator lurking among deep reeds.' },
  fish_zander: { name: 'Zander (Pikeperch)', description: 'Prized deep-water game fish renowned for delicate fillets.' },
  fish_sturgeon: { name: 'Danube Sturgeon', description: 'Ancient armored giant of deep river pools.' },
  fish_emperor_catfish: { name: 'Emperor Catfish', description: 'Monstrous whiskered giant prowling dark murky riverbeds.' },
  fish_crystal_salmon: { name: 'Crystal Salmon', description: 'Legendary luminescent salmon returning to origin springs.' },
};

// === TUTORIAL STEP TRANSLATIONS ===
export const TUTORIAL_STEPS_EN = [
  {
    title: '1. Harvest & Cultivate',
    instruction: 'Harvest the ripe radish, till an open tile (Key 2), and sow something new (Key 5).',
  },
  {
    title: '2. Water & Nourish',
    instruction: 'Water at least one planted crop (Key 3) for +35% faster growth.',
  },
  {
    title: '3. Farm Market & Mushrooms',
    instruction: 'Sell harvested produce at the farm market (Key B) and plant mushroom spores.',
  },
  {
    title: '4. Farmhouse & Pet',
    instruction: 'Click your farmhouse or open your pet menu to pet and nurture your companion.',
  },
  {
    title: '5. Neighborhood & Expansion',
    instruction: 'Visit a neighbor (Key N), lend a hand on their farm, and achieve Level 5.',
  },
];

// === QUEST TRANSLATION ENGINE ===
export function translateQuestTitle(lang: Language, title: string): string {
  if (lang !== 'en') return title;

  const mapping: Record<string, string> = {
    'Erntefleiß auf dem Acker': 'Field Harvest Bounty',
    'Waldpilz-Sammler': 'Forest Mushroom Forager',
    'Frische Stallware': 'Fresh Livestock Goods',
    'Gut gewässert': 'Well Watered',
    'Markttag im Sonnental': 'Sonnental Market Day',
    'Gute Nachbarschaft': 'Good Neighbors',
    'Dorf-Bestellung ausliefern': 'Deliver Village Order',
    'Handel mit Wanderhändler Bruno': 'Trade with Merchant Bruno',
    'Hof-Verschönerung': 'Farm Beautification',
    'Pet-Zuneigung schenken': 'Show Pet Affection',
    'Pet-Levelaufstieg feiern': 'Celebrate Pet Level-up',
    'Frischer Fang am Fluss': 'Fresh River Catch',
    'Großer Fang: Legendärer Fisch': 'Great Catch: Legendary Fish',
    'Veredelungs-Meister': 'Artisan Processing Master',
    'Edles Festmahl kochen': 'Cook a Lavish Feast',
    'Expedition in die Mine': 'Mine Expedition',
    'Gefahr im Bergwerk überstanden': 'Mountain Mine Danger Averted',
    'Hofladen-Kunden bedienen': 'Serve Farm Shop Patrons',
    'Eilauftrag im Hofladen erfüllen': 'Fulfill Urgent Shop Order',
    'Romantik & Herzklopfen': 'Romance & Heartstrings',
    'Erntesegen der Obstbäume': 'Orchard Fruit Harvest',
    'Fleißige Hofhelfer einsetzen': 'Employ Farm Workers',
    'Besuch im Sonnental-Freizeitpark': 'Visit Sonnental Theme Park',
    'Wirtschafts-Erfolg im Dorf': 'Village Business Success',
    'Ausstellungsstück fürs Museum': 'Exhibit for the Museum',
    'Fracht für den Güterzug': 'Freight for the Cargo Train',
  };

  if (mapping[title]) return mapping[title];

  if (title.startsWith('Gezielte Ernte:')) {
    const crop = title.replace('Gezielte Ernte:', '').trim();
    return `Targeted Harvest: ${crop}`;
  }
  return title;
}

export function translateQuestDesc(lang: Language, desc: string): string {
  if (lang !== 'en') return desc;

  // Regex patterns
  const patterns: [RegExp, (m: RegExpMatchArray) => string][] = [
    [/^Ernte (\d+) reife Feldpflanzen auf deinem Hof\.$/, (m) => `Harvest ${m[1]} ripe crops on your farm.`],
    [/^Züchte und ernte (\d+) frische Pilze\.$/, (m) => `Grow and harvest ${m[1]} fresh mushrooms.`],
    [/^Sammle (\d+) Produkte von deinen Hoftieren.*$/, (m) => `Collect ${m[1]} goods from your livestock (eggs, honey, milk, wool).`],
    [/^Gieße (\d+) bestellte Ackerfelder mit der Gießkanne\.$/, (m) => `Water ${m[1]} tilled field plots with your watering can.`],
    [/^Verdiene ([\d\.]+) Münzen durch Verkäufe auf dem Bauernmarkt\.$/, (m) => `Earn ${m[1]} coins through sales at the farm market.`],
    [/^Hilf (\d+)× einem Nachbarn auf seinem Hof oder erfülle eine Bitte\.$/, (m) => `Help a neighbor ${m[1]}× on their farm or fulfill a request.`],
    [/^Liefere (\d+) Dorf-Bestellung.*$/, (m) => `Deliver ${m[1]} village order(s) in the farm market tab.`],
    [/^Besuche Brunos Planwagen.*$/, () => `Visit Bruno's wagon at the south bridge and make a trade.`],
    [/^Platziere (\d+) neue Dekoration.*$/, (m) => `Place ${m[1]} new decoration(s), fences, or craft stations on your farm.`],
    [/^Kuschele, füttere oder spiele (\d+)× mit deinem Haustier\.$/, (m) => `Pet, feed, or play ${m[1]}× with your farm companion.`],
    [/^Lande (\d+) erfolgreiche Fänge am Sonnental-Fluss\.$/, (m) => `Land ${m[1]} successful catches along the Sonnental river.`],
    [/^Ziehe mindestens einen Fisch der Seltenheit.*$/, () => `Catch at least one rare or legendary fish from the river.`],
    [/^Veredle (\d+) Hof-Spezialität.*$/, (m) => `Process ${m[1]} artisan goods at your farm stations.`],
    [/^Koche (\d+) Festmahl-Gericht.*$/, (m) => `Cook ${m[1]} feast dish in your master kitchen.`],
    [/^Ernte gezielt (\d+)× (.+) auf deinen Feldern\.$/, (m) => `Harvest ${m[1]}× ${m[2]} from your farm fields.`],
    [/^Pflücke (\d+) frische Früchte von deinen Obstbäumen\.$/, (m) => `Pick ${m[1]} fresh fruits from your orchard trees.`],
    [/^Baue (\d+) Erze, Kristalle oder Felsen in der Mine ab\.$/, (m) => `Mine ${m[1]} ores, crystals, or rocks in the mine.`],
    [/^Schließe (\d+) Kunden-Einkäufe in deinem Hofladen ab\.$/, (m) => `Serve ${m[1]} customer sales in your farm shop.`],
    [/^Mache deinem Schwarm ein Geschenk oder führe ein Date aus\.$/, () => `Give your crush a beloved gift or go on a romantic date.`],
    [/^Stifte (\d+) Exponat.*$/, (m) => `Donate ${m[1]} exhibit (relic, fish, artisan good, or golden harvest) to the Village Museum.`],
    [/^Verlade (\d+) Frachtkiste.*$/, (m) => `Load ${m[1]} cargo crate onto the freight train at the Village Station.`],
  ];

  for (const [re, replacer] of patterns) {
    const match = desc.match(re);
    if (match) return replacer(match);
  }

  return desc;
}

// === MILESTONES TRANSLATION ENGINE ===
export const MILESTONES_EN: Record<string, { title: string; description: string }> = {
  ms_ch1_station: {
    title: 'Chapter 1: First Craftsmanship',
    description: 'Purchase and place at least 1 artisan station (e.g. Preserve Jar) on your farm.',
  },
  ms_ch2_decor: {
    title: 'Chapter 2: Welcoming Farm',
    description: 'Beautify your homestead with at least 6 decorations, paths, or fences.',
  },
  ms_ch3_craft: {
    title: 'Chapter 3: Artisan Apprentice',
    description: 'Process a total of 5 artisan goods at your production stations.',
  },
  ms_ch4_expand: {
    title: 'Chapter 4: Room to Grow',
    description: 'Expand your farm layout to at least Expansion Tier 2 (12×12 tiles).',
  },
  ms_ch5_house2: {
    title: 'Chapter 5: Higher Horizons',
    description: 'Upgrade your farmhouse to at least the 2nd floor.',
  },
  ms_ch6_fishing: {
    title: 'Chapter 6: River Fisher',
    description: 'Catch your first 5 fish along the flowing Sonnental river.',
  },
  ms_ch7_worker: {
    title: 'Chapter 7: Extra Hands',
    description: 'Hire your first farmhand to assist with daily chores.',
  },
  ms_ch8_merchant: {
    title: 'Chapter 8: Traveling Caravan',
    description: 'Make your first trade or purchase at Bruno the Merchant’s wagon.',
  },
  ms_ch9_house3: {
    title: 'Chapter 9: Farm Estate',
    description: 'Expand your farmhouse to the 3rd floor with a rustic balcony.',
  },
  ms_ch10_staff: {
    title: 'Chapter 10: Farm Crew',
    description: 'Employ 2 active workers simultaneously on your farm.',
  },
  ms_ch11_craft20: {
    title: 'Chapter 11: Gourmet Valley',
    description: 'Produce 20 artisan delicacies at your farm stations.',
  },
  ms_ch12_house4: {
    title: 'Chapter 12: Grand Manor',
    description: 'Expand your farmhouse to the magnificent 4th floor.',
  },
  ms_ch13_wealth: {
    title: 'Chapter 13: Prosperity',
    description: 'Accumulate 100,000 Gold in your farm treasury.',
  },
  ms_ch14_team3: {
    title: 'Chapter 14: Fully Staffed',
    description: 'Direct a workforce of 3 helpers across crops, animals, and production.',
  },
  ms_ch15_orchard: {
    title: 'Chapter 15: Grand Orchard',
    description: 'Plant and cultivate at least 4 fruit trees simultaneously.',
  },
  ms_ch16_brewery: {
    title: 'Chapter 16: Valley Brewmaster',
    description: 'Set up a Farmhouse Brewery and brew fine malted ales.',
  },
  ms_ch17_almanac15: {
    title: 'Chapter 17: Keen Naturalist',
    description: 'Discover and record at least 15 unique entries in your Almanac.',
  },
  ms_ch18_fair_gold: {
    title: 'Chapter 18: Festival Gold',
    description: 'Win the Gold Medal at the seasonal Sonnental Harvest Fair.',
  },
  ms_ch19_fish40: {
    title: 'Chapter 19: Veteran Angler',
    description: 'Land 40 river fish with your levelable fishing rod.',
  },
  ms_ch20_crafts50: {
    title: 'Chapter 20: Master Artisan',
    description: 'Craft 50 artisan goods across cheese, bread, jams, and ales.',
  },
  ms_ch21_wealth500k: {
    title: 'Chapter 21: Agricultural Tycoon',
    description: 'Hold 500,000 Gold in your farming treasury.',
  },
  ms_ch22_legend180: {
    title: 'Chapter 22: Legend of Sonnental',
    description: 'Attain Farm Level 180 through dedicated harvests and cultivation.',
  },
};

// === ROMANCE & NEIGHBOR TRANSLATIONS ===
export const CANDIDATES_EN: Record<
  string,
  { name: string; role: string; originLabel: string; bio: string; partnerPerkTitle: string; partnerPerkDesc: string }
> = {
  greta: {
    name: 'Farmer Greta',
    role: 'Orchard & Produce Farm',
    originLabel: 'Apple Meadow Farm',
    bio: 'Greta loves sunny orchards, freshly baked apple pie, and quiet evenings on the porch.',
    partnerPerkTitle: "Orchard's Blessing",
    partnerPerkDesc: 'Waters up to 8 crops daily, brings fruit & fertilizer, and boosts shop tips by +6%.',
  },
  leni: {
    name: 'Forager Leni',
    role: 'Mosswood Nursery',
    originLabel: 'Mossy Vale',
    bio: 'Leni knows every secret woodland trail in misty dawns and mixes wonderful herbal elixirs.',
    partnerPerkTitle: 'Mosswood Favor',
    partnerPerkDesc: 'Brings rare mushrooms and elixirs, boosts double-harvest luck by +10%, and loves nature.',
  },
  hannes: {
    name: 'Beekeeper Hannes',
    role: 'Sonnental Apiary',
    originLabel: 'Sunny Ridge',
    bio: 'Hannes loves vibrant wildflower meadows, buzzing honeybees, and golden sweet mead.',
    partnerPerkTitle: 'Apiary Harmony',
    partnerPerkDesc: 'Tends beehives, shares rich honeycomb, and accelerates flower & fruit growth.',
  },
  jakob: {
    name: 'Herdsman Jakob',
    role: 'Highland Pastures & Cheese',
    originLabel: 'Eagle Heights',
    bio: 'Jakob feels at home outdoors with the grazing herds, valuing hearty cooking and loyal friendship.',
    partnerPerkTitle: "Highlander's Loyalty",
    partnerPerkDesc: 'Cares for farm animals daily, gathers animal produce, and increases sell values by +5%.',
  },
};

// === HELPER FUNCTIONS ===

export function t(lang: Language, key: string, params?: Record<string, string | number>): string {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.de;
  const parts = key.split('.');
  let curr: any = dict;
  for (const p of parts) {
    if (curr && typeof curr === 'object' && p in curr) {
      curr = curr[p];
    } else {
      curr = null;
      break;
    }
  }

  let text = typeof curr === 'string' ? curr : key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
  }
  return text;
}

export function getItemName(lang: Language, itemId: string, fallback?: string): string {
  if (lang === 'en' && ITEM_TRANSLATIONS_EN[itemId]?.name) {
    return ITEM_TRANSLATIONS_EN[itemId].name;
  }
  return fallback || itemId;
}

export function getItemDesc(lang: Language, itemId: string, fallback?: string): string {
  if (lang === 'en' && ITEM_TRANSLATIONS_EN[itemId]?.description) {
    return ITEM_TRANSLATIONS_EN[itemId].description;
  }
  return fallback || '';
}

export function getItemProduceName(lang: Language, itemId: string, fallback?: string): string {
  if (lang === 'en' && ITEM_TRANSLATIONS_EN[itemId]?.produceName) {
    return ITEM_TRANSLATIONS_EN[itemId].produceName;
  }
  return fallback || itemId;
}

export function getTutorialStep(
  lang: Language,
  stepIndex: number,
  fallbackTitle: string,
  fallbackInst: string
): { title: string; instruction: string } {
  if (lang === 'en' && TUTORIAL_STEPS_EN[stepIndex]) {
    return TUTORIAL_STEPS_EN[stepIndex];
  }
  return { title: fallbackTitle, instruction: fallbackInst };
}

export function getQuestText(
  lang: Language,
  quest: { title: string; description: string }
): { title: string; description: string } {
  if (lang !== 'en') return quest;
  return {
    title: translateQuestTitle(lang, quest.title),
    description: translateQuestDesc(lang, quest.description),
  };
}

export function getMilestoneText(
  lang: Language,
  msId: string,
  fallbackTitle: string,
  fallbackDesc: string
): { title: string; description: string } {
  if (lang === 'en' && MILESTONES_EN[msId]) {
    return MILESTONES_EN[msId];
  }
  return { title: fallbackTitle, description: fallbackDesc };
}

export function getCandidateText(
  lang: Language,
  id: string,
  fallback: { name: string; role: string; originLabel: string; bio: string; partnerPerkTitle: string; partnerPerkDesc: string }
): { name: string; role: string; originLabel: string; bio: string; partnerPerkTitle: string; partnerPerkDesc: string } {
  if (lang === 'en' && CANDIDATES_EN[id]) {
    return CANDIDATES_EN[id];
  }
  return fallback;
}

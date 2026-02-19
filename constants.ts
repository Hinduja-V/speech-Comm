
import { GameItem, Translation, Language } from './types';

export const ASSETS = {
  APPLE: '🍎',
  DOG: '🐶',
  CAR: '🚗',
  SUN: '☀️',
  BALL: '⚽',
  CAT: '🐱',
  TREE: '🌳',
  FISH: '🐟',
  MOON: '🌙',
  FLOWER: '🌸',
  STAR: '⭐',
  HEART: '❤️',
  FLAG: '🚩',
  BOOK: '📚',
  BIRD: '🐦',
  LION: '🦁',
  ELEPHANT: '🐘',
  MONKEY: '🐵',
  HOUSE: '🏠',
  GRAPES: '🍇',
  UMBRELLA: '☂️',
  TIGER: '🐯',
  RABBIT: '🐰',
  KITE: '🪁',
  ICE_CREAM: '🍦',
  PENCIL: '✏️',
  // New Items
  BANANA: '🍌',
  ORANGE: '🍊',
  COW: '🐮',
  SHEEP: '🐑',
  DUCK: '🦆',
  PLANE: '✈️',
  BOAT: '⛵',
  TRAIN: '🚂',
  CHAIR: '🪑',
  BED: '🛏️',
  SHIRT: '👕',
  SHOE: '👟',
  CLOCK: '⏰',
  KEY: '🔑',
  SPOON: '🥄',
  CUP: '☕',
};

export const UI_TEXT: Translation = {
  appTitle: {
    en: "TriLingual Tot",
    ta: "மும்மொழி மழலை",
    hi: "त्रिभाषी बच्चा"
  },
  play: {
    en: "Play",
    ta: "விளையாடு",
    hi: "खेलें"
  },
  parents: {
    en: "Parents",
    ta: "பெற்றோர்",
    hi: "माता-पिता"
  },
  back: {
    en: "Back",
    ta: "பின்செல்",
    hi: "वापस"
  },
  level: {
    en: "Level",
    ta: "நிலை",
    hi: "स्तर"
  },
  stage: {
    en: "Stage",
    ta: "கட்டம்",
    hi: "चरण"
  },
  congrats: {
    en: "Fantastic!",
    ta: "அருமை!",
    hi: "शानदार!"
  },
  tryAgain: {
    en: "Try Again",
    ta: "மீண்டும் முயற்சி செய்",
    hi: "पुनः प्रयास करें"
  },
  continue: {
    en: "Next Level",
    ta: "அடுத்த நிலை",
    hi: "अगला स्तर"
  },
  finish: {
    en: "Complete!",
    ta: "முடிந்தது!",
    hi: "पूरा हुआ!"
  },
  loading: {
    en: "Loading...",
    ta: "ஏற்றுகிறது...",
    hi: "लोड हो रहा है..."
  },
  dashboardTitle: {
    en: "Parent Dashboard",
    ta: "பெற்றோர் பலகை",
    hi: "अभिभावक डैशबोर्ड"
  },
  aiInsight: {
    en: "AI Progress Insight",
    ta: "AI முன்னேற்ற பார்வை",
    hi: "AI प्रगति अंतर्दृष्टि"
  },
  askAi: {
    en: "Analyze Progress",
    ta: "முன்னேற்றத்தை ஆராய்",
    hi: "प्रगति का विश्लेषण करें"
  },
  addWord: {
    en: "Add Word",
    ta: "சொல் சேர்",
    hi: "शब्द जोड़ें"
  },
  save: {
    en: "Save",
    ta: "சேமி",
    hi: "सहेजें"
  },
  cancel: {
    en: "Cancel",
    ta: "ரத்து",
    hi: "रद्द करें"
  },
  howToPlay: {
    en: "How to Play",
    ta: "எப்படி விளையாடுவது",
    hi: "कैसे खेलें"
  }
};

export const MOTIVATIONAL_PHRASES = {
  en: ["You are amazing!", "Great job!", "Fantastic!", "Super Star!", "Well done!", "So smart!", "You did it!"],
  ta: ["மிக அருமை!", "கலக்கல்!", "சூப்பர்!", "நன்று!", "வெற்றி!", "கெட்டிக்காரர்!", "சபாஷ்!"],
  hi: ["शाबाश!", "बहुत अच्छे!", "अद्भुत!", "बहुत बढ़िया!", "क्या बात है!", "होशियर!", "वाह!"]
};

export const LEVELS = [
  { id: 1, title: { en: "Basic Words", ta: "அடிப்படை சொற்கள்", hi: "मूल शब्द" }, color: "bg-red-400" },
  { id: 2, title: { en: "More Words", ta: "மேலும் சொற்கள்", hi: "और शब्द" }, color: "bg-orange-400" },
  { id: 3, title: { en: "Find It!", ta: "கண்டுபிடி!", hi: "इसे ढूँढें!" }, color: "bg-blue-400" },
  { id: 4, title: { en: "Shadow Match (Easy)", ta: "நிழல் பொருத்தம் (எளிதானது)", hi: "छाया मिलान (आसान)" }, color: "bg-green-400" },
  { id: 5, title: { en: "Shadow Match (Hard)", ta: "நிழல் பொருத்தம் (கடினம்)", hi: "छाया मिलान (कठिन)" }, color: "bg-teal-500" },
  { id: 6, title: { en: "Speed Round", ta: "வேகப் போட்டி", hi: "तेज़ दौर" }, color: "bg-yellow-400" },
  { id: 7, title: { en: "Spelling Bee", ta: "எழுத்துக்கூட்டு", hi: "वर्तनी" }, color: "bg-purple-400" },
];

export const SPEECH_PRACTICE_DATA = {
  Easy: [
    { id: 'e1', en: "Apple", ta: "ஆப்பிள்", hi: "सेब", emoji: "🍎" },
    { id: 'e2', en: "Cat", ta: "பூனை", hi: "बिल्ली", emoji: "🐱" },
    { id: 'e3', en: "Sun", ta: "சூரியன்", hi: "सूरज", emoji: "☀️" },
    { id: 'e4', en: "Book", ta: "புத்தகம்", hi: "किताब", emoji: "📚" }
  ],
  Medium: [
    { id: 'm1', en: "Beautiful", ta: "அழகான", hi: "सुंदर", emoji: "✨" },
    { id: 'm2', en: "Morning", ta: "காலை", hi: "सुबह", emoji: "🌅" },
    { id: 'm3', en: "School", ta: "பள்ளி", hi: "स्कूल", emoji: "🏫" },
    { id: 'm4', en: "Friend", ta: "நண்பர்", hi: "दोस्त", emoji: "🤝" }
  ],
  Hard: [
    { id: 'h1', en: "I like to read books.", ta: "எனக்கு புத்தகம் படிக்க பிடிக்கும்.", hi: "मुझे किताब पढ़ना पसंद है।", emoji: "📖" },
    { id: 'h2', en: "She is going to school.", ta: "அவள் பள்ளிக்குச் செல்கிறாள்.", hi: "वह स्कूल जा रही है।", emoji: "🎒" },
    { id: 'h3', en: "This is my best friend.", ta: "இவர் என் சிறந்த நண்பர்.", hi: "यह मेरा सबसे अच्छा दोस्त है।", emoji: "👫" },
    { id: 'h4', en: "We are learning English.", ta: "நாம் ஆங்கிலம் கற்றுக் கொள்கிறோம்.", hi: "हम अंग्रेज़ी सीख रहे हैं।", emoji: "🎓" }
  ]
};

export const INITIAL_GAME_ITEMS: GameItem[] = [
  // Set 1: Basics (Stage 1 of Level 1)
  {
    id: 'apple',
    image: ASSETS.APPLE,
    names: { en: "Apple", ta: "ஆப்பிள்", hi: "सेब" },
    spelling: { en: ["A","P","P","L","E"], ta: ["ஆ","ப்","பி","ள்"], hi: ["से","ब"] }
  },
  {
    id: 'ball',
    image: ASSETS.BALL,
    names: { en: "Ball", ta: "பந்து", hi: "गेंद" },
    spelling: { en: ["B","A","L","L"], ta: ["ப","ந்","து"], hi: ["गें","द"] }
  },
  {
    id: 'cat',
    image: ASSETS.CAT,
    names: { en: "Cat", ta: "பூனை", hi: "बिल्ली" },
    spelling: { en: ["C","A","T"], ta: ["பூ","னை"], hi: ["बि","ल्ली"] }
  },
  {
    id: 'dog',
    image: ASSETS.DOG,
    names: { en: "Dog", ta: "நாய்", hi: "कुत्ता" },
    spelling: { en: ["D","O","G"], ta: ["நா","ய்"], hi: ["कु","त्ता"] }
  },
  {
    id: 'sun',
    image: ASSETS.SUN,
    names: { en: "Sun", ta: "சூரியன்", hi: "सूरज" },
    spelling: { en: ["S","U","N"], ta: ["சூ","ரி","ய","ன்"], hi: ["सू","र","ज"] }
  },
  {
    id: 'cup',
    image: ASSETS.CUP,
    names: { en: "Cup", ta: "கோப்பை", hi: "प्याला" },
    spelling: { en: ["C","U","P"], ta: ["கோ","ப்","பை"], hi: ["प्या","ला"] }
  },

  // Set 2: Nature & Animals (Stage 2 of Level 1)
  {
    id: 'tree',
    image: ASSETS.TREE,
    names: { en: "Tree", ta: "மரம்", hi: "पेड़" },
    spelling: { en: ["T","R","E","E"], ta: ["ம","ர","ம்"], hi: ["पे","ड़"] }
  },
  {
    id: 'flower',
    image: ASSETS.FLOWER,
    names: { en: "Flower", ta: "பூ", hi: "फूल" },
    spelling: { en: ["F","L","O","W","E","R"], ta: ["பூ"], hi: ["फू","ल"] }
  },
  {
    id: 'fish',
    image: ASSETS.FISH,
    names: { en: "Fish", ta: "மீன்", hi: "मछली" },
    spelling: { en: ["F","I","S","H"], ta: ["மீ","ன்"], hi: ["म","छ","ली"] }
  },
  {
    id: 'bird',
    image: ASSETS.BIRD,
    names: { en: "Bird", ta: "பறவை", hi: "पक्षी" },
    spelling: { en: ["B","I","R","D"], ta: ["ப","ற","வை"], hi: ["प","क्षी"] }
  },
  {
    id: 'cow',
    image: ASSETS.COW,
    names: { en: "Cow", ta: "பசு", hi: "गाय" },
    spelling: { en: ["C","O","W"], ta: ["ப","சு"], hi: ["गा","य"] }
  },
  {
    id: 'duck',
    image: ASSETS.DUCK,
    names: { en: "Duck", ta: "வாத்து", hi: "बत्तख" },
    spelling: { en: ["D","U","C","K"], ta: ["வா","த்","து"], hi: ["ब","त्त","ख"] }
  },

  // Set 3: Vehicles (Stage 3 of Level 1)
  {
    id: 'car',
    image: ASSETS.CAR,
    names: { en: "Car", ta: "மகிழுந்து", hi: "गाड़ी" },
    spelling: { en: ["C","A","R"], ta: ["ம","கி","ழு","ந்","து"], hi: ["गा","ड़ी"] }
  },
  {
    id: 'plane',
    image: ASSETS.PLANE,
    names: { en: "Plane", ta: "விமானம்", hi: "विमान" },
    spelling: { en: ["P","L","A","N","E"], ta: ["வி","மா","ன","ம்"], hi: ["वि","मा","न"] }
  },
  {
    id: 'boat',
    image: ASSETS.BOAT,
    names: { en: "Boat", ta: "படகு", hi: "नाव" },
    spelling: { en: ["B","O","A","T"], ta: ["ப","ட","கு"], hi: ["ना","व"] }
  },
  {
    id: 'train',
    image: ASSETS.TRAIN,
    names: { en: "Train", ta: "ரயில்", hi: "ट्रेन" },
    spelling: { en: ["T","R","A","I","N"], ta: ["ர","யி","ல்"], hi: ["ट्रे","न"] }
  },

  // Set 4: Household (Level 2)
  {
    id: 'house',
    image: ASSETS.HOUSE,
    names: { en: "House", ta: "வீடு", hi: "घर" },
    spelling: { en: ["H","O","U","S","E"], ta: ["வீ","டு"], hi: ["घ","र"] }
  },
  {
    id: 'chair',
    image: ASSETS.CHAIR,
    names: { en: "Chair", ta: "நாற்காலி", hi: "कुर्सी" },
    spelling: { en: ["C","H","A","I","R"], ta: ["நா","ற்","கா","லி"], hi: ["कु","र्सी"] }
  },
  {
    id: 'bed',
    image: ASSETS.BED,
    names: { en: "Bed", ta: "படுக்கை", hi: "बिस्तर" },
    spelling: { en: ["B","E","D"], ta: ["ப","டு","க்","கை"], hi: ["बि","स्त","र"] }
  },
  {
    id: 'clock',
    image: ASSETS.CLOCK,
    names: { en: "Clock", ta: "கடிகாரம்", hi: "घड़ी" },
    spelling: { en: ["C","L","O","C","K"], ta: ["க","டி","கா","ர","ம்"], hi: ["घ","ड़ी"] }
  },
  {
    id: 'key',
    image: ASSETS.KEY,
    names: { en: "Key", ta: "சாவி", hi: "चाबी" },
    spelling: { en: ["K","E","Y"], ta: ["சா","வி"], hi: ["चा","बी"] }
  },
  {
    id: 'spoon',
    image: ASSETS.SPOON,
    names: { en: "Spoon", ta: "கரண்டி", hi: "चम्मच" },
    spelling: { en: ["S","P","O","O","N"], ta: ["க","ர","ண்","டி"], hi: ["च","म्म","च"] }
  },

  // Set 5: Food & Objects (Level 2+)
  {
    id: 'banana',
    image: ASSETS.BANANA,
    names: { en: "Banana", ta: "வாழைப்பழம்", hi: "केला" },
    spelling: { en: ["B","A","N","A","N","A"], ta: ["வா","ழை","ப்","ப","ழ","ம்"], hi: ["के","ला"] }
  },
  {
    id: 'orange',
    image: ASSETS.ORANGE,
    names: { en: "Orange", ta: "ஆரஞ்சு", hi: "संतरा" },
    spelling: { en: ["O","R","A","N","G","E"], ta: ["ஆ","ர","ஞ்","சு"], hi: ["सं","त","रा"] }
  },
  {
    id: 'grapes',
    image: ASSETS.GRAPES,
    names: { en: "Grapes", ta: "திராட்சை", hi: "अंगूर" },
    spelling: { en: ["G","R","A","P","E","S"], ta: ["தி","ரா","ட்","சை"], hi: ["अं","गू","र"] }
  },
  {
    id: 'icecream',
    image: ASSETS.ICE_CREAM,
    names: { en: "Ice Cream", ta: "பனிக்கூழ்", hi: "आइसक्रीम" },
    spelling: { en: ["I","C","E","C","R","E","A","M"], ta: ["ப","னி","க்","கூ","ழ்"], hi: ["आ","इ","स","क्री","म"] }
  },
  {
    id: 'shirt',
    image: ASSETS.SHIRT,
    names: { en: "Shirt", ta: "சட்டை", hi: "कमीज" },
    spelling: { en: ["S","H","I","R","T"], ta: ["ச","ட்","டை"], hi: ["क","मी","ज"] }
  },
  {
    id: 'shoe',
    image: ASSETS.SHOE,
    names: { en: "Shoe", ta: "காலணி", hi: "जूता" },
    spelling: { en: ["S","H","O","E"], ta: ["கா","ல","ணி"], hi: ["जू","ता"] }
  },
  
  // Advanced
  {
    id: 'lion',
    image: ASSETS.LION,
    names: { en: "Lion", ta: "சிங்கம்", hi: "शेर" },
    spelling: { en: ["L","I","O","N"], ta: ["சி","ங்","க","ம்"], hi: ["शे","र"] }
  },
  {
    id: 'elephant',
    image: ASSETS.ELEPHANT,
    names: { en: "Elephant", ta: "யானை", hi: "हाथी" },
    spelling: { en: ["E","L","E","P","H","A","N","T"], ta: ["யா","னை"], hi: ["हा","थी"] }
  },
  {
    id: 'umbrella',
    image: ASSETS.UMBRELLA,
    names: { en: "Umbrella", ta: "குடை", hi: "छाता" },
    spelling: { en: ["U","M","B","R","E","L","L","A"], ta: ["கு","டை"], hi: ["छा","ता"] }
  },
  {
    id: 'book',
    image: ASSETS.BOOK,
    names: { en: "Book", ta: "புத்தகம்", hi: "किताब" },
    spelling: { en: ["B","O","O","K"], ta: ["பு","த்","த","க","ம்"], hi: ["कि","ता","ब"] }
  },
  {
    id: 'tiger',
    image: ASSETS.TIGER,
    names: { en: "Tiger", ta: "புலி", hi: "बाघ" },
    spelling: { en: ["T","I","G","E","R"], ta: ["பு","லி"], hi: ["बा","घ"] }
  },
  {
    id: 'rabbit',
    image: ASSETS.RABBIT,
    names: { en: "Rabbit", ta: "முயல்", hi: "खरगोश" },
    spelling: { en: ["R","A","B","B","I","T"], ta: ["மு","ய","ல்"], hi: ["ख","र","गो","श"] }
  },
  {
    id: 'kite',
    image: ASSETS.KITE,
    names: { en: "Kite", ta: "பட்டம்", hi: "पतंग" },
    spelling: { en: ["K","I","T","E"], ta: ["ப","ட்","ட","ம்"], hi: ["प","तं","ग"] }
  },
];

export const LEVEL_INSTRUCTIONS = {
  1: { en: "Tap images to learn names! (Tap 3 to unlock)", ta: "படங்களை தட்டவும்! (3 படங்களை தட்டவும்)", hi: "सीखने के लिए टैप करें! (3 टैप करें)" },
  2: { en: "Explore new words! (Tap 3 to unlock)", ta: "புதிய சொற்களை கற்கவும்!", hi: "नए शब्द सीखें!" },
  3: { en: "Find the requested item:", ta: "கேட்கப்பட்டதை கண்டுபிடி:", hi: "पूछी गई चीज़ खोजें:" },
  4: { en: "Match pairs!", ta: "ஜோடிகளை பொருத்து!", hi: "जोड़ियां मिलाएं!" },
  5: { en: "Match more pairs!", ta: "மேலும் ஜோடிகளை பொருத்து!", hi: "और जोड़ियां मिलाएं!" },
  6: { en: "Speed Round! Tap fast.", ta: "வேகப் போட்டி! சீக்கிரம்.", hi: "तेज़ दौर! जल्दी टैप करें।" },
  7: { en: "Spell the word.", ta: "சொல்லை உருவாக்கு.", hi: "शब्द बनाएं।" }
};

export const COLORS = {
  RED: { en: "Red", ta: "சிவப்பு", hi: "लाल", hex: "text-red-500" },
  BLUE: { en: "Blue", ta: "நீலம்", hi: "नीला", hex: "text-blue-500" },
  GREEN: { en: "Green", ta: "பச்சை", hi: "हरा", hex: "text-green-500" },
};


import 'models.dart';

class AppData {
  static final levels = [
    LevelData(id: 1, title: Translation(en: "Basic Words", ta: "அடிப்படை சொற்கள்", hi: "मूल शब्द"), colorHex: "0xFFEF5350"), // Red
    LevelData(id: 2, title: Translation(en: "More Words", ta: "மேலும் சொற்கள்", hi: "और शब्द"), colorHex: "0xFFFFA726"), // Orange
    LevelData(id: 3, title: Translation(en: "Find It!", ta: "கண்டுபிடி!", hi: "इसे ढूँढें!"), colorHex: "0xFF42A5F5"), // Blue
    LevelData(id: 4, title: Translation(en: "Shadow Match", ta: "நிழல் பொருத்தம்", hi: "छाया मिलान"), colorHex: "0xFF66BB6A"), // Green
    LevelData(id: 5, title: Translation(en: "Speed Round", ta: "வேகப் போட்டி", hi: "तेज़ दौर"), colorHex: "0xFFFFEE58"), // Yellow
    LevelData(id: 6, title: Translation(en: "Spelling Bee", ta: "எழுத்துக்கூட்டு", hi: "वर्तनी"), colorHex: "0xFFAB47BC"), // Purple
  ];

  static final uiText = {
    'play': Translation(en: "Play", ta: "விளையாடு", hi: "खेलें"),
    'back': Translation(en: "Back", ta: "பின்செல்", hi: "वापस"),
    'loading': Translation(en: "Loading...", ta: "ஏற்றுகிறது...", hi: "लोड हो रहा है..."),
    'congrats': Translation(en: "Fantastic!", ta: "அருமை!", hi: "शानदार!"),
  };

  static final List<GameItem> items = [
    GameItem(
      id: 'apple',
      image: '🍎',
      names: Translation(en: "Apple", ta: "ஆப்பிள்", hi: "सेब"),
      spelling: {
        Language.english: ["A", "P", "P", "L", "E"],
        Language.tamil: ["ஆ", "ப்", "பி", "ள்"],
        Language.hindi: ["से", "ब"]
      },
    ),
    GameItem(
      id: 'cat',
      image: '🐱',
      names: Translation(en: "Cat", ta: "பூனை", hi: "बिल्ली"),
      spelling: {
        Language.english: ["C", "A", "T"],
        Language.tamil: ["பூ", "னை"],
        Language.hindi: ["बि", "ल्ली"]
      },
    ),
    GameItem(
      id: 'dog',
      image: '🐶',
      names: Translation(en: "Dog", ta: "நாய்", hi: "कुत्ता"),
      spelling: {
        Language.english: ["D", "O", "G"],
        Language.tamil: ["நா", "ய்"],
        Language.hindi: ["कु", "त्ता"]
      },
    ),
     GameItem(
      id: 'sun',
      image: '☀️',
      names: Translation(en: "Sun", ta: "சூரியன்", hi: "सूरज"),
      spelling: {
        Language.english: ["S", "U", "N"],
        Language.tamil: ["சூ", "ரி", "ய", "ன்"],
        Language.hindi: ["सू", "र", "ज"]
      },
    ),
    GameItem(
      id: 'ball',
      image: '⚽',
      names: Translation(en: "Ball", ta: "பந்து", hi: "गेंद"),
      spelling: {
        Language.english: ["B", "A", "L", "L"],
        Language.tamil: ["ப", "ந்", "து"],
        Language.hindi: ["गें", "द"]
      },
    ),
    GameItem(
      id: 'tree',
      image: '🌳',
      names: Translation(en: "Tree", ta: "மரம்", hi: "पेड़"),
      spelling: {
        Language.english: ["T", "R", "E", "E"],
        Language.tamil: ["ம", "ர", "ம்"],
        Language.hindi: ["पे", "ड़"]
      },
    ),
  ];
}

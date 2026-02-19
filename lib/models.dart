
enum Language {
  english,
  tamil,
  hindi,
}

class Translation {
  final String en;
  final String ta;
  final String hi;

  Translation({required this.en, required this.ta, required this.hi});

  String get(Language lang) {
    switch (lang) {
      case Language.english: return en;
      case Language.tamil: return ta;
      case Language.hindi: return hi;
    }
  }
}

class GameItem {
  final String id;
  final String image; // Emoji or Asset Path
  final Translation names;
  final Map<Language, List<String>> spelling;

  GameItem({
    required this.id,
    required this.image,
    required this.names,
    required this.spelling,
  });
}

class UserProgress {
  int stars;
  int levelsUnlocked;
  int totalSessions;
  int dailyStreak;
  int accuracy;
  List<String> unlockedBadges;

  UserProgress({
    this.stars = 0,
    this.levelsUnlocked = 1,
    this.totalSessions = 0,
    this.dailyStreak = 0,
    this.accuracy = 100,
    this.unlockedBadges = const [],
  });
}

class LevelData {
  final int id;
  final Translation title;
  final String colorHex; // e.g., "0xFFEF5350"
  
  LevelData({required this.id, required this.title, required this.colorHex});
}

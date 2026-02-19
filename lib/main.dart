
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import 'models.dart';
import 'services.dart';
import 'screens/language_select.dart';
import 'screens/home.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await AudioService().init();
  runApp(const MyApp());
}

class AppState extends ChangeNotifier {
  Language _language = Language.english;
  UserProgress _progress = UserProgress();

  Language get language => _language;
  UserProgress get progress => _progress;

  void setLanguage(Language lang) {
    _language = lang;
    notifyListeners();
  }

  void addStars(int amount) {
    _progress.stars += amount;
    notifyListeners();
  }

  void unlockLevel(int level) {
    if (level > _progress.levelsUnlocked) {
      _progress.levelsUnlocked = level;
      notifyListeners();
    }
  }
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AppState()),
      ],
      child: MaterialApp(
        title: 'TriLingual Tot',
        debugShowCheckedModeBanner: false,
        theme: ThemeData(
          useMaterial3: true,
          colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
          textTheme: GoogleFonts.nunitoTextTheme(),
        ),
        home: const LanguageSelectScreen(),
      ),
    );
  }
}

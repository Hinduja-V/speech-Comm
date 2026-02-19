
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:confetti/confetti.dart';
import '../../main.dart';
import '../../services.dart';
import '../../models.dart';

class SpeechPracticeScreen extends StatefulWidget {
  const SpeechPracticeScreen({super.key});

  @override
  State<SpeechPracticeScreen> createState() => _SpeechPracticeScreenState();
}

class _SpeechPracticeScreenState extends State<SpeechPracticeScreen> {
  final SpeechService _speech = SpeechService();
  late ConfettiController _confettiController;
  bool _isListening = false;
  String _targetWord = "Apple";
  String _emoji = "🍎";
  String _spokenText = "";
  String _feedback = "";
  
  final List<Map<String, String>> _words = [
    {'en': 'Apple', 'ta': 'ஆப்பிள்', 'hi': 'सेब', 'emoji': '🍎'},
    {'en': 'Ball', 'ta': 'பந்து', 'hi': 'गेंद', 'emoji': '⚽'},
    {'en': 'Cat', 'ta': 'பூனை', 'hi': 'बिल्ली', 'emoji': '🐱'},
    {'en': 'Dog', 'ta': 'நாய்', 'hi': 'कुत्ता', 'emoji': '🐶'},
  ];
  int _currentIndex = 0;

  @override
  void initState() {
    super.initState();
    _speech.init();
    _confettiController = ConfettiController(duration: const Duration(seconds: 2));
  }

  @override
  void dispose() {
    _confettiController.dispose();
    super.dispose();
  }

  void _listen() async {
    final lang = context.read<AppState>().language;
    
    if (!_isListening) {
      setState(() {
        _isListening = true;
        _spokenText = "";
        _feedback = "Listening...";
      });

      await _speech.listen(
        lang,
        (text) => setState(() => _spokenText = text),
        (finalText) {
          setState(() {
            _isListening = false;
            _spokenText = finalText;
            _evaluate(finalText, lang);
          });
        }
      );
    } else {
      _speech.stop();
      setState(() => _isListening = false);
    }
  }

  void _evaluate(String spoken, Language lang) {
    String target = "";
    if (lang == Language.english) target = _words[_currentIndex]['en']!;
    if (lang == Language.tamil) target = _words[_currentIndex]['ta']!;
    if (lang == Language.hindi) target = _words[_currentIndex]['hi']!;

    if (spoken.toLowerCase().contains(target.toLowerCase())) {
      setState(() => _feedback = "Great Job! 🎉");
      _confettiController.play();
      AudioService().playSuccess();
    } else {
      setState(() => _feedback = "Try Again! I heard: $spoken");
    }
  }

  void _nextWord() {
    setState(() {
      _currentIndex = (_currentIndex + 1) % _words.length;
      _spokenText = "";
      _feedback = "";
    });
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final wordData = _words[_currentIndex];
    final target = appState.language == Language.english ? wordData['en']! :
                   appState.language == Language.tamil ? wordData['ta']! : wordData['hi']!;

    return Scaffold(
      appBar: AppBar(title: const Text("Speech Practice"), centerTitle: true),
      body: Stack(
        alignment: Alignment.topCenter,
        children: [
          Padding(
            padding: const EdgeInsets.all(24.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Container(
                  padding: const EdgeInsets.all(40),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    shape: BoxShape.circle,
                    boxShadow: [BoxShadow(color: Colors.pink.withOpacity(0.1), blurRadius: 20, spreadRadius: 5)]
                  ),
                  child: Text(wordData['emoji']!, style: const TextStyle(fontSize: 80)),
                ),
                const SizedBox(height: 20),
                Text(target, style: const TextStyle(fontSize: 40, fontWeight: FontWeight.bold)),
                const SizedBox(height: 10),
                IconButton(
                  icon: const Icon(Icons.volume_up, size: 40, color: Colors.blue),
                  onPressed: () => AudioService().speak(target, appState.language),
                ),
                const SizedBox(height: 40),
                Text(_feedback, style: TextStyle(fontSize: 18, color: Colors.grey[700], fontWeight: FontWeight.bold)),
                const SizedBox(height: 20),
                GestureDetector(
                  onTap: _listen,
                  child: AnimatedContainer(
                    duration: const Duration(milliseconds: 300),
                    height: 80,
                    width: 80,
                    decoration: BoxDecoration(
                      color: _isListening ? Colors.red : Colors.pink,
                      shape: BoxShape.circle,
                      boxShadow: [BoxShadow(color: Colors.pink.withOpacity(0.3), blurRadius: 10, offset: const Offset(0, 5))]
                    ),
                    child: Icon(_isListening ? Icons.stop : Icons.mic, color: Colors.white, size: 40),
                  ),
                ),
                const SizedBox(height: 40),
                TextButton(
                  onPressed: _nextWord,
                  child: const Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [Text("Next Word", style: TextStyle(fontSize: 18)), Icon(Icons.arrow_forward)],
                  ),
                )
              ],
            ),
          ),
          ConfettiWidget(
            confettiController: _confettiController,
            blastDirectionality: BlastDirectionality.explosive,
            shouldLoop: false,
          ),
        ],
      ),
    );
  }
}

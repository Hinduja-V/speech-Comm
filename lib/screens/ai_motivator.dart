
import 'package:flutter/material.dart';
import 'package:confetti/confetti.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../services.dart';

class AIMotivatorScreen extends StatefulWidget {
  const AIMotivatorScreen({super.key});

  @override
  State<AIMotivatorScreen> createState() => _AIMotivatorScreenState();
}

class _AIMotivatorScreenState extends State<AIMotivatorScreen> {
  late ConfettiController _confettiController;
  String _quote = "You are stronger than you think! 💪";
  String _cheer = "I believe in you! ✨";
  
  @override
  void initState() {
    super.initState();
    _confettiController = ConfettiController(duration: const Duration(seconds: 2));
  }

  @override
  void dispose() {
    _confettiController.dispose();
    super.dispose();
  }

  void _getNewMotivation() {
    final quotes = [
      {"q": "Every step counts! 🚀", "c": "You're doing amazing! 🌟"},
      {"q": "Your voice matters! 🗣️", "c": "Speak loud and proud! 🎉"},
      {"q": "Mistakes help you grow! 🌱", "c": "Keep trying! 🔥"},
    ];
    final pick = (quotes..shuffle()).first;
    setState(() {
      _quote = pick["q"]!;
      _cheer = pick["c"]!;
    });
  }

  void _celebrate() {
    _confettiController.play();
    AudioService().playSuccess();
    AudioService().speak(_cheer, null as dynamic); // Default lang
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.indigo.shade50,
      appBar: AppBar(title: const Text("AI Motivator"), backgroundColor: Colors.transparent, elevation: 0),
      body: Stack(
        alignment: Alignment.topCenter,
        children: [
          Padding(
            padding: const EdgeInsets.all(24.0),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const CircleAvatar(
                  radius: 50,
                  backgroundColor: Colors.indigo,
                  child: Icon(LucideIcons.bot, size: 50, color: Colors.white),
                ),
                const SizedBox(height: 16),
                const Text("Coach Maya", style: TextStyle(fontWeight: FontWeight.bold, color: Colors.indigo)),
                const SizedBox(height: 32),
                Container(
                  padding: const EdgeInsets.all(32),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(32),
                    boxShadow: [BoxShadow(color: Colors.indigo.withOpacity(0.1), blurRadius: 20, offset: const Offset(0, 10))],
                  ),
                  child: Column(
                    children: [
                      Text(_quote, textAlign: TextAlign.center, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
                      const SizedBox(height: 20),
                      Text(_cheer, textAlign: TextAlign.center, style: const TextStyle(fontSize: 18, color: Colors.grey)),
                    ],
                  ),
                ),
                const SizedBox(height: 40),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                  children: [
                    ElevatedButton.icon(
                      onPressed: _getNewMotivation,
                      icon: const Icon(LucideIcons.sparkles),
                      label: const Text("New Quote"),
                      style: ElevatedButton.styleFrom(
                        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                      ),
                    ),
                    ElevatedButton.icon(
                      onPressed: _celebrate,
                      icon: const Icon(Icons.back_hand), // Simulating clap interaction
                      label: const Text("High Five!"),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: Colors.amber,
                        foregroundColor: Colors.black,
                        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                      ),
                    ),
                  ],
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

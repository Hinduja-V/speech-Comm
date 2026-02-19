
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../main.dart';
import '../../models.dart';
import '../../services.dart';

class SentenceBuilderScreen extends StatefulWidget {
  const SentenceBuilderScreen({super.key});

  @override
  State<SentenceBuilderScreen> createState() => _SentenceBuilderScreenState();
}

class _SentenceBuilderScreenState extends State<SentenceBuilderScreen> {
  final List<String> _sentence = [];
  
  final Map<String, List<String>> _wordBank = {
    'Subjects': ['I', 'You', 'The Cat', 'The Dog'],
    'Verbs': ['eat', 'play', 'see', 'like'],
    'Objects': ['apple', 'ball', 'water', 'food'],
  };

  void _addWord(String word) {
    setState(() {
      _sentence.add(word);
    });
    AudioService().speak(word, context.read<AppState>().language);
  }

  void _playSentence() async {
    String fullSentence = _sentence.join(" ");
    await AudioService().speak(fullSentence, context.read<AppState>().language);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Sentence Builder")),
      body: Column(
        children: [
          // Sentence Area
          Container(
            height: 150,
            width: double.infinity,
            padding: const EdgeInsets.all(16),
            color: Colors.orange.shade50,
            child: Column(
              children: [
                Expanded(
                  child: Wrap(
                    spacing: 8,
                    children: _sentence.map((word) => Chip(
                      label: Text(word, style: const TextStyle(fontSize: 20)),
                      backgroundColor: Colors.white,
                      deleteIcon: const Icon(Icons.close),
                      onDeleted: () {
                        setState(() {
                          _sentence.remove(word);
                        });
                      },
                    )).toList(),
                  ),
                ),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    IconButton(
                      icon: const Icon(Icons.play_circle_filled, size: 50, color: Colors.green),
                      onPressed: _playSentence,
                    ),
                    IconButton(
                      icon: const Icon(Icons.delete_outline, size: 30, color: Colors.red),
                      onPressed: () => setState(() => _sentence.clear()),
                    ),
                  ],
                )
              ],
            ),
          ),
          
          // Word Banks
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                _buildSection("Who?", Colors.blue.shade100, _wordBank['Subjects']!),
                _buildSection("Doing What?", Colors.green.shade100, _wordBank['Verbs']!),
                _buildSection("To What?", Colors.purple.shade100, _wordBank['Objects']!),
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildSection(String title, Color color, List<String> words) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          const SizedBox(height: 10),
          Wrap(
            spacing: 10,
            runSpacing: 10,
            children: words.map((w) => ActionChip(
              label: Text(w),
              backgroundColor: Colors.white,
              onPressed: () => _addWord(w),
            )).toList(),
          )
        ],
      ),
    );
  }
}


import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../main.dart';
import '../../models.dart';
import '../../services.dart';

class CommunicationBoardScreen extends StatefulWidget {
  const CommunicationBoardScreen({super.key});

  @override
  State<CommunicationBoardScreen> createState() => _CommunicationBoardScreenState();
}

class _CommunicationBoardScreenState extends State<CommunicationBoardScreen> {
  String _selectedCategory = 'basic';
  final List<Map<String, String>> _sentence = [];

  final Map<String, List<Map<String, dynamic>>> _categories = {
    'basic': [
      {'emoji': '💧', 'en': 'Water', 'ta': 'தண்ணீர்', 'hi': 'पानी'},
      {'emoji': '🍱', 'en': 'Food', 'ta': 'உணவு', 'hi': 'खाना'},
      {'emoji': '🚽', 'en': 'Toilet', 'ta': 'கழிவறை', 'hi': 'शौचालय'},
      {'emoji': '🤝', 'en': 'Help', 'ta': 'உதவி', 'hi': 'मदद'},
    ],
    'feelings': [
      {'emoji': '😊', 'en': 'Happy', 'ta': 'மகிழ்ச்சி', 'hi': 'खुश'},
      {'emoji': '😢', 'en': 'Sad', 'ta': 'சோகம்', 'hi': 'दुखी'},
      {'emoji': '😠', 'en': 'Angry', 'ta': 'கோபம்', 'hi': 'गुस्सा'},
      {'emoji': '😴', 'en': 'Tired', 'ta': 'சோர்வு', 'hi': 'थका'},
    ],
    'family': [
      {'emoji': '👩', 'en': 'Mom', 'ta': 'அம்மா', 'hi': 'माँ'},
      {'emoji': '👨', 'en': 'Dad', 'ta': 'அப்பா', 'hi': 'पिता'},
      {'emoji': '🏠', 'en': 'Home', 'ta': 'வீடு', 'hi': 'घर'},
      {'emoji': '🏫', 'en': 'School', 'ta': 'பள்ளி', 'hi': 'स्कूल'},
    ]
  };

  void _addToSentence(Map<String, dynamic> item, Language lang) {
    final text = lang == Language.english ? item['en'] : lang == Language.tamil ? item['ta'] : item['hi'];
    AudioService().speak(text, lang);
    setState(() {
      if (_sentence.length < 5) {
        _sentence.add({'emoji': item['emoji'], 'text': text});
      }
    });
  }

  void _playSentence(Language lang) async {
    for (var item in _sentence) {
      await AudioService().speak(item['text']!, lang);
      await Future.delayed(const Duration(milliseconds: 800));
    }
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();
    final items = _categories[_selectedCategory]!;

    return Scaffold(
      backgroundColor: Colors.grey[50],
      appBar: AppBar(
        title: const Text("Comm. Board", style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
        backgroundColor: Colors.white,
        elevation: 0,
      ),
      body: Column(
        children: [
          // Sentence Strip
          Container(
            padding: const EdgeInsets.all(16),
            color: Colors.white,
            child: Row(
              children: [
                Expanded(
                  child: Container(
                    height: 80,
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(
                      color: Colors.grey[100],
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: Colors.grey.shade300),
                    ),
                    child: _sentence.isEmpty 
                      ? Center(child: Text("Tap icons to build sentence...", style: TextStyle(color: Colors.grey[400])))
                      : ListView.separated(
                          scrollDirection: Axis.horizontal,
                          itemCount: _sentence.length,
                          separatorBuilder: (_,__) => const SizedBox(width: 8),
                          itemBuilder: (context, index) {
                            return Container(
                              padding: const EdgeInsets.symmetric(horizontal: 12),
                              decoration: BoxDecoration(
                                color: Colors.white,
                                borderRadius: BorderRadius.circular(12),
                                boxShadow: [BoxShadow(color: Colors.black12, blurRadius: 4, offset: Offset(0,2))]
                              ),
                              child: Column(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: [
                                  Text(_sentence[index]['emoji']!, style: const TextStyle(fontSize: 24)),
                                  Text(_sentence[index]['text']!, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold)),
                                ],
                              ),
                            );
                          },
                        ),
                  ),
                ),
                const SizedBox(width: 8),
                Column(
                  children: [
                    IconButton(
                      icon: const Icon(Icons.play_circle_fill, color: Colors.green, size: 40),
                      onPressed: () => _playSentence(appState.language),
                    ),
                    IconButton(
                      icon: const Icon(Icons.backspace, color: Colors.red),
                      onPressed: () {
                        setState(() {
                          _sentence.clear();
                        });
                      },
                    ),
                  ],
                )
              ],
            ),
          ),

          // Categories
          SizedBox(
            height: 60,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              children: [
                _CategoryTab('basic', 'Basic Needs', _selectedCategory == 'basic', (v) => setState(() => _selectedCategory = v)),
                _CategoryTab('feelings', 'Feelings', _selectedCategory == 'feelings', (v) => setState(() => _selectedCategory = v)),
                _CategoryTab('family', 'Family & Places', _selectedCategory == 'family', (v) => setState(() => _selectedCategory = v)),
              ],
            ),
          ),

          // Grid
          Expanded(
            child: GridView.builder(
              padding: const EdgeInsets.all(16),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                childAspectRatio: 1.2,
                crossAxisSpacing: 16,
                mainAxisSpacing: 16,
              ),
              itemCount: items.length,
              itemBuilder: (context, index) {
                final item = items[index];
                final text = appState.language == Language.english ? item['en'] : 
                             appState.language == Language.tamil ? item['ta'] : item['hi'];
                
                return GestureDetector(
                  onTap: () => _addToSentence(item, appState.language),
                  child: Container(
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(20),
                      boxShadow: [
                        BoxShadow(color: Colors.teal.withOpacity(0.1), blurRadius: 10, offset: const Offset(0, 4))
                      ]
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(item['emoji'], style: const TextStyle(fontSize: 48)),
                        const SizedBox(height: 8),
                        Text(text, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

class _CategoryTab extends StatelessWidget {
  final String id;
  final String label;
  final bool isSelected;
  final Function(String) onTap;

  const _CategoryTab(this.id, this.label, this.isSelected, this.onTap);

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(right: 8),
      child: FilterChip(
        label: Text(label),
        selected: isSelected,
        onSelected: (_) => onTap(id),
        selectedColor: Colors.teal.shade100,
        checkmarkColor: Colors.teal,
        labelStyle: TextStyle(
          color: isSelected ? Colors.teal.shade900 : Colors.black87,
          fontWeight: FontWeight.bold
        ),
      ),
    );
  }
}

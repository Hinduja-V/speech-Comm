
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:confetti/confetti.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:animate_do/animate_do.dart';
import '../main.dart';
import '../models.dart';
import '../data.dart';
import '../services.dart';

class GameScreen extends StatefulWidget {
  final int levelId;
  const GameScreen({super.key, required this.levelId});

  @override
  State<GameScreen> createState() => _GameScreenState();
}

class _GameScreenState extends State<GameScreen> {
  late ConfettiController _confettiController;
  
  // Game State
  int _stage = 1;
  List<GameItem> _currentItems = [];
  GameItem? _targetItem;
  Set<String> _tappedItems = {};
  List<String> _completedPairs = [];
  String? _selectedMatchId;
  int _timeLeft = 30;
  Timer? _timer;
  int _score = 0;
  List<String?> _spellingInput = [];

  @override
  void initState() {
    super.initState();
    _confettiController = ConfettiController(duration: const Duration(seconds: 2));
    _initLevel();
  }

  @override
  void dispose() {
    _confettiController.dispose();
    _timer?.cancel();
    super.dispose();
  }

  void _initLevel() {
    final appState = context.read<AppState>();
    final allItems = [...AppData.items]..shuffle();
    
    setState(() {
      _tappedItems.clear();
      _completedPairs.clear();
      _selectedMatchId = null;
      _score = 0;
      _spellingInput = [];
      _timer?.cancel();
    });

    // Level Logic
    if (widget.levelId == 1 || widget.levelId == 2) {
      // Basic Learning
      int count = widget.levelId == 1 ? 4 : 6;
      _currentItems = allItems.take(count).toList();
      AudioService().speak(AppData.uiText['play']!.get(appState.language), appState.language);
    } 
    else if (widget.levelId == 3) {
      // Find It
      _currentItems = allItems.take(4).toList();
      _targetItem = _currentItems[0]; // Logic simplifies to picking first after shuffle
      _currentItems.shuffle(); // Shuffle again so target isn't always first
      
      Future.delayed(const Duration(seconds: 1), () {
        AudioService().speak("Find ${_targetItem!.names.get(appState.language)}", appState.language);
      });
    }
    else if (widget.levelId == 4 || widget.levelId == 5) {
      // Matching (Shadow Match)
      int pairCount = widget.levelId == 4 ? 2 : 3;
      _currentItems = allItems.take(pairCount).toList();
    }
    else if (widget.levelId == 6) {
      // Speed Round
      _currentItems = allItems.take(4).toList();
      _targetItem = _currentItems.first;
      _currentItems.shuffle();
      _timeLeft = 30;
      _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
        if (_timeLeft > 0) {
          setState(() => _timeLeft--);
        } else {
          timer.cancel();
          // Time over logic could go here
        }
      });
    }
    else if (widget.levelId == 7) {
      // Spelling
      _targetItem = allItems.first;
      _currentItems = [_targetItem!];
      int len = _targetItem!.spelling[appState.language]!.length;
      _spellingInput = List.filled(len, null);
    }
  }

  void _handleItemTap(GameItem item) {
    final appState = context.read<AppState>();

    // Logic: Learning
    if (widget.levelId <= 2) {
      AudioService().speak(item.names.get(appState.language), appState.language);
      setState(() {
        _tappedItems.add(item.id);
      });
      if (_tappedItems.length == _currentItems.length) _handleSuccess();
      return;
    }

    // Logic: Find It & Speed Round
    if (widget.levelId == 3 || widget.levelId == 6) {
      if (item.id == _targetItem?.id) {
        if (widget.levelId == 6) {
            // Speed round: next item
            _handleSuccess(autoAdvance: false);
            // Re-init for next round in speed mode effectively
            final all = [...AppData.items]..shuffle();
             setState(() {
               _currentItems = all.take(4).toList();
               _targetItem = _currentItems.first;
               _currentItems.shuffle();
             });
        } else {
           _handleSuccess();
        }
      } else {
        AudioService().playError();
      }
    }
  }

  void _handleMatch(String id, bool isShadow) {
    if (_completedPairs.contains(id)) return;

    if (_selectedMatchId == null) {
      setState(() => _selectedMatchId = id);
      AudioService().speak(
        _currentItems.firstWhere((i) => i.id == id).names.get(context.read<AppState>().language), 
        context.read<AppState>().language
      );
    } else {
      if (_selectedMatchId == id) {
        setState(() {
          _completedPairs.add(id);
          _selectedMatchId = null;
        });
        AudioService().playSuccess();
        if (_completedPairs.length == _currentItems.length) _handleSuccess();
      } else {
        AudioService().playError();
        setState(() => _selectedMatchId = null);
      }
    }
  }

  void _handleSpelling(String char) {
    int idx = _spellingInput.indexOf(null);
    if (idx != -1) {
      setState(() {
        _spellingInput[idx] = char;
      });
      
      final appState = context.read<AppState>();
      final correct = _targetItem!.spelling[appState.language]!;
      
      if (!_spellingInput.contains(null)) {
        if (_spellingInput.join() == correct.join()) {
          _handleSuccess();
        } else {
          AudioService().playError();
          Future.delayed(const Duration(seconds: 1), () {
            setState(() => _spellingInput = List.filled(correct.length, null));
          });
        }
      }
    }
  }

  void _handleSuccess({bool autoAdvance = true}) {
    _confettiController.play();
    AudioService().playSuccess();
    
    if (autoAdvance) {
      context.read<AppState>().addStars(3);
      // Wait for celebration then go back or next stage
      Future.delayed(const Duration(seconds: 3), () {
         if (mounted) Navigator.pop(context);
         context.read<AppState>().unlockLevel(widget.levelId + 1);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final appState = context.watch<AppState>();

    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        title: Text("Level ${widget.levelId} - Stage $_stage"),
        actions: [
          if (widget.levelId == 6)
            Center(child: Padding(
              padding: const EdgeInsets.only(right: 20),
              child: Text("⏱️ $_timeLeft", style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
            ))
        ],
      ),
      body: Stack(
        children: [
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: _buildLevelContent(appState),
          ),
          Align(
            alignment: Alignment.topCenter,
            child: ConfettiWidget(
              confettiController: _confettiController,
              blastDirectionality: BlastDirectionality.explosive,
              shouldLoop: false,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildLevelContent(AppState appState) {
    // 1. Learning (Flashcards)
    if (widget.levelId <= 2) {
      return GridView.builder(
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2, crossAxisSpacing: 10, mainAxisSpacing: 10,
        ),
        itemCount: _currentItems.length,
        itemBuilder: (context, index) {
          final item = _currentItems[index];
          final tapped = _tappedItems.contains(item.id);
          return GestureDetector(
            onTap: () => _handleItemTap(item),
            child: AnimatedContainer(
              duration: const Duration(milliseconds: 300),
              decoration: BoxDecoration(
                color: tapped ? Colors.green.shade50 : Colors.white,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: tapped ? Colors.green : Colors.grey.shade300, width: 3),
                boxShadow: [BoxShadow(color: Colors.black12, blurRadius: 4, offset: Offset(0,2))],
              ),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(item.image, style: const TextStyle(fontSize: 60)),
                  Text(item.names.get(appState.language), style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                  if (tapped) const Icon(Icons.check, color: Colors.green),
                ],
              ),
            ),
          );
        },
      );
    }

    // 3. Find It
    if (widget.levelId == 3 && _targetItem != null) {
      return Column(
        children: [
          Text("Find: ${_targetItem!.names.get(appState.language)}", style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
          const SizedBox(height: 20),
          Expanded(
            child: GridView.count(
              crossAxisCount: 2,
              mainAxisSpacing: 10,
              crossAxisSpacing: 10,
              children: _currentItems.map((item) => GestureDetector(
                onTap: () => _handleItemTap(item),
                child: Container(
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(20), border: Border.all(color: Colors.grey.shade200)),
                  child: Center(child: Text(item.image, style: const TextStyle(fontSize: 70))),
                ),
              )).toList(),
            ),
          )
        ],
      );
    }

    // 4 & 5. Matching (Shadows)
    if ((widget.levelId == 4 || widget.levelId == 5) && _currentItems.isNotEmpty) {
      return Row(
        children: [
          // Originals
          Expanded(child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: _currentItems.map((item) {
              final isDone = _completedPairs.contains(item.id);
              final isSelected = _selectedMatchId == item.id;
              return GestureDetector(
                onTap: isDone ? null : () => _handleMatch(item.id, false),
                child: AnimatedContainer(
                  duration: const Duration(milliseconds: 200),
                  margin: const EdgeInsets.all(8),
                  height: 100,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: isSelected ? Colors.blue : Colors.grey.shade300, width: 4),
                    opacity: isDone ? 0 : 1,
                  ),
                  child: Center(child: Text(item.image, style: const TextStyle(fontSize: 50))),
                ),
              );
            }).toList(),
          )),
          // Shadows
          Expanded(child: Column(
             mainAxisAlignment: MainAxisAlignment.center,
             children: [..._currentItems].reversed.map((item) {
               final isDone = _completedPairs.contains(item.id);
               final isSelected = _selectedMatchId == item.id; // Usually logic tracks which side, simplifying here
               return GestureDetector(
                 onTap: isDone ? null : () => _handleMatch(item.id, true),
                 child: AnimatedContainer(
                   duration: const Duration(milliseconds: 200),
                   margin: const EdgeInsets.all(8),
                   height: 100,
                   decoration: BoxDecoration(
                     color: Colors.grey.shade200,
                     borderRadius: BorderRadius.circular(16),
                     border: Border.all(color: isSelected ? Colors.blue : Colors.grey.shade300, width: 4),
                     opacity: isDone ? 0 : 1,
                   ),
                   child: Center(child: Text(item.image, style: TextStyle(fontSize: 50, color: Colors.black.withOpacity(0.2)))), // Simple shadow simulation
                 ),
               );
             }).toList(),
          )),
        ],
      );
    }

    // 7. Spelling
    if (widget.levelId == 7 && _targetItem != null) {
      final correct = _targetItem!.spelling[appState.language]!;
      final shuffled = [...correct]..shuffle();

      return Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          BounceInDown(child: Text(_targetItem!.image, style: const TextStyle(fontSize: 100))),
          const SizedBox(height: 40),
          Wrap(
            spacing: 10,
            children: List.generate(correct.length, (i) {
              return Container(
                width: 50, height: 60,
                decoration: BoxDecoration(border: Border(bottom: BorderSide(width: 3, color: Colors.grey.shade400))),
                alignment: Alignment.center,
                child: Text(_spellingInput[i] ?? '', style: const TextStyle(fontSize: 32, fontWeight: FontWeight.bold)),
              );
            }),
          ),
          const SizedBox(height: 40),
          Wrap(
            spacing: 10,
            runSpacing: 10,
            children: shuffled.asMap().entries.map((entry) {
              return GestureDetector(
                onTap: () => _handleSpelling(entry.value),
                child: Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Colors.yellow.shade400,
                    borderRadius: BorderRadius.circular(12),
                    boxShadow: [BoxShadow(color: Colors.orange.withOpacity(0.3), offset: const Offset(0, 4), blurRadius: 0)],
                  ),
                  child: Text(entry.value, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.brown)),
                ),
              );
            }).toList(),
          ),
          const SizedBox(height: 20),
          IconButton(
            icon: const Icon(Icons.refresh, size: 30, color: Colors.red),
            onPressed: () => setState(() => _spellingInput = List.filled(correct.length, null)),
          )
        ],
      );
    }

    return const Center(child: Text("Level Under Construction"));
  }
}

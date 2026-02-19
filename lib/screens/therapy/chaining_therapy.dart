
import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

class ChainingTherapyScreen extends StatefulWidget {
  const ChainingTherapyScreen({super.key});

  @override
  State<ChainingTherapyScreen> createState() => _ChainingTherapyScreenState();
}

class _ChainingTherapyScreenState extends State<ChainingTherapyScreen> {
  int _step = 1;
  final List<String> _parts = ['Ba', 'na', 'na'];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.purple.shade50,
      appBar: AppBar(title: const Text("Backward Chaining"), backgroundColor: Colors.transparent, elevation: 0),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(32.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Icon(LucideIcons.link, size: 64, color: Colors.purple),
              const SizedBox(height: 32),
              Container(
                padding: const EdgeInsets.all(40),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(32),
                  boxShadow: [BoxShadow(color: Colors.purple.withOpacity(0.1), blurRadius: 20)],
                ),
                child: Column(
                  children: [
                    Text(
                      _parts.sublist(_parts.length - _step).join(""),
                      style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold, letterSpacing: 2),
                    ),
                    const SizedBox(height: 16),
                    const Text("Say it loud!", style: TextStyle(color: Colors.grey, fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
              const SizedBox(height: 40),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: List.generate(3, (index) => Container(
                  margin: const EdgeInsets.symmetric(horizontal: 4),
                  width: 12, height: 12,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: index < _step ? Colors.purple : Colors.grey.shade300,
                  ),
                )),
              ),
              const SizedBox(height: 40),
              ElevatedButton.icon(
                onPressed: () {
                  setState(() {
                    if (_step < 3) _step++; else _step = 1;
                  });
                },
                icon: const Icon(Icons.arrow_forward),
                label: const Text("Next Step"),
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.purple,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
                  textStyle: const TextStyle(fontSize: 18),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                ),
              )
            ],
          ),
        ),
      ),
    );
  }
}

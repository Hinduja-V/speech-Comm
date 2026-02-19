
import 'package:flutter/material.dart';
import 'package:animate_do/animate_do.dart';

class OralMotorScreen extends StatefulWidget {
  const OralMotorScreen({super.key});

  @override
  State<OralMotorScreen> createState() => _OralMotorScreenState();
}

class _OralMotorScreenState extends State<OralMotorScreen> {
  int _index = 0;
  final List<Map<String, dynamic>> _exercises = [
    {'title': 'Big Smile', 'emoji': '😁', 'desc': 'Stretch your lips wide!'},
    {'title': 'Kiss Face', 'emoji': '😗', 'desc': 'Pucker your lips forward.'},
    {'title': 'Puff Cheeks', 'emoji': '🐡', 'desc': 'Hold air in your cheeks.'},
    {'title': 'Tongue Out', 'emoji': '😛', 'desc': 'Stick your tongue way out!'},
  ];

  @override
  Widget build(BuildContext context) {
    final ex = _exercises[_index];

    return Scaffold(
      backgroundColor: Colors.green.shade50,
      appBar: AppBar(title: const Text("Oral Motor"), backgroundColor: Colors.transparent, elevation: 0),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(32.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text("Exercise ${_index + 1}/${_exercises.length}", style: const TextStyle(color: Colors.grey)),
              const SizedBox(height: 20),
              BounceInDown(
                key: ValueKey(_index),
                child: Container(
                  padding: const EdgeInsets.all(40),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    shape: BoxShape.circle,
                    boxShadow: [BoxShadow(color: Colors.green.withOpacity(0.2), blurRadius: 30, spreadRadius: 10)]
                  ),
                  child: Text(ex['emoji'], style: const TextStyle(fontSize: 100)),
                ),
              ),
              const SizedBox(height: 40),
              FadeInUp(
                key: ValueKey('text-$_index'),
                child: Column(
                  children: [
                    Text(ex['title'], style: const TextStyle(fontSize: 32, fontWeight: FontWeight.bold, color: Colors.green)),
                    const SizedBox(height: 10),
                    Text(ex['desc'], style: const TextStyle(fontSize: 20, color: Colors.black54), textAlign: TextAlign.center),
                  ],
                ),
              ),
              const SizedBox(height: 60),
              ElevatedButton(
                onPressed: () {
                  setState(() {
                    _index = (_index + 1) % _exercises.length;
                  });
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.green,
                  padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 16),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30))
                ),
                child: const Text("Next Exercise", style: TextStyle(fontSize: 20, color: Colors.white)),
              )
            ],
          ),
        ),
      ),
    );
  }
}

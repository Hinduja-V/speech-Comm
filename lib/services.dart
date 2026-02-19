
import 'package:flutter/material.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:audioplayers/audioplayers.dart';
import 'package:speech_to_text/speech_to_text.dart' as stt;
import 'package:google_generative_ai/google_generative_ai.dart';
import 'models.dart';

/// Audio Service handles TTS and Sound Effects
class AudioService {
  static final AudioService _instance = AudioService._internal();
  factory AudioService() => _instance;
  AudioService._internal();

  final FlutterTts _tts = FlutterTts();
  final AudioPlayer _player = AudioPlayer();

  Future<void> init() async {
    await _tts.setLanguage("en-US");
    await _tts.setPitch(1.1);
    await _tts.setSpeechRate(0.5);
  }

  Future<void> speak(String text, Language lang) async {
    String code = "en-US";
    if (lang == Language.tamil) code = "ta-IN";
    if (lang == Language.hindi) code = "hi-IN";
    
    await _tts.setLanguage(code);
    await _tts.speak(text);
  }

  Future<void> playSuccess() async {
    // In a real app, use local assets. Here we simulate success sound or use a URL.
    // For demo stability without assets, we'll skip the actual file play or use a generic tone if possible
    // but AudioPlayer generally needs a source.
    // await _player.play(AssetSource('sounds/success.mp3'));
    debugPrint("🎵 Playing Success Sound");
  }

  Future<void> playError() async {
    debugPrint("🎵 Playing Error Sound");
  }
}

/// Speech Service handles Microphone input
class SpeechService {
  final stt.SpeechToText _speech = stt.SpeechToText();
  bool _isAvailable = false;

  Future<bool> init() async {
    _isAvailable = await _speech.initialize(
      onError: (e) => debugPrint('Speech Error: $e'),
      onStatus: (s) => debugPrint('Speech Status: $s'),
    );
    return _isAvailable;
  }

  Future<void> listen(
    Language lang, 
    Function(String) onResult, 
    Function(String) onFinal
  ) async {
    if (!_isAvailable) return;

    String localeId = "en_US";
    if (lang == Language.tamil) localeId = "ta_IN";
    if (lang == Language.hindi) localeId = "hi_IN";

    await _speech.listen(
      localeId: localeId,
      onResult: (val) {
        onResult(val.recognizedWords);
        if (val.finalResult) {
          onFinal(val.recognizedWords);
        }
      },
    );
  }

  Future<void> stop() async {
    await _speech.stop();
  }
}

/// AI Service for Insights and Pronunciation Analysis
class GeminiService {
  static const _apiKey = "YOUR_API_KEY_HERE"; // User must provide via Env in real app
  late GenerativeModel _model;

  GeminiService() {
    _model = GenerativeModel(model: 'gemini-pro', apiKey: _apiKey);
  }

  Future<String> getFeedback(String target, String spoken) async {
    if (_apiKey == "YOUR_API_KEY_HERE") return "Simulated AI: Good job!";
    
    final prompt = "A child tried to say '$target' but said '$spoken'. Give 1 short encouraging sentence.";
    try {
      final content = [Content.text(prompt)];
      final response = await _model.generateContent(content);
      return response.text ?? "Keep trying!";
    } catch (e) {
      return "Great effort!";
    }
  }
}

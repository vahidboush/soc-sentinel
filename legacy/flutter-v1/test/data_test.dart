// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Official repository: https://github.com/vahidboush/soc-sentinel
// Verifies every data file carries the VahidBoush watermark and has content.
// Runs with `flutter test` (dart:io is available in flutter_test on desktop).
import 'dart:convert';
import 'dart:io';
import 'package:flutter_test/flutter_test.dart';
import 'package:soc_sentinel/branding.dart';

void main() {
  test('all data files carry the VahidBoush watermark', () {
    final dir = Directory('assets/data');
    final files = dir.listSync().whereType<File>().toList();
    expect(files.length, greaterThanOrEqualTo(20));
    for (final f in files) {
      final doc = jsonDecode(f.readAsStringSync()) as Map<String, dynamic>;
      expect(doc['owner'], 'VahidBoush', reason: f.path);
      expect(doc['build_id'], Branding.buildId, reason: f.path);
    }
  });

  test('content counts are sane', () {
    Map<String, dynamic> load(String n) =>
        jsonDecode(File('assets/data/$n').readAsStringSync());
    expect((load('lessons.json')['sessions'] as List).length, 24);
    expect((load('lessons.json')['phases'] as List).length, 6);
    expect((load('branches.json')['branches'] as List).length, 18);
    expect((load('glossary.json')['terms'] as List).length, greaterThanOrEqualTo(40));
    expect((load('quizzes.json')['questions'] as List).length, greaterThanOrEqualTo(25));
    expect((load('rules.json')['rules'] as List).length, greaterThanOrEqualTo(10));
    expect((load('labs.json')['labs'] as List).length, greaterThanOrEqualTo(10));
    expect((load('exams.json')['exams'] as List).length, greaterThanOrEqualTo(6));
    expect((load('mitre.json')['tactics'] as List).length, greaterThanOrEqualTo(15));
    expect(load('mitre.json')['attck_version'], contains('v19'));
    expect((load('playbooks.json')['playbooks'] as List).length, greaterThanOrEqualTo(5));
    expect((load('logs.json')['samples'] as List).length, greaterThanOrEqualTo(5));
    expect((load('intrusion_vectors.json')['vectors'] as List).length, greaterThanOrEqualTo(18));
    expect((load('detection_coverage.json')['coverage'] as List).length, greaterThanOrEqualTo(12));
    expect((load('framework.json')['nist_csf_2_functions'] as List).length, 6);
    expect((load('framework.json')['breach_stats'] as List).length, greaterThanOrEqualTo(5));
    expect((load('platforms.json')['platforms'] as List).length, greaterThanOrEqualTo(4));
    expect((load('redteam.json')['topics'] as List).length, greaterThanOrEqualTo(5));
    expect((load('case_studies.json')['cases'] as List).length, greaterThanOrEqualTo(18));
    expect((load('case_studies.json')['actors'] as List).length, greaterThanOrEqualTo(4));
    expect((load('solutions.json')['solutions'] as List).length, greaterThanOrEqualTo(9));
    expect((load('academy.json')['faculties'] as List).length, greaterThanOrEqualTo(6));
    expect((load('academy.json')['soc100'] as List).length, 100);
    for (final c in load('case_studies.json')['cases']) {
      final m = c as Map<String, dynamic>;
      expect((m['attribution'] as String).isNotEmpty, true, reason: m['id']);
      expect((m['first_options_en'] as List).length, 3, reason: m['id']);
    }
    for (final s in load('solutions.json')['solutions']) {
      final m = s as Map<String, dynamic>;
      expect((m['steps_windows_en'] as String).isNotEmpty, true, reason: m['id']);
      expect((m['steps_linux_en'] as String).isNotEmpty, true, reason: m['id']);
      expect((m['verify_en'] as String).isNotEmpty, true, reason: m['id']);
    }
    expect((load('leadership.json')['sections'] as List).length, greaterThanOrEqualTo(8));
    expect((load('redteam.json')['ethics_en'] as String).contains('DEFENSIVE'), true);
    final totalTech = (load('mitre.json')['tactics'] as List).fold<int>(0, (s, t) => s + ((t['techniques'] as List?)?.length ?? 0));
    expect(totalTech, greaterThanOrEqualTo(45));
    final tools = load('tools.json')['tools'] as List;
    expect(tools.length, greaterThanOrEqualTo(20));
    for (final t in tools) {
      final m = t as Map<String, dynamic>;
      expect((m['purpose_en'] as String).isNotEmpty, true, reason: m['name']);
      expect((m['platform'] as String).isNotEmpty, true, reason: m['name']);
      expect((m['url'] as String).startsWith('https://'), true, reason: m['name']);
    }
    expect((load('tools.json')['tools'] as List).length, greaterThanOrEqualTo(10));
  });

  test('every quiz question has a valid answer index', () {
    final qs = jsonDecode(File('assets/data/quizzes.json').readAsStringSync())['questions'] as List;
    for (final q in qs) {
      final m = q as Map<String, dynamic>;
      expect(m['answer'], isA<int>());
      expect(m['answer'], greaterThanOrEqualTo(0));
      expect(m['answer'], lessThan((m['options_en'] as List).length));
      expect((m['q_en'] as String).isNotEmpty, true);
      expect((m['q_fa'] as String).isNotEmpty, true);
    }
  });
}

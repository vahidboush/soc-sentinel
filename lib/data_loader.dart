// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Official repository: https://github.com/vahidboush/soc-sentinel
import 'dart:convert';
import 'package:flutter/services.dart' show rootBundle;
import 'branding.dart';

/// Loads the JSON content bundles in assets/data/ and verifies the ownership
/// watermark in each one. This is an integrity *marker*, not DRM and not
/// surveillance: it only reads local bundled files, never the network.
/// If a file's `owner` / `build_id` do not match [Branding], the app shows a
/// warning instead of silently serving copied/tampered content.
class DataBundle {
  final Map<String, dynamic> lessons;
  final Map<String, dynamic> glossary;
  final Map<String, dynamic> quizzes;
  final Map<String, dynamic> rules;
  final Map<String, dynamic> labs;
  final Map<String, dynamic> exams;
  final Map<String, dynamic> mitre;
  final Map<String, dynamic> playbooks;
  final Map<String, dynamic> branches;
  final Map<String, dynamic> logs;
  final Map<String, dynamic> tools;
  final Map<String, dynamic> vectors;
  final Map<String, dynamic> coverage;
  final Map<String, dynamic> framework;
  final Map<String, dynamic> platforms;
  final Map<String, dynamic> redteam;
  final Map<String, dynamic> leadership;
  final Map<String, dynamic> caseStudies;
  final Map<String, dynamic> solutions;
  final Map<String, dynamic> academy;
  final bool integrityOk;
  final List<String> integrityProblems;

  const DataBundle({
    required this.lessons,
    required this.glossary,
    required this.quizzes,
    required this.rules,
    required this.labs,
    required this.exams,
    required this.mitre,
    required this.playbooks,
    required this.branches,
    required this.logs,
    required this.tools,
    required this.vectors,
    required this.coverage,
    required this.framework,
    required this.platforms,
    required this.redteam,
    required this.leadership,
    required this.caseStudies,
    required this.solutions,
    required this.academy,
    required this.integrityOk,
    required this.integrityProblems,
  });

  static Future<Map<String, dynamic>> _load(String path) async {
    final raw = await rootBundle.loadString(path);
    return jsonDecode(raw) as Map<String, dynamic>;
  }

  static bool _check(Map<String, dynamic> doc, List<String> problems, String name) {
    var ok = true;
    if (doc['owner'] != Branding.owner) {
      problems.add('$name: owner is ${doc['owner']}, expected ${Branding.owner}');
      ok = false;
    }
    if (doc['build_id'] != Branding.buildId) {
      problems.add('$name: build_id is ${doc['build_id']}, expected ${Branding.buildId}');
      ok = false;
    }
    return ok;
  }

  static Future<DataBundle> load() async {
    final problems = <String>[];
    var ok = true;
    final lessons = await _load('assets/data/lessons.json');
    final glossary = await _load('assets/data/glossary.json');
    final quizzes = await _load('assets/data/quizzes.json');
    final rules = await _load('assets/data/rules.json');
    final labs = await _load('assets/data/labs.json');
    final exams = await _load('assets/data/exams.json');
    final mitre = await _load('assets/data/mitre.json');
    final playbooks = await _load('assets/data/playbooks.json');
    final branches = await _load('assets/data/branches.json');
    final logs = await _load('assets/data/logs.json');
    final tools = await _load('assets/data/tools.json');
    final vectors = await _load('assets/data/intrusion_vectors.json');
    final coverage = await _load('assets/data/detection_coverage.json');
    final framework = await _load('assets/data/framework.json');
    final platforms = await _load('assets/data/platforms.json');
    final redteam = await _load('assets/data/redteam.json');
    final leadership = await _load('assets/data/leadership.json');
    final caseStudies = await _load('assets/data/case_studies.json');
    final solutions = await _load('assets/data/solutions.json');
    final academy = await _load('assets/data/academy.json');
    for (final e in {
      'lessons': lessons, 'glossary': glossary, 'quizzes': quizzes,
      'rules': rules, 'labs': labs, 'exams': exams,
      'mitre': mitre, 'playbooks': playbooks, 'branches': branches,
      'logs': logs, 'tools': tools, 'vectors': vectors,
      'coverage': coverage, 'framework': framework, 'platforms': platforms,
      'redteam': redteam, 'leadership': leadership,
      'caseStudies': caseStudies, 'solutions': solutions, 'academy': academy,
    }.entries) {
      if (!_check(e.value, problems, e.key)) ok = false;
    }
    return DataBundle(
      lessons: lessons, glossary: glossary, quizzes: quizzes, rules: rules,
      labs: labs, exams: exams, mitre: mitre, playbooks: playbooks,
      branches: branches, logs: logs, tools: tools,
      vectors: vectors, coverage: coverage, framework: framework,
      platforms: platforms,
      redteam: redteam, leadership: leadership,
      caseStudies: caseStudies, solutions: solutions, academy: academy,
      integrityOk: ok, integrityProblems: problems,
    );
  }
}

// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Data tests: every bundled JSON file parses, carries the owner + build_id
// watermark, and holds the expected content counts. A broken or tampered
// data file must fail the test run, never ship silently.
import {FILES, counts, data, validateData} from '../src/data';
import {BRAND} from '../src/branding';

describe('bundled data', () => {
  it('has all 20 data files', () => {
    expect(Object.keys(FILES).sort()).toEqual([
      'academy',
      'branches',
      'case_studies',
      'detection_coverage',
      'exams',
      'framework',
      'glossary',
      'intrusion_vectors',
      'labs',
      'leadership',
      'lessons',
      'logs',
      'mitre',
      'platforms',
      'playbooks',
      'quizzes',
      'redteam',
      'rules',
      'solutions',
      'tools',
    ]);
  });

  it('passes watermark validation', () => {
    expect(() => validateData()).not.toThrow();
  });

  it('matches the branding version', () => {
    expect(BRAND.version).toMatch(/^\d+\.\d+\.\d+$/);
    expect(BRAND.buildId).toBe(`SOCS-${BRAND.version}-VahidBoush`);
    expect(BRAND.owner).toBe('VahidBoush');
  });

  it('holds the expected content counts', () => {
    expect(counts.branches).toBe(18);
    expect(counts.vectors).toBe(20);
    expect(counts.rules).toBe(18);
    expect(counts.cases).toBe(20);
    expect(counts.solutions).toBe(10);
    expect(counts.glossary).toBe(66);
    expect(counts.questions).toBe(40);
    expect(counts.labs).toBe(16);
    expect(counts.exams).toBe(12);
    expect(counts.tools).toBe(28);
    expect(counts.tactics).toBe(16); // 15 v19 tactics + v18 history entry
    expect(counts.cheatSheets).toBe(12);
    expect(counts.soc100).toBe(100);
  });

  it('keeps mitre attck_version untouched by the version bump', () => {
    const mitre = FILES.mitre as Record<string, unknown>;
    expect(mitre.attck_version).toBe('ATT&CK v19 (2026-04-28)');
  });

  it('every detection rule has ATT&CK + log source + severity + response', () => {
    for (const rule of data.rules) {
      expect(rule.attck).toBeTruthy();
      expect(rule.log_source).toBeTruthy();
      expect(rule.severity).toBeTruthy();
      expect(rule.response_path).toBeTruthy();
    }
  });

  it('every quiz question has 4 options and a valid answer index', () => {
    for (const q of data.questions) {
      expect((q.options_en as unknown[]).length).toBe(4);
      expect((q.options_fa as unknown[]).length).toBe(4);
      expect(Number(q.answer)).toBeGreaterThanOrEqual(0);
      expect(Number(q.answer)).toBeLessThan(4);
    }
  });

  it('every glossary term is bilingual', () => {
    for (const term of data.glossary) {
      expect(term.term).toBeTruthy();
      expect(term.term_fa).toBeTruthy();
      expect(term.def_en).toBeTruthy();
      expect(term.def_fa).toBeTruthy();
    }
  });

  it('every case study has a vector, impact and lesson', () => {
    for (const c of data.cases) {
      expect(c.vector_en).toBeTruthy();
      expect(c.impact_en).toBeTruthy();
      expect(c.lesson_en).toBeTruthy();
      expect(c.attck).toBeTruthy();
    }
  });
});

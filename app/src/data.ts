// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Data layer: all content is bundled JSON (single-sourced at repo-root
// assets/data/, copied here by `npm run sync-data`). Every file carries the
// owner + build_id watermark; a mismatch is a hard error, never silent.
import {BRAND} from './branding';

import academy from './data/academy.json';
import branches from './data/branches.json';
import caseStudies from './data/case_studies.json';
import detectionCoverage from './data/detection_coverage.json';
import exams from './data/exams.json';
import framework from './data/framework.json';
import glossary from './data/glossary.json';
import intrusionVectors from './data/intrusion_vectors.json';
import labs from './data/labs.json';
import leadership from './data/leadership.json';
import lessons from './data/lessons.json';
import logs from './data/logs.json';
import mitre from './data/mitre.json';
import platforms from './data/platforms.json';
import playbooks from './data/playbooks.json';
import quizzes from './data/quizzes.json';
import redteam from './data/redteam.json';
import rules from './data/rules.json';
import solutions from './data/solutions.json';
import tools from './data/tools.json';

export type DataFile = {
  owner: string;
  build_id: string;
  version?: string;
  [key: string]: unknown;
};

export const FILES: Record<string, DataFile> = {
  academy,
  branches,
  case_studies: caseStudies,
  detection_coverage: detectionCoverage,
  exams,
  framework,
  glossary,
  intrusion_vectors: intrusionVectors,
  labs,
  leadership,
  lessons,
  logs,
  mitre,
  platforms,
  playbooks,
  quizzes,
  redteam,
  rules,
  solutions,
  tools,
} as Record<string, DataFile>;

/** Throws on a watermark mismatch — content must be authentic. */
export function validateData(): void {
  for (const [name, file] of Object.entries(FILES)) {
    if (file.owner !== BRAND.owner) {
      throw new Error(`data/${name}.json: owner mismatch (${file.owner})`);
    }
    if (file.build_id !== BRAND.buildId) {
      throw new Error(`data/${name}.json: build_id mismatch (${file.build_id})`);
    }
  }
}

export type AnyItem = Record<string, unknown>;

function list<T extends AnyItem>(file: DataFile, key: string): T[] {
  const v = file[key];
  if (!Array.isArray(v)) throw new Error(`data file missing list "${key}"`);
  return v as T[];
}

export const data = {
  academy,
  branches: list(branches, 'branches'),
  cases: list(caseStudies, 'cases'),
  coverage: list(detectionCoverage, 'coverage'),
  exams: list(exams, 'exams'),
  framework,
  glossary: list(glossary, 'terms'),
  vectors: list(intrusionVectors, 'vectors'),
  labs: list(labs, 'labs'),
  leadership: list(leadership, 'sections'),
  lessons,
  logs: list(logs, 'samples'),
  mitre,
  platforms: list(platforms, 'platforms'),
  playbooks: list(playbooks, 'playbooks'),
  questions: list(quizzes, 'questions'),
  redteam: list(redteam, 'topics'),
  rules: list(rules, 'rules'),
  solutions: list(solutions, 'solutions'),
  tools: list(tools, 'tools'),
};

export const counts = {
  branches: data.branches.length,
  vectors: data.vectors.length,
  rules: data.rules.length,
  labs: data.labs.length,
  exams: data.exams.length,
  tools: data.tools.length,
  cases: data.cases.length,
  solutions: data.solutions.length,
  glossary: data.glossary.length,
  questions: data.questions.length,
  tactics: (mitre.tactics as unknown[]).length,
  techniques: (mitre.tactics as AnyItem[]).reduce(
    (n, t) => n + (Array.isArray(t.techniques) ? t.techniques.length : 0),
    0,
  ),
  cheatSheets: (academy.cheat_sheets as unknown[]).length,
  soc100: (academy.soc100 as unknown[]).length,
  playbooks: data.playbooks.length,
  logs: data.logs.length,
  leadership: data.leadership.length,
  redteam: data.redteam.length,
  platforms: data.platforms.length,
  framework: (framework.nist_csf_2_functions as unknown[]).length,
};

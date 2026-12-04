// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Collection registry: every browsable data file, how to title/search it, and
// how to show it. The Detail screen renders any item from this registry, so
// adding a new data file means adding one entry here — not a new screen.
import {data, AnyItem} from './data';
import {pick, pickList} from './i18n';
import type {Lang} from './theme';

export type CollectionId =
  | 'branches'
  | 'vectors'
  | 'rules'
  | 'labs'
  | 'exams'
  | 'tools'
  | 'cases'
  | 'solutions'
  | 'glossary'
  | 'playbooks'
  | 'framework'
  | 'logs'
  | 'leadership'
  | 'redteam'
  | 'platforms';

export type Collection = {
  id: CollectionId;
  titleKey: 'branches' | 'vectors' | 'rules' | 'labs' | 'exams' | 'tools' | 'cases' | 'solutions' | 'glossary' | 'playbooks' | 'framework' | 'logs' | 'leadership' | 'redteam' | 'platforms';
  items: AnyItem[];
  itemId: (item: AnyItem, index: number) => string;
  title: (item: AnyItem, lang: Lang) => string;
  subtitle: (item: AnyItem, lang: Lang) => string;
  badge?: (item: AnyItem) => string | undefined;
  badgeColor?: (item: AnyItem) => string | undefined;
  searchText: (item: AnyItem) => string;
};

const byIndex = (_: AnyItem, i: number) => String(i);

export const COLLECTIONS: Record<CollectionId, Collection> = {
  branches: {
    id: 'branches',
    titleKey: 'branches',
    items: data.branches,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'desc', lang),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.desc_en} ${it.desc_fa}`,
  },
  vectors: {
    id: 'vectors',
    titleKey: 'vectors',
    items: data.vectors,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'how', lang),
    badge: it => String(it.attck_id ?? ''),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.attck_id} ${it.tactic} ${it.how_en}`,
  },
  rules: {
    id: 'rules',
    titleKey: 'rules',
    items: data.rules,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'desc', lang),
    badge: it => String(it.severity ?? ''),
    searchText: it => `${it.id} ${it.title_en} ${it.attck} ${it.query_en} ${it.log_source}`,
  },
  labs: {
    id: 'labs',
    titleKey: 'labs',
    items: data.labs,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'desc', lang) || `${it.level ?? ''} · ${it.est_hours ?? ''}h`,
    badge: it => String(it.level ?? ''),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.level} ${it.tools}`,
  },
  exams: {
    id: 'exams',
    titleKey: 'exams',
    items: data.exams,
    itemId: (it, i) => String(it.name ?? i),
    title: (it, lang) => (lang === 'fa' && it.name_fa ? String(it.name_fa) : String(it.name)),
    subtitle: (it, lang) => pick(it, 'focus', lang),
    badge: it => String(it.provider ?? ''),
    searchText: it => `${it.name} ${it.provider} ${it.focus_en}`,
  },
  tools: {
    id: 'tools',
    titleKey: 'tools',
    items: data.tools,
    itemId: (it, i) => String(it.name ?? i),
    title: it => String(it.name),
    subtitle: (it, lang) => pick(it, 'purpose', lang),
    badge: it => String(it.category ?? ''),
    searchText: it => `${it.name} ${it.category} ${it.platform} ${it.purpose_en}`,
  },
  cases: {
    id: 'cases',
    titleKey: 'cases',
    items: data.cases,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'vector', lang),
    badge: it => String(it.year ?? ''),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.victim_en} ${it.attacker_en} ${it.year} ${it.attck}`,
  },
  solutions: {
    id: 'solutions',
    titleKey: 'solutions',
    items: data.solutions,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'problem', lang),
    badge: it => String(it.stops_attck ?? ''),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.problem_en} ${it.stops_attck}`,
  },
  glossary: {
    id: 'glossary',
    titleKey: 'glossary',
    items: data.glossary,
    itemId: (it, i) => String(it.term ?? i),
    title: (it, lang) => (lang === 'fa' ? String(it.term_fa ?? it.term) : String(it.term)),
    subtitle: (it, lang) => pick(it, 'def', lang),
    searchText: it => `${it.term} ${it.term_fa} ${it.def_en} ${it.def_fa}`,
  },
  playbooks: {
    id: 'playbooks',
    titleKey: 'playbooks',
    items: data.playbooks,
    itemId: byIndex,
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => (pickList(it, 'steps', lang)[0] ?? ''),
    searchText: it => `${it.title_en} ${it.title_fa}`,
  },
  framework: {
    id: 'framework',
    titleKey: 'framework',
    items: (data.framework.nist_csf_2_functions as AnyItem[]).concat(
      ((data.framework as unknown as Record<string, unknown>).incident_response as AnyItem[] | undefined) ?? [],
    ),
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'desc', lang),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.desc_en}`,
  },
  logs: {
    id: 'logs',
    titleKey: 'logs',
    items: data.logs,
    itemId: byIndex,
    title: it => String(it.format),
    subtitle: (it, lang) => pick(it, 'sample', lang),
    searchText: it => `${it.format} ${it.sample_en}`,
  },
  leadership: {
    id: 'leadership',
    titleKey: 'leadership',
    items: data.leadership,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'desc', lang),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.desc_en}`,
  },
  redteam: {
    id: 'redteam',
    titleKey: 'redteam',
    items: data.redteam,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'desc', lang),
    badge: it => String(it.attck ?? ''),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.attck} ${it.desc_en}`,
  },
  platforms: {
    id: 'platforms',
    titleKey: 'platforms',
    items: data.platforms,
    itemId: (it, i) => String(it.id ?? i),
    title: (it, lang) => pick(it, 'title', lang),
    subtitle: (it, lang) => pick(it, 'desc', lang),
    searchText: it => `${it.title_en} ${it.title_fa} ${it.desc_en}`,
  },
};

/** Fields never shown raw in the detail view. */
export const HIDDEN_DETAIL_KEYS = new Set([
  'id',
  'owner',
  'build_id',
  'app',
  'version',
  'repo',
  'copyright',
  'sources_checked',
]);

/** Human label for a raw JSON key. */
export function labelFor(key: string): string {
  return key
    .replace(/_en$/, '')
    .replace(/_fa$/, '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

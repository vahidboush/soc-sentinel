// SOC Sentinel Academy by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Official repository: https://github.com/vahidboush/soc-sentinel
// Academy pages: faculties, case studies, solutions, flashcards, daily,
// timeline builder, health score, phishing spotter, cheat sheets, games,
// interview prep, exam planner. All content is bundled and offline.
// Progress is kept in-session in v1; saved progress lands in v1.1.
import 'package:material_ui/material_ui.dart';
import 'branding.dart';
import 'data_loader.dart';
// Local copies of the shared helpers (main.dart's are library-private).
String pickStr(Map<String, dynamic> m, bool fa, String en, String faKey) {
  if (fa && m[faKey] is String && (m[faKey] as String).isNotEmpty) {
    return m[faKey] as String;
  }
  return (m[en] ?? '') as String;
}

Widget sectionTitle(BuildContext context, String text) => Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
      child: Text(text, style: Theme.of(context).textTheme.titleLarge),
    );

Widget footer(BuildContext context, bool fa) => Padding(
      padding: const EdgeInsets.all(16),
      child: Text(
        'SOC Sentinel by VahidBoush  •  ${Branding.buildId}  •  ${Branding.repoShort}',
        style: Theme.of(context).textTheme.bodySmall,
        textAlign: TextAlign.center,
      ),
    );

String _t(Map<String, dynamic> m, bool fa, String en, String faKey) =>
    pickStr(m, fa, en, faKey);

Widget _card(BuildContext context, Widget child) => Card(
      margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
      child: Padding(padding: const EdgeInsets.all(14), child: child),
    );

class AcademyPage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const AcademyPage({super.key, required this.data, required this.fa});
  @override
  State<AcademyPage> createState() => _AcademyPageState();
}

class _AcademyPageState extends State<AcademyPage> {
  final Set<int> _done100 = {};
  @override
  Widget build(BuildContext context) {
    final fa = widget.fa;
    final a = widget.data.academy;
    final faculties = a['faculties'] as List;
    final plan = a['study_plan'] as List;
    final career = a['career_map'] as List;
    final soc100 = a['soc100'] as List;
    final extras = a['extras'] as Map<String, dynamic>;
    return Scaffold(
      appBar: AppBar(
          title: Text(fa
              ? 'آکادمی سنتینل ساک — وحید بوش'
              : 'SOC Sentinel Academy by VahidBoush')),
      body: ListView(
        children: [
          _card(context, Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(fa ? 'آموزشگاه کامل' : 'A complete academy',
                  style: Theme.of(context).textTheme.titleLarge),
              const SizedBox(height: 6),
              Text(fa
                  ? '۷ دانشکده، ۴ سطح (مبتدی تا ارشد)، برنامه‌ی ۲۴ هفته‌ای از صفر تا تحلیلگر ساک و سپس سرپرست. گواهی اتمام داخل اپ صادر می‌شود — گواهی آزمونی معتبر نیست.'
                  : '7 faculties, 4 levels (Beginner to Expert/Lead), a 24-week plan from zero to SOC analyst and then lead. An in-app completion certificate is issued — it is not an accredited exam certificate.'),
              const SizedBox(height: 6),
              Text(
                  _t(a, fa, 'certificate_note_en', 'certificate_note_fa'),
                  style: Theme.of(context).textTheme.bodySmall),
            ],
          )),
          sectionTitle(context, fa ? 'دانشکده‌ها' : 'Faculties'),
          for (final f in faculties)
            ExpansionTile(
              leading: const Icon(Icons.school),
              title: Text(_t(f as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
              subtitle: Text((f['levels'] as List).join(' → ')),
              children: [Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(_t(f, fa, 'desc_en', 'desc_fa')),
              )],
            ),
          sectionTitle(context, fa ? 'برنامه‌ی ۲۴ هفته‌ای' : '24-Week Study Plan'),
          for (final p in plan)
            ListTile(
              leading: const Icon(Icons.calendar_month),
              title: Text('${p['week']} — ${_t(p as Map<String, dynamic>, fa, 'title_en', 'title_fa')}'),
              subtitle: Text(_t(p, fa, 'desc_en', 'desc_fa')),
            ),
          sectionTitle(context, fa ? 'حالت معلم' : 'Teacher Mode'),
          for (final t in a['teacher_mode'] as List)
            _card(context, Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(_t(t as Map<String, dynamic>, fa, 'title_en', 'title_fa'),
                    style: Theme.of(context).textTheme.titleMedium),
                Text(_t(t, fa, 'desc_en', 'desc_fa')),
              ],
            )),
          sectionTitle(context, fa ? 'نقشه‌ی شغلی' : 'Career Map'),
          for (final c in career)
            ListTile(
              leading: const Icon(Icons.trending_up),
              title: Text(_t(c as Map<String, dynamic>, fa, 'step_en', 'step_fa')),
              subtitle: Text(_t(c, fa, 'desc_en', 'desc_fa')),
            ),
          sectionTitle(context,
              'SOC Sentinel 100 — ${_done100.length}/100'),
          Text(fa
              ? '۱۰۰ چیزی که هر تحلیلگر ساک باید بداند — تیک بزن.'
              : 'The 100 things every SOC analyst must know — check them off.',
              style: Theme.of(context).textTheme.bodySmall),
          for (final item in soc100)
            CheckboxListTile(
              title: Text(_t(item as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
              value: _done100.contains(item['n']),
              onChanged: (v) => setState(() {
                if (v == true) {
                  _done100.add(item['n'] as int);
                } else {
                  _done100.remove(item['n']);
                }
              }),
            ),
          sectionTitle(context, fa ? 'بیشتر' : 'More Academy Tracks'),
          for (final key in [
            'wellness', 'ethics', 'zero_trust', 'managers', 'family',
            'english', 'history', 'salary', 'budget', 'checklists',
            'industries', 'cookbook', 'secure_coding', 'hunting_notes',
            'evidence', 'mobile_gap', 'mentors', 'api', 'forensics_win',
            'forensics_lin',
          ])
            _card(context, Text(extras['${key}_en'] as String? ?? '',
                style: Theme.of(context).textTheme.bodyMedium)),
          footer(context, fa),
        ],
      ),
    );
  }
}

class CaseStudiesPage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const CaseStudiesPage({super.key, required this.data, required this.fa});
  @override
  State<CaseStudiesPage> createState() => _CaseStudiesPageState();
}

class _CaseStudiesPageState extends State<CaseStudiesPage> {
  final Map<String, int> _answers = {};
  @override
  Widget build(BuildContext context) {
    final fa = widget.fa;
    final cases = widget.data.caseStudies['cases'] as List;
    final actors = widget.data.caseStudies['actors'] as List;
    return Scaffold(
      appBar: AppBar(
          title: Text(fa ? 'مطالعات موردی واقعی' : 'Real Case Studies')),
      body: ListView(
        children: [
          _card(context, Text(fa
              ? 'فقط موارد عمومی. بدون داده‌ی لو رفته‌ی شخصی، بدون اعتبارنامه و بدون آموزش بازتولید حمله. انتساب‌ها طبق گزارش‌های عمومی است.'
              : 'Public cases only. No leaked personal data, no credentials, no attack reproduction. Attributions are as publicly reported.')),
          sectionTitle(context, fa ? 'بازیگران تهدید' : 'Threat Actors'),
          for (final ac in actors)
            ListTile(
              leading: const Icon(Icons.person),
              title: Text(ac['name'] as String? ?? ''),
              subtitle: Text(
                  '${ac['type'] ?? ''} • ${_t(ac as Map<String, dynamic>, fa, 'fav_en', 'fav_fa')}'),
            ),
          sectionTitle(context, fa ? 'موارد (${cases.length})' : 'Cases (${cases.length})'),
          for (final c in cases)
            _caseCard(c as Map<String, dynamic>),
          footer(context, fa),
        ],
      ),
    );
  }

  Widget _caseCard(Map<String, dynamic> c) {
    final fa = widget.fa;
    final id = c['id'] as String;
    final picked = _answers[id];
    return _card(context, Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('${c['year']} — ${_t(c, fa, 'title_en', 'title_fa')}',
            style: Theme.of(context).textTheme.titleMedium),
        Text('${fa ? 'قربانی' : 'Victim'}: ${c['victim_en']}'),
        Text('${fa ? 'مهاجم' : 'Attacker'}: ${c['attacker_en']} (${c['attribution']})'),
        Text('${fa ? 'بردار' : 'Vector'}: ${_t(c, fa, 'vector_en', 'vector_fa')}'),
        Text('ATT&CK: ${(c['attck'] as String? ?? '')}'),
        const SizedBox(height: 6),
        Text('${fa ? 'تاثیر' : 'Impact'}: ${_t(c, fa, 'impact_en', 'impact_fa')}'),
        Text('${fa ? 'درس ساک' : 'SOC lesson'}: ${_t(c, fa, 'lesson_en', 'lesson_fa')}'),
        Text('${fa ? 'پیشگیری' : 'Prevention'}: ${_t(c, fa, 'prevention_en', 'prevention_fa')}'),
        const SizedBox(height: 8),
        Text(_t(c, fa, 'first_q_en', 'first_q_fa'),
            style: const TextStyle(fontWeight: FontWeight.bold)),
        RadioGroup<int>(
          groupValue: picked,
          onChanged: (v) => setState(() => _answers[id] = v!),
          child: Column(
            children: [
              for (var i = 0; i < (c['first_options_en'] as List).length; i++)
                RadioListTile<int>(
                  title: Text((c['first_options_en'] as List)[i] as String,
                      style: TextStyle(
                          color: picked != null && i == (c['first_answer'] as int)
                              ? Colors.green
                              : null)),
                  value: i,
                ),
            ],
          ),
        ),
        if (picked != null)
          Text(picked == c['first_answer']
              ? (fa ? 'درست!' : 'Correct!')
              : (fa ? 'اشتباه — گزینه‌ی درست را ببین.' : 'Not quite — the green option is correct.')),
      ],
    ));
  }
}

class SolutionsPage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const SolutionsPage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final solutions = data.solutions['solutions'] as List;
    return Scaffold(
      appBar: AppBar(
          title: Text(fa
              ? 'راهکارهای عملی و فنی'
              : 'Practical Real-World Solutions')),
      body: ListView(
        children: [
          for (final s in solutions)
            ExpansionTile(
              leading: const Icon(Icons.build),
              title: Text(_t(s as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
              subtitle: Text('ATT&CK: ${s['stops_attck'] ?? ''}'),
              children: [
                _solRow(context, fa ? 'مشکل' : 'Problem',
                    _t(s, fa, 'problem_en', 'problem_fa')),
                _solRow(context, 'Windows',
                    _t(s, fa, 'steps_windows_en', 'steps_windows_en')),
                _solRow(context, 'Linux',
                    _t(s, fa, 'steps_linux_en', 'steps_linux_en')),
                _solRow(context, fa ? 'بررسی' : 'Verify',
                    _t(s, fa, 'verify_en', 'verify_fa')),
                _solRow(context, fa ? 'ابزار رایگان' : 'Free tools',
                    _t(s, fa, 'free_tools_en', 'free_tools_fa')),
              ],
            ),
          footer(context, fa),
        ],
      ),
    );
  }

  Widget _solRow(BuildContext context, String label, String value) =>
      Padding(
        padding: const EdgeInsets.fromLTRB(16, 4, 16, 8),
        child: Text('$label: $value'),
      );
}

class FlashcardsPage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const FlashcardsPage({super.key, required this.data, required this.fa});
  @override
  State<FlashcardsPage> createState() => _FlashcardsPageState();
}

class _FlashcardsPageState extends State<FlashcardsPage> {
  int _i = 0;
  bool _flipped = false;
  final Set<int> _known = {};
  @override
  Widget build(BuildContext context) {
    final terms = widget.data.glossary['terms'] as List;
    final t = terms[_i % terms.length] as Map<String, dynamic>;
    return Scaffold(
      appBar: AppBar(
          title: Text(widget.fa ? 'فلش‌کارت‌ها' : 'Flashcards')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          children: [
            Text(widget.fa
                ? 'معروف: ${_known.length} از ${terms.length} • کارت ${_i % terms.length + 1}'
                : 'Known: ${_known.length} / ${terms.length} • Card ${_i % terms.length + 1}'),
            const SizedBox(height: 16),
            Expanded(
              child: InkWell(
                onTap: () => setState(() => _flipped = !_flipped),
                child: Card(
                  child: Center(
                    child: Padding(
                      padding: const EdgeInsets.all(24),
                      child: Text(
                        _flipped
                            ? _t(t, widget.fa, 'def_en', 'def_fa')
                            : (t['term'] as String),
                        style: Theme.of(context).textTheme.headlineSmall,
                        textAlign: TextAlign.center,
                      ),
                    ),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 8),
            Text(widget.fa
                ? 'برای دیدن معنی روی کارت بزن'
                : 'Tap the card to flip'),
            const SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: [
                FilledButton(
                  onPressed: () => setState(() {
                    _known.add(_i % terms.length);
                    _i++;
                    _flipped = false;
                  }),
                  child: Text(widget.fa ? 'می‌دانم' : 'I know it'),
                ),
                OutlinedButton(
                  onPressed: () => setState(() {
                    _i++;
                    _flipped = false;
                  }),
                  child: Text(widget.fa ? 'هنوز نه' : 'Not yet'),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class DailyPage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const DailyPage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final now = DateTime.now();
    final day = now.dayOfYear;
    final questions = data.quizzes['questions'] as List;
    final terms = data.glossary['terms'] as List;
    final logs = data.logs['samples'] as List;
    final tactics = data.mitre['tactics'] as List;
    final tools = data.tools['tools'] as List;
    final rules = data.rules['rules'] as List;
    final q = questions[day % questions.length] as Map<String, dynamic>;
    final term = terms[day % terms.length] as Map<String, dynamic>;
    final log = logs[day % logs.length] as Map<String, dynamic>;
    final week = (day ~/ 7) % tactics.length;
    final tactic = tactics[week] as Map<String, dynamic>;
    final tool = tools[day % tools.length] as Map<String, dynamic>;
    final rule = rules[day % rules.length] as Map<String, dynamic>;
    return Scaffold(
      appBar: AppBar(
          title: Text(fa ? 'روزانه' : 'Daily')),
      body: ListView(
        children: [
          sectionTitle(context, fa ? 'چالش روزانه' : 'Daily Challenge'),
          _card(context, Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(_t(q, fa, 'q_en', 'q_fa'),
                  style: Theme.of(context).textTheme.titleMedium),
              for (final o in q['options_en'] as List) Text('• $o'),
              Text('${fa ? 'پاسخ' : 'Answer'}: ${(q['options_en'] as List)[q['answer'] as int]}'),
            ],
          )),
          sectionTitle(context, fa ? 'واژه‌ی روز' : 'Word of the Day'),
          _card(context, Text(
              '${term['term']} — ${_t(term, fa, 'def_en', 'def_fa')}')),
          sectionTitle(context, fa ? 'خط لاگ روز — سالم یا مخرب؟' : 'Log Line of the Day — benign or malicious?'),
          _card(context, SelectableText(
              _t(log, fa, 'sample_en', 'sample_fa'),
              style: const TextStyle(fontFamily: 'monospace'))),
          sectionTitle(context, fa ? 'تکنیک هفته (مایتر)' : 'Technique of the Week (MITRE)'),
          _card(context, Text(
              '${_t(tactic, fa, 'name_en', 'name_fa')} — ${_t(tactic, fa, 'desc_en', 'desc_fa')}')),
          sectionTitle(context, fa ? 'ابزار هفته' : 'Tool of the Week'),
          _card(context, Text(
              '${tool['name']} (${tool['category']}) — ${tool['purpose_en']}')),
          sectionTitle(context, fa ? 'قانون هفته' : 'Rule of the Week'),
          _card(context, Text(
              '${rule['id']} — ${_t(rule, fa, 'title_en', 'title_fa')} (ATT&CK ${rule['attck'] ?? ''})')),
          footer(context, fa),
        ],
      ),
    );
  }
}

extension on DateTime {
  int get dayOfYear =>
      difference(DateTime(year, 1, 1)).inDays + 1;
}

class TimelinePage extends StatefulWidget {
  final bool fa;
  const TimelinePage({super.key, required this.fa});
  @override
  State<TimelinePage> createState() => _TimelinePageState();
}

class _TimelinePageState extends State<TimelinePage> {
  final List<String> _events = [
    'Phishing email arrives',
    'User clicks the link',
    'PowerShell runs (encoded)',
    'Persistence via scheduled task',
    'Credential dumping',
    'Lateral movement + data exfiltration',
  ];
  bool _checked = false;
  @override
  Widget build(BuildContext context) {
    final correct = [
      'Phishing email arrives',
      'User clicks the link',
      'PowerShell runs (encoded)',
      'Persistence via scheduled task',
      'Credential dumping',
      'Lateral movement + data exfiltration',
    ];
    var score = 0;
    for (var i = 0; i < _events.length; i++) {
      if (_events[i] == correct[i]) score++;
    }
    return Scaffold(
      appBar: AppBar(
          title: Text(widget.fa
              ? 'سازنده‌ی خط زمانی حادثه'
              : 'Incident Timeline Builder')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Text(widget.fa
                ? 'رویدادها را به ترتیب درست بکش. ترتیب درست، ترتیب تحقیق است.'
                : 'Drag the events into the correct order. The right order is the investigation order.'),
          ),
          if (_checked)
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Chip(label: Text(widget.fa
                  ? 'امتیاز: $score از ${correct.length}'
                  : 'Score: $score / ${correct.length}')),
            ),
          Expanded(
            child: ReorderableListView(
              children: [
                for (var i = 0; i < _events.length; i++)
                  ListTile(
                    key: ValueKey(_events[i]),
                    leading: const Icon(Icons.drag_handle),
                    title: Text(_events[i]),
                  ),
              ],
              onReorderItem: (oldI, newI) => setState(() {
                final e = _events.removeAt(oldI);
                _events.insert(newI, e);
                _checked = false;
              }),
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: FilledButton(
              onPressed: () => setState(() => _checked = true),
              child: Text(widget.fa ? 'بررسی ترتیب' : 'Check order'),
            ),
          ),
        ],
      ),
    );
  }
}

class HealthScorePage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const HealthScorePage({super.key, required this.data, required this.fa});
  @override
  State<HealthScorePage> createState() => _HealthScorePageState();
}

class _HealthScorePageState extends State<HealthScorePage> {
  final Map<int, bool> _answers = {};
  final Set<String> _sources = {};
  static const _qs = [
    'MFA enforced for all users (incl. admins)?',
    'Critical KEV patches applied within 3 days?',
    'EDR deployed on all endpoints?',
    'Logs forwarded to a SIEM?',
    'Backups offline + restore tested this month?',
    'DMARC p=reject enforced?',
    'No RDP exposed to the internet?',
    'Least-privilege IAM, no *:* roles?',
    'Incident response plan + tabletop this quarter?',
    'Phishing simulation in the last 3 months?',
  ];
  static const _logSources = [
    'Windows Security + Sysmon',
    'Linux auth.log + auditd',
    'Firewall / NetFlow',
    'Email gateway',
    'EDR telemetry',
    'CloudTrail / Azure Activity',
    'DNS logs',
    'Proxy / web logs',
  ];
  @override
  Widget build(BuildContext context) {
    final yes = _answers.values.where((v) => v).length;
    final answered = _answers.length;
    final score = answered == 0 ? 0 : (yes * 100 ~/ _qs.length);
    final level = score >= 80
        ? 'SOC-CMM: Defined/Optimising'
        : score >= 50
            ? 'SOC-CMM: Managed'
            : 'SOC-CMM: Initial';
    return Scaffold(
      appBar: AppBar(
          title: Text(widget.fa
              ? 'امتیاز سلامت امنیت'
              : 'Security Health Score')),
      body: ListView(
        children: [
          _card(context, Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('${widget.fa ? 'امتیاز' : 'Score'}: $score% — $level',
                  style: Theme.of(context).textTheme.titleLarge),
              Text(widget.fa
                  ? 'پاسخ «بله» به هر سوال ۱۰ امتیاز دارد. اولویت اصلاح: اول موارد «خیر».'
                  : 'Each yes is 10 points. Fix the "no" answers first, in this order.'),
            ],
          )),
          for (var i = 0; i < _qs.length; i++)
            CheckboxListTile(
              title: Text(_qs[i]),
              value: _answers[i] ?? false,
              onChanged: (v) => setState(() => _answers[i] = v ?? false),
            ),
          sectionTitle(context,
              widget.fa ? 'برنامه‌ریز پوشش لاگ' : 'Log Source Coverage Planner'),
          Text(widget.fa
              ? 'کدام منابع لاگ را داری؟ تیک بزن — پوشش مایتر را ببین.'
              : 'Which log sources do you have? Tick them to see ATT&CK coverage.',
              style: Theme.of(context).textTheme.bodySmall),
          for (final s in _logSources)
            CheckboxListTile(
              title: Text(s),
              value: _sources.contains(s),
              onChanged: (v) => setState(() {
                if (v == true) {
                  _sources.add(s);
                } else {
                  _sources.remove(s);
                }
              }),
            ),
          _card(context, Text(widget.fa
              ? 'منابع انتخاب‌شده: ${_sources.length} از ${_logSources.length}. هر منبع، تکنیک‌های بیشتری را قابل تشخیص می‌کند — اول Sysmon + EDR + فایروال را اضافه کن.'
              : 'Sources selected: ${_sources.length} / ${_logSources.length}. Each source makes more techniques detectable — onboard Sysmon + EDR + firewall first.')),
          footer(context, widget.fa),
        ],
      ),
    );
  }
}

class PhishSpotterPage extends StatefulWidget {
  final bool fa;
  const PhishSpotterPage({super.key, required this.fa});
  @override
  State<PhishSpotterPage> createState() => _PhishSpotterPageState();
}

class _PhishSpotterPageState extends State<PhishSpotterPage> {
  final Map<int, bool?> _picked = {};
  static const _msgs = [
    (
      'IT Support <it-support@company-support.net> — "Your password expires today. Click here to keep your account."',
      true,
      'Red flags: lookalike domain (company-support.net), urgency, link asks for credentials.',
    ),
    (
      'HR <hr@company.com> — "Your payslip for December is ready in the employee portal."',
      false,
      'No link, no urgency, internal domain, points to the known portal. Still verify by opening the portal yourself, not via links.',
    ),
    (
      'CEO <ceo@company-ceo.com> — "Urgent wire transfer, I am in a meeting, do not call me."',
      true,
      'Red flags: external lookalike domain, urgency, secrecy, payment request. Verify out-of-band.',
    ),
  ];
  @override
  Widget build(BuildContext context) {
    var correct = 0;
    for (final e in _picked.entries) {
      if (e.value == _msgs[e.key].$2) correct++;
    }
    return Scaffold(
      appBar: AppBar(
          title: Text(widget.fa ? 'تشخیص فیشینگ' : 'Phishing Spotter')),
      body: ListView(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Text(widget.fa
                ? 'پیام‌های شبیه‌سازی‌شده و امن هستند. فیشینگ یا سالم؟ امتیاز: $correct از ${_msgs.length}'
                : 'Simulated, safe messages. Phish or legit? Score: $correct / ${_msgs.length}'),
          ),
          for (var i = 0; i < _msgs.length; i++)
            _card(context, Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SelectableText(_msgs[i].$1),
                Row(children: [
                  TextButton(
                    onPressed: () => setState(() => _picked[i] = true),
                    child: Text(widget.fa ? 'فیشینگ' : 'Phish'),
                  ),
                  TextButton(
                    onPressed: () => setState(() => _picked[i] = false),
                    child: Text(widget.fa ? 'سالم' : 'Legit'),
                  ),
                ]),
                if (_picked[i] != null)
                  Text(
                    '${_picked[i] == _msgs[i].$2 ? (widget.fa ? 'درست! ' : 'Correct! ') : (widget.fa ? 'اشتباه. ' : 'Wrong. ')}${_msgs[i].$3}',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
              ],
            )),
        ],
      ),
    );
  }
}

class CheatSheetsPage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const CheatSheetsPage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final sheets = data.academy['cheat_sheets'] as List;
    return Scaffold(
      appBar: AppBar(
          title: Text(fa ? 'برگه‌های تقلب' : 'Cheat Sheets')),
      body: ListView(
        children: [
          for (final s in sheets)
            ExpansionTile(
              leading: const Icon(Icons.note),
              title: Text(_t(s as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                  child: SelectableText(
                      _t(s, fa, 'body_en', 'body_fa'),
                      style: const TextStyle(fontFamily: 'monospace')),
                ),
              ],
            ),
          footer(context, fa),
        ],
      ),
    );
  }
}

class GamesPage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const GamesPage({super.key, required this.data, required this.fa});
  @override
  State<GamesPage> createState() => _GamesPageState();
}

class _GamesPageState extends State<GamesPage> {
  // Alert Fatigue Trainer: 12 alerts, 3 real.
  final Set<int> _flagged = {};
  static const _alerts = [
    ('Failed logon x3 — admin', true),
    ('Windows Update restart', false),
    ('PowerShell -enc from Outlook', true),
    ('User opened 200 files (normal for them)', false),
    ('New scheduled task from AppData', true),
    ('Antivirus signature update', false),
    ('DNS query to update server', false),
    ('Chrome update check', false),
    ('USB inserted — known device', false),
    ('Login from known office IP', false),
    ('Backup job completed', false),
    ('Printer driver install', false),
  ];
  // Vuln Triage Game: order by patch priority (KEV first).
  final List<String> _cves = [
    'CVE-2021-44228 Log4Shell (KEV, CVSS 10)',
    'CVE-2023-34362 MOVEit (KEV, CVSS 9.8)',
    'CVE-2024-21893 Ivanti (KEV, CVSS 8.2)',
    'CVE-2024-0001 Low-severity info leak (CVSS 3.1)',
    'CVE-2023-9999 Medium XSS (CVSS 6.1, no KEV)',
  ];
  bool _triageChecked = false;
  // Cost calculator inputs.
  double _size = 500;
  double _downtimeDays = 3;
  // Ransomware tabletop.
  int _ransomStage = 0;
  String _ransomOutcome = '';
  // FP detective + confidence trainer answers.
  int? _fpAnswer;
  final Map<int, String> _conf = {};
  @override
  Widget build(BuildContext context) {
    final fa = widget.fa;
    final realFound = _flagged.where((i) => _alerts[i].$2).length;
    final correctOrder = [
      'CVE-2021-44228 Log4Shell (KEV, CVSS 10)',
      'CVE-2023-34362 MOVEit (KEV, CVSS 9.8)',
      'CVE-2024-21893 Ivanti (KEV, CVSS 8.2)',
      'CVE-2023-9999 Medium XSS (CVSS 6.1, no KEV)',
      'CVE-2024-0001 Low-severity info leak (CVSS 3.1)',
    ];
    var triageScore = 0;
    for (var i = 0; i < _cves.length; i++) {
      if (_cves[i] == correctOrder[i]) triageScore++;
    }
    final cost = (_size * 9000 + _downtimeDays * _size * 1500).round();
    return Scaffold(
      appBar: AppBar(title: Text(fa ? 'بازی‌های آموزشی' : 'Training Games')),
      body: ListView(
        children: [
          sectionTitle(context, fa ? 'مربی خستگی هشدار' : 'Alert Fatigue Trainer'),
          Text(fa ? '۱۲ هشدار — فقط ۳ تا واقعی‌اند. واقعی‌ها را علامت بزن.' : '12 alerts — only 3 are real. Flag the real ones.',
              style: Theme.of(context).textTheme.bodySmall),
          Text('${fa ? 'پیدا شده' : 'Found'}: $realFound / 3'),
          for (var i = 0; i < _alerts.length; i++)
            CheckboxListTile(
              title: Text(_alerts[i].$1),
              subtitle: _flagged.contains(i)
                  ? Text(_alerts[i].$2
                      ? (fa ? 'واقعی — درست!' : 'Real — correct!')
                      : (fa ? 'مثبت کاذب — اشتباه.' : 'False positive — wrong.'))
                  : null,
              value: _flagged.contains(i),
              onChanged: (v) => setState(() {
                if (v == true) {
                  _flagged.add(i);
                } else {
                  _flagged.remove(i);
                }
              }),
            ),
          sectionTitle(context, fa ? 'بازی تریاژ آسیب‌پذیری' : 'Vulnerability Triage Game'),
          Text(fa ? 'CVEها را به ترتیب اولویت وصله مرتب کن (KEV اول).' : 'Order the CVEs by patch priority (KEV first).',
              style: Theme.of(context).textTheme.bodySmall),
          if (_triageChecked)
            Chip(label: Text('${fa ? 'امتیاز' : 'Score'}: $triageScore / 5')),
          SizedBox(
            height: 300,
            child: ReorderableListView(
              children: [
                for (final c in _cves)
                  ListTile(key: ValueKey(c), leading: const Icon(Icons.drag_handle), title: Text(c)),
              ],
              onReorderItem: (o, n) => setState(() {
                final e = _cves.removeAt(o);
                _cves.insert(n, e);
                _triageChecked = false;
              }),
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: FilledButton(
              onPressed: () => setState(() => _triageChecked = true),
              child: Text(fa ? 'بررسی ترتیب' : 'Check order'),
            ),
          ),
          sectionTitle(context, fa ? 'ماشین‌حساب هزینه‌ی حادثه' : 'Incident Cost Calculator'),
          _card(context, Column(
            children: [
              Text('${fa ? 'اندازه‌ی سازمان' : 'Org size'}: ${_size.round()} ${fa ? 'نفر' : 'people'}'),
              Slider(value: _size, min: 10, max: 5000, divisions: 20,
                  onChanged: (v) => setState(() => _size = v)),
              Text('${fa ? 'توقف' : 'Downtime'}: ${_downtimeDays.round()} ${fa ? 'روز' : 'days'}'),
              Slider(value: _downtimeDays, min: 1, max: 30, divisions: 29,
                  onChanged: (v) => setState(() => _downtimeDays = v)),
              Text('${fa ? 'برآورد (تقریبی، بر اساس IBM/DBIR)' : 'Estimate (approximate, from IBM/DBIR)'}: \$$cost'),
            ],
          )),
          sectionTitle(context, fa ? 'میز رومیزی باج‌افزار' : 'Ransomware Tabletop'),
          _card(context, Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(_ransomStage == 0
                  ? (fa ? 'باج‌افزار در حال رمزگذاری است. اول چه می‌کنی؟' : 'Ransomware is encrypting. What first?')
                  : _ransomStage == 1
                      ? (fa ? 'میزبان‌ها ایزوله شدند. باج را می‌پردازی؟' : 'Hosts isolated. Do you pay?')
                      : (fa ? 'نتیجه:' : 'Outcome:')),
              if (_ransomStage == 0)
                Wrap(spacing: 8, children: [
                  FilledButton(onPressed: () => setState(() => _ransomStage = 1),
                      child: Text(fa ? 'ایزوله کن' : 'Isolate')),
                  OutlinedButton(onPressed: () => setState(() {
                    _ransomStage = 2;
                    _ransomOutcome = fa
                        ? 'اشتباه: رمزگذاری ادامه یافت. هزینه بالا + بکاپ هم آلوده شد.'
                        : 'Wrong: encryption continued. High cost + backups hit.';
                  }), child: Text(fa ? 'اول باج را بررسی کن' : 'Check the ransom first')),
                ]),
              if (_ransomStage == 1)
                Wrap(spacing: 8, children: [
                  FilledButton(onPressed: () => setState(() {
                    _ransomStage = 2;
                    _ransomOutcome = fa
                        ? 'درست: از بکاپ آفلاین بازیابی کن. درس Change Healthcare: بدون MFA همه‌چیز از دست می‌رود.'
                        : 'Right: restore from offline backup. Lesson from Change Healthcare: no MFA loses everything.';
                  }), child: Text(fa ? 'از بکاپ بازیابی کن' : 'Restore from backup')),
                  OutlinedButton(onPressed: () => setState(() {
                    _ransomStage = 2;
                    _ransomOutcome = fa
                        ? 'پرداخت تضمینی نیست و هدف بعدی می‌شوی.'
                        : 'Paying guarantees nothing and marks you as the next target.';
                  }), child: Text(fa ? 'بپرداز' : 'Pay')),
                ]),
              if (_ransomStage == 2) Text(_ransomOutcome),
              if (_ransomStage == 2)
                TextButton(
                  onPressed: () => setState(() {
                    _ransomStage = 0;
                    _ransomOutcome = '';
                  }),
                  child: Text(fa ? 'دوباره' : 'Again')),
            ],
          )),
          sectionTitle(context, fa ? 'کارآگاه مثبت کاذب' : 'False Positive Detective'),
          _card(context, Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('Alert: "PowerShell executed by admin at 03:00". Prove it is a false positive — or not.'),
              RadioGroup<int>(
                groupValue: _fpAnswer,
                onChanged: (v) => setState(() => _fpAnswer = v),
                child: Column(
                  children: const [
                    RadioListTile<int>(
                      title: Text('It is the nightly backup script — same hash, same host, every night.'),
                      value: 0,
                    ),
                    RadioListTile<int>(
                      title: Text('Close it — admins do weird things.'),
                      value: 1,
                    ),
                  ],
                ),
              ),
              if (_fpAnswer != null)
                Text(_fpAnswer == 0
                    ? (fa ? 'درست: با شواهد بستن، نه با حدس.' : 'Correct: close with evidence, not a guess.')
                    : (fa ? 'اشتباه: بدون شواهد نبند.' : 'Wrong: never close without evidence.')),
            ],
          )),
          sectionTitle(context, fa ? 'مربی اعتماد به اطلاعات تهدید' : 'Threat Intel Confidence Trainer'),
          for (var i = 0; i < 3; i++)
            _card(context, Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text([
                  'IOC: hash from one random blog, no context.',
                  'IOC: hash in MISP + VirusTotal + vendor advisory, with TTPs.',
                  'IOC: IP seen once in your own logs, no other source.',
                ][i]),
                Row(children: [
                  for (final level in ['High', 'Medium', 'Low'])
                    TextButton(
                      onPressed: () => setState(() => _conf[i] = level),
                      child: Text(
                        '${_conf[i] == level ? '✓ ' : ''}$level',
                        style: TextStyle(
                            color: _conf[i] == level ? Colors.green : null),
                      ),
                    ),
                ]),
                if (_conf.containsKey(i))
                  Text([
                    'Low — one blog is not evidence.',
                    'High — three independent sources + TTPs.',
                    'Low — one sighting is a lead, not an IOC.',
                  ][i]),
              ],
            )),
          footer(context, fa),
        ],
      ),
    );
  }
}

class InterviewPage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const InterviewPage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final qs = data.academy['interview'] as List;
    return Scaffold(
      appBar: AppBar(
          title: Text(fa ? 'آمادگی مصاحبه‌ی ساک' : 'SOC Interview Prep')),
      body: ListView(
        children: [
          _card(context, Text(fa
              ? 'چک‌لیست رزومه: آزمایشگاه خانگی + قوانین نوشته‌شده + شبیه‌سازی‌های گذرانده‌شده + گواهی اتمام آکادمی. کارفرما نمونه‌کار می‌خواهد، نه فقط گواهی.'
              : 'CV checklist: home lab + rules you wrote + simulations passed + academy certificate. Employers want a portfolio, not just a certificate.')),
          for (final q in qs)
            ExpansionTile(
              leading: const Icon(Icons.question_answer),
              title: Text(_t(q as Map<String, dynamic>, fa, 'q_en', 'q_fa')),
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                  child: Text(_t(q, fa, 'a_en', 'a_fa')),
                ),
              ],
            ),
          footer(context, fa),
        ],
      ),
    );
  }
}

class ExamPlannerPage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const ExamPlannerPage({super.key, required this.data, required this.fa});
  @override
  State<ExamPlannerPage> createState() => _ExamPlannerPageState();
}

class _ExamPlannerPageState extends State<ExamPlannerPage> {
  String _exam = 'CompTIA Security+';
  DateTime? _date;
  @override
  Widget build(BuildContext context) {
    final exams = widget.data.exams['exams'] as List;
    final daysLeft = _date?.difference(DateTime.now()).inDays;
    return Scaffold(
      appBar: AppBar(
          title: Text(widget.fa ? 'برنامه‌ریز آزمون' : 'Exam Countdown Planner')),
      body: ListView(
        children: [
          _card(context, Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(widget.fa ? 'آزمون' : 'Exam'),
              DropdownButton<String>(
                value: _exam,
                isExpanded: true,
                items: [
                  for (final e in exams)
                    DropdownMenuItem(
                      value: e['name'] as String,
                      child: Text(e['name'] as String),
                    ),
                ],
                onChanged: (v) => setState(() => _exam = v!),
              ),
              const SizedBox(height: 12),
              FilledButton(
                onPressed: () async {
                  final picked = await showDatePicker(
                    context: context,
                    initialDate: DateTime.now().add(const Duration(days: 84)),
                    firstDate: DateTime.now(),
                    lastDate: DateTime.now().add(const Duration(days: 365)),
                  );
                  if (picked != null) setState(() => _date = picked);
                },
                child: Text(widget.fa ? 'انتخاب تاریخ آزمون' : 'Pick exam date'),
              ),
              if (daysLeft != null) ...[
                const SizedBox(height: 12),
                Text(
                  widget.fa
                      ? 'مانده: $daysLeft روز تا $_exam'
                      : '$daysLeft days left until $_exam',
                  style: Theme.of(context).textTheme.titleMedium,
                ),
                Text(widget.fa
                    ? 'برنامه: ۲ درس در هفته + ۱ آزمایشگاه در هفته + آزمون آزمایشی در هفته‌ی ماقبل آخر + مرور در هفته‌ی آخر. (نقشه‌ی ۲۴ هفته‌ای در صفحه‌ی آکادمی.)'
                    : 'Plan: 2 lessons/week + 1 lab/week + mock exam in the second-to-last week + review in the last week. (See the 24-week plan in the Academy page.)'),
              ],
            ],
          )),
          footer(context, widget.fa),
        ],
      ),
    );
  }
}

class SearchPage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const SearchPage({super.key, required this.data, required this.fa});
  @override
  State<SearchPage> createState() => _SearchPageState();
}

class _SearchPageState extends State<SearchPage> {
  String _q = '';
  @override
  Widget build(BuildContext context) {
    final fa = widget.fa;
    final q = _q.toLowerCase();
    List<Map<String, String>> hits = [];
    if (q.isNotEmpty) {
      void add(String kind, String title, String sub) {
        if ('$title $sub'.toLowerCase().contains(q)) {
          hits.add({'kind': kind, 'title': title, 'sub': sub});
        }
      }
      for (final s in widget.data.lessons['sessions'] as List) {
        add('Lesson', _t(s as Map<String, dynamic>, fa, 'title_en', 'title_fa'),
            _t(s, fa, 'summary_en', 'summary_fa'));
      }
      for (final t in widget.data.glossary['terms'] as List) {
        add('Glossary', t['term'] as String,
            _t(t as Map<String, dynamic>, fa, 'def_en', 'def_fa'));
      }
      for (final r in widget.data.rules['rules'] as List) {
        add('Rule', r['id'] as String,
            _t(r as Map<String, dynamic>, fa, 'title_en', 'title_fa'));
      }
      for (final v in widget.data.vectors['vectors'] as List) {
        add('Vector', _t(v as Map<String, dynamic>, fa, 'title_en', 'title_fa'),
            v['attck_id'] as String);
      }
      for (final c in widget.data.caseStudies['cases'] as List) {
        add('Case', _t(c as Map<String, dynamic>, fa, 'title_en', 'title_fa'),
            c['victim_en'] as String);
      }
    }
    return Scaffold(
      appBar: AppBar(title: Text(fa ? 'جستجو' : 'Search')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: TextField(
              decoration: InputDecoration(
                hintText: fa ? 'جستجو در همه‌چیز…' : 'Search everything…',
                prefixIcon: const Icon(Icons.search),
                border: const OutlineInputBorder(),
              ),
              onChanged: (v) => setState(() => _q = v),
            ),
          ),
          Expanded(
            child: ListView(
              children: [
                if (q.isEmpty)
                  Padding(
                    padding: const EdgeInsets.all(16),
                    child: Text(fa
                        ? 'در درس‌ها، واژه‌نامه، قوانین، بردارها و موارد جستجو کن — کاملا آفلاین.'
                        : 'Search lessons, glossary, rules, vectors and cases — fully offline.'),
                  ),
                for (final h in hits)
                  ListTile(
                    leading: const Icon(Icons.search),
                    title: Text(h['title'] ?? ''),
                    subtitle: Text('${h['kind']} — ${h['sub'] ?? ''}'),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

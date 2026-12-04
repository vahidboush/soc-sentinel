// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Official repository: https://github.com/vahidboush/soc-sentinel
// SOC Sentinel by VahidBoush: bilingual (EN/FA, RTL Persian) SOC & SIEM
// learning and operations app for Windows, Linux and Android.
// No network calls, no tracking, no phone-home, no kill-switch.
import 'dart:async';
import 'package:material_ui/material_ui.dart';
import 'branding.dart';
import 'academy.dart';
import 'data_loader.dart';
import 'i18n.dart';

void main() => runApp(const SocSentinelApp());

class SocSentinelApp extends StatefulWidget {
  const SocSentinelApp({super.key});
  @override
  State<SocSentinelApp> createState() => _SocSentinelAppState();
}

class _SocSentinelAppState extends State<SocSentinelApp> {
  bool _fa = false;
  @override
  Widget build(BuildContext context) {
    final s = Strings(_fa);
    return MaterialApp(
      title: Branding.fullName,
      debugShowCheckedModeBanner: false,
      locale: _fa ? const Locale('fa') : const Locale('en'),
      themeMode: ThemeMode.dark,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
            seedColor: const Color(0xFF0B3D2E), brightness: Brightness.dark),
        useMaterial3: true,
      ),
      darkTheme: ThemeData(
        // SOC console look: dark background, teal/green accent.
        colorScheme: ColorScheme.fromSeed(
            seedColor: const Color(0xFF00C896), brightness: Brightness.dark),
        scaffoldBackgroundColor: const Color(0xFF0A1210),
        useMaterial3: true,
      ),
      home: Directionality(
        textDirection: _fa ? TextDirection.rtl : TextDirection.ltr,
        child: HomeScreen(
          strings: s,
          fa: _fa,
          onToggleLang: () => setState(() => _fa = !_fa),
        ),
      ),
    );
  }
}

class HomeScreen extends StatefulWidget {
  final Strings strings;
  final bool fa;
  final VoidCallback onToggleLang;
  const HomeScreen(
      {super.key, required this.strings, required this.fa, required this.onToggleLang});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _tab = 0;
  late final Future<DataBundle> _data = DataBundle.load();

  @override
  Widget build(BuildContext context) {
    final s = widget.strings;
    return Scaffold(
      appBar: AppBar(
        title: Text(s.appTitle),
        actions: [
          TextButton.icon(
            onPressed: widget.onToggleLang,
            icon: const Icon(Icons.language),
            label: Text(widget.fa ? 'EN' : 'فارسی'),
          ),
          IconButton(
            icon: const Icon(Icons.info_outline),
            tooltip: s.about,
            onPressed: () => _showAbout(context),
          ),
        ],
      ),
      body: FutureBuilder<DataBundle>(
        future: _data,
        builder: (context, snap) {
          if (snap.connectionState != ConnectionState.done) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snap.hasError || !snap.hasData) {
            return Center(
                child: Padding(
                    padding: const EdgeInsets.all(24),
                    child: Text('Failed to load content: ${snap.error}')));
          }
          final d = snap.data!;
          return _buildTab(context, d);
        },
      ),
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _tab,
        type: BottomNavigationBarType.fixed,
        onTap: (i) => setState(() => _tab = i),
        items: [
          BottomNavigationBarItem(icon: const Icon(Icons.shield), label: s.home),
          BottomNavigationBarItem(icon: const Icon(Icons.school), label: s.learn),
          BottomNavigationBarItem(icon: const Icon(Icons.analytics), label: s.siem),
          BottomNavigationBarItem(icon: const Icon(Icons.science), label: s.labs),
          BottomNavigationBarItem(icon: const Icon(Icons.quiz), label: s.quizzes),
          BottomNavigationBarItem(icon: const Icon(Icons.more_horiz), label: s.about),
        ],
      ),
    );
  }

  Widget _buildTab(BuildContext context, DataBundle d) {
    switch (_tab) {
      case 1:
        return LearnPage(data: d, fa: widget.fa);
      case 2:
        return SiemPage(data: d, fa: widget.fa);
      case 3:
        return LabsPage(data: d, fa: widget.fa);
      case 4:
        return QuizPage(data: d, fa: widget.fa);
      case 5:
        return MorePage(data: d, fa: widget.fa);
      default:
        return HomePage(data: d, fa: widget.fa, onGo: (i) => setState(() => _tab = i));
    }
  }

  void _showAbout(BuildContext context) {
    final s = widget.strings;
    showAboutDialog(
      context: context,
      applicationName: Branding.fullName,
      applicationVersion: '${Branding.version}+${Branding.buildNumber}',
      applicationLegalese:
          '${Branding.copyrightEn}\n${Branding.copyrightFa}\n\nBuild: ${Branding.buildId}\n${Branding.repo}',
      children: [
        const SizedBox(height: 8),
        Text(s.ownerLine),
        const SizedBox(height: 8),
        Text(widget.fa ? Branding.licenceNoteFa : Branding.licenceNoteEn),
        const SizedBox(height: 8),
        Text(widget.fa ? Branding.antiTheftNoteFa : Branding.antiTheftNoteEn),
      ],
    );
  }
}

String _pick(Map<String, dynamic> m, bool fa, String enKey, String faKey) {
  if (fa && m[faKey] is String && (m[faKey] as String).isNotEmpty) {
    return m[faKey] as String;
  }
  return (m[enKey] ?? '') as String;
}

Widget _footer(BuildContext context, bool fa) {
  return Padding(
    padding: const EdgeInsets.all(16),
    child: Text(
      'SOC Sentinel by VahidBoush  •  ${Branding.buildId}  •  ${Branding.repoShort}',
      style: Theme.of(context).textTheme.bodySmall,
      textAlign: TextAlign.center,
    ),
  );
}

Widget _sectionTitle(BuildContext context, String text) => Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
      child: Text(text, style: Theme.of(context).textTheme.titleLarge),
    );

class HomePage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  final void Function(int) onGo;
  const HomePage({super.key, required this.data, required this.fa, required this.onGo});
  @override
  Widget build(BuildContext context) {
    final s = Strings(fa);
    final lessons = (data.lessons['sessions'] as List).length;
    final terms = (data.glossary['terms'] as List).length;
    final questions = (data.quizzes['questions'] as List).length;
    final rules = (data.rules['rules'] as List).length;
    final labs = (data.labs['labs'] as List).length;
    final branches = (data.branches['branches'] as List).length;
    return ListView(
      children: [
        Card(
          margin: const EdgeInsets.all(16),
          child: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(children: [
                  const Icon(Icons.shield, size: 40),
                  const SizedBox(width: 12),
                  Expanded(
                      child: Text(Branding.fullName,
                          style: Theme.of(context).textTheme.headlineSmall)),
                ]),
                const SizedBox(height: 8),
                Text(s.tagline),
                const SizedBox(height: 8),
                Chip(label: Text(data.integrityOk ? s.integrityOk : s.integrityWarn)),
                const SizedBox(height: 8),
                Chip(
                  avatar: const Icon(Icons.wifi_off, size: 18),
                  label: Text(fa
                      ? 'آفلاین کار می‌کند — همه‌ی محتوا داخل اپ است'
                      : 'Works offline — all content is bundled in-app'),
                ),
                const SizedBox(height: 8),
                Text('Build ${Branding.buildId}',
                    style: Theme.of(context).textTheme.bodySmall),
              ],
            ),
          ),
        ),
        _sectionTitle(context, s.dashboard),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Wrap(spacing: 8, runSpacing: 8, children: [
            _stat(context, '$lessons', fa ? 'جلسه‌ی آموزشی' : 'Lessons'),
            _stat(context, '$terms', fa ? 'اصطلاح' : 'Glossary terms'),
            _stat(context, '$questions', fa ? 'سوال آزمون' : 'Quiz questions'),
            _stat(context, '$rules', fa ? 'قانون تشخیص' : 'Detection rules'),
            _stat(context, '$labs', fa ? 'آزمایشگاه' : 'Labs'),
            _stat(context, '$branches', fa ? 'شاخه‌ی تخصصی' : 'Branches'),
          ]),
        ),
        _sectionTitle(context, s.triage),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Card(
            child: ListTile(
              leading: const Icon(Icons.warning_amber),
              title: Text(fa
                  ? 'گردش‌کار بررسی هشدار: تایید → مهار → ریشه‌یابی → بازیابی → درس‌آموخته'
                  : 'Triage flow: Verify → Contain → Root cause → Recover → Lessons learned'),
              subtitle: Text(fa ? 'طبق NIST SP 800-61' : 'Per NIST SP 800-61'),
              onTap: () => onGo(5),
            ),
          ),
        ),
        const SizedBox(height: 12),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: FilledButton.icon(
            onPressed: () => onGo(1),
            icon: const Icon(Icons.play_arrow),
            label: Text(s.startLearning),
          ),
        ),
        const SizedBox(height: 8),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: FilledButton.tonalIcon(
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(
                  builder: (_) => SimulatorPage(fa: fa)),
            ),
            icon: const Icon(Icons.timer),
            label: Text(fa ? 'شبیه‌ساز ساک — تمرین حادثه با تایمر' : 'SOC Simulator — timed incident drill'),
          ),
        ),
        const SizedBox(height: 8),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: FilledButton.tonalIcon(
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(
                  builder: (_) => HeatmapPage(data: data, fa: fa)),
            ),
            icon: const Icon(Icons.grid_view),
            label: Text(fa ? 'نقشه‌ی پوشش مایتر اتک' : 'ATT&CK Coverage Heatmap'),
          ),
        ),
        const SizedBox(height: 8),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Wrap(spacing: 8, runSpacing: 8, children: [
            _navBtn(context, fa ? 'آکادمی' : 'Academy',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => AcademyPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'مطالعات موردی' : 'Case Studies',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => CaseStudiesPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'راهکارهای عملی' : 'Solutions',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => SolutionsPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'فلش‌کارت' : 'Flashcards',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => FlashcardsPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'روزانه' : 'Daily',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => DailyPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'خط زمانی' : 'Timeline',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => TimelinePage(fa: fa)))),
            _navBtn(context, fa ? 'امتیاز سلامت' : 'Health Score',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => HealthScorePage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'تشخیص فیشینگ' : 'Phish Spotter',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => PhishSpotterPage(fa: fa)))),
            _navBtn(context, fa ? 'برگه‌های تقلب' : 'Cheat Sheets',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => CheatSheetsPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'بازی‌ها' : 'Games',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => GamesPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'مصاحبه' : 'Interview',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => InterviewPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'برنامه‌ریز آزمون' : 'Exam Planner',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => ExamPlannerPage(data: data, fa: fa)))),
            _navBtn(context, fa ? 'جستجو' : 'Search',
                () => Navigator.push(context, MaterialPageRoute(builder: (_) => SearchPage(data: data, fa: fa)))),
          ]),
        ),
        const SizedBox(height: 8),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: OutlinedButton.icon(
            onPressed: () => Navigator.push(
              context,
              MaterialPageRoute(
                  builder: (_) => VectorsPage(data: data, fa: fa)),
            ),
            icon: const Icon(Icons.shield),
            label: Text(fa
                ? 'راه‌های نفوذ به سازمان‌ها و مقابله'
                : 'Organization Intrusion Vectors & Countermeasures'),
          ),
        ),
        _footer(context, fa),
      ],
    );
  }

  Widget _navBtn(BuildContext context, String label, VoidCallback onTap) =>
      OutlinedButton(onPressed: onTap, child: Text(label));

  Widget _stat(BuildContext context, String n, String label) => Card(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          child: Column(children: [
            Text(n, style: Theme.of(context).textTheme.headlineSmall),
            Text(label),
          ]),
        ),
      );
}

class LearnPage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const LearnPage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final sessions = data.lessons['sessions'] as List;
    final phases = data.lessons['phases'] as List;
    return ListView(
      children: [
        _sectionTitle(context,
            fa ? 'دوره‌ی SOC — ۲۴ جلسه، ۶ فاز' : 'SOC Course — 24 sessions, 6 phases'),
        for (final p in phases)
          ListTile(
            leading: const Icon(Icons.folder),
            title: Text(_pick(p as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
            subtitle: Text(_pick(p, fa, 'desc_en', 'desc_fa')),
          ),
        const Divider(),
        for (final sess in sessions)
          ExpansionTile(
            leading: CircleAvatar(
                child: Text('${(sess as Map<String, dynamic>)['id']}')),
            title: Text(_pick(sess, fa, 'title_en', 'title_fa')),
            subtitle: Text(
                '${_pick(sess, fa, 'phase_en', 'phase_fa')} • ${(sess['duration_min'] ?? 0)} min'),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(_pick(sess, fa, 'summary_en', 'summary_fa')),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(
                    '${fa ? 'اهداف' : 'Objectives'}: ${((sess['objectives_en'] as List?) ?? []).join(' • ')}',
                    style: Theme.of(context).textTheme.bodySmall),
              ),
            ],
          ),
        _footer(context, fa),
      ],
    );
  }
}

class SiemPage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const SiemPage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final rules = data.rules['rules'] as List;
    return ListView(
      children: [
        _sectionTitle(context,
            fa ? 'سایم و قوانین تشخیص' : 'SIEM & Detection Rules'),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Text(fa
              ? 'سایم لاگ‌ها را جمع، نرمال‌سازی و همبسته می‌کند: Splunk و Elastic و QRadar و Microsoft Sentinel. قانون خوب: دقیق، قابل‌تست و دارای پاسخ مشخص است.'
              : 'A SIEM collects, normalises and correlates logs: Splunk, Elastic, QRadar, Microsoft Sentinel. A good rule is precise, testable and has a defined response.'),
        ),
        for (final r in rules)
          ExpansionTile(
            leading: const Icon(Icons.rule),
            title: Text((r as Map<String, dynamic>)['id'] as String? ?? ''),
            subtitle: Text(_pick(r, fa, 'title_en', 'title_fa')),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                child: SelectableText(_pick(r, fa, 'query_en', 'query_en'),
                    style: const TextStyle(fontFamily: 'monospace')),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(_pick(r, fa, 'desc_en', 'desc_fa')),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(
                    'ATT&CK ${r['attck'] ?? ''} • ${r['log_source'] ?? ''} • ${r['severity'] ?? ''} • ${fa ? 'پاسخ' : 'Response'}: ${r['response_path'] ?? ''}',
                    style: Theme.of(context).textTheme.bodySmall),
              ),
            ],
          ),
        _footer(context, fa),
      ],
    );
  }
}

class LabsPage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const LabsPage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final labs = data.labs['labs'] as List;
    return ListView(
      children: [
        _sectionTitle(context, fa ? 'آزمایشگاه‌های عملی' : 'Hands-on Labs'),
        for (final lab in labs)
          ExpansionTile(
            leading: const Icon(Icons.science),
            title: Text(_pick(lab as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
            subtitle: Text(
                '${lab['level'] ?? ''} • ${lab['est_hours'] ?? ''}h • ${(lab['tools'] as List?)?.join(', ') ?? ''}'),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(_pick(lab, fa, 'steps_en', 'steps_fa')),
              ),
            ],
          ),
        _footer(context, fa),
      ],
    );
  }
}

class QuizPage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const QuizPage({super.key, required this.data, required this.fa});
  @override
  State<QuizPage> createState() => _QuizPageState();
}

class _QuizPageState extends State<QuizPage> {
  final Map<int, int> _answers = {};
  bool _showResults = false;
  @override
  Widget build(BuildContext context) {
    final questions = widget.data.quizzes['questions'] as List;
    var correct = 0;
    for (final e in _answers.entries) {
      final q = questions[e.key] as Map<String, dynamic>;
      if (q['answer'] == e.value) correct++;
    }
    return ListView(
      children: [
        _sectionTitle(context,
            widget.fa ? 'آزمون تمرینی' : 'Practice Quiz'),
        if (_showResults)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Card(
                child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Text(widget.fa
                        ? 'نتیجه: $correct از ${questions.length}'
                        : 'Score: $correct / ${questions.length}'))),
          ),
        for (var i = 0; i < questions.length; i++)
          _questionCard(questions[i] as Map<String, dynamic>, i),
        Padding(
          padding: const EdgeInsets.all(16),
          child: FilledButton(
            onPressed: () => setState(() => _showResults = true),
            child: Text(widget.fa ? 'نمایش نتیجه' : 'Show results'),
          ),
        ),
        _footer(context, widget.fa),
      ],
    );
  }

  Widget _questionCard(Map<String, dynamic> q, int index) {
    final options = q['options_en'] as List;
    final optionsFa = (q['options_fa'] as List?) ?? options;
    final opts = widget.fa ? optionsFa : options;
    final selected = _answers[index];
    final show = _showResults;
    return Card(
      margin: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(_pick(q, widget.fa, 'q_en', 'q_fa'),
                style: Theme.of(context).textTheme.titleMedium),
            RadioGroup<int>(
              groupValue: selected,
              onChanged: (v) => setState(() => _answers[index] = v!),
              child: Column(
                children: [
                  for (var j = 0; j < opts.length; j++)
                    RadioListTile<int>(
                      title: Text(opts[j] as String,
                          style: TextStyle(
                              color: show && j == (q['answer'] as int)
                                  ? Colors.green
                                  : null)),
                      value: j,
                    ),
                ],
              ),
            ),
            if (show)
              Text(
                  '${widget.fa ? 'توضیح' : 'Explanation'}: ${_pick(q, widget.fa, 'explain_en', 'explain_fa')}',
                  style: Theme.of(context).textTheme.bodySmall),
          ],
        ),
      ),
    );
  }
}

class MorePage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const MorePage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final tactics = data.mitre['tactics'] as List;
    final playbooks = data.playbooks['playbooks'] as List;
    final exams = data.exams['exams'] as List;
    final terms = data.glossary['terms'] as List;
    return ListView(
      children: [
        _sectionTitle(context, 'MITRE ATT&CK — ${data.mitre['attck_version'] ?? ''}'),
        for (final t in tactics)
          ListTile(
            leading: const Icon(Icons.grid_view),
            title: Text(_pick(t as Map<String, dynamic>, fa, 'name_en', 'name_fa')),
            subtitle: Text(_pick(t, fa, 'desc_en', 'desc_fa')),
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'دستورالعمل‌های پاسخ به حادثه' : 'Incident Response Playbooks'),
        for (final p in playbooks)
          ExpansionTile(
            leading: const Icon(Icons.book),
            title: Text(_pick(p as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(_pick(p, fa, 'steps_en', 'steps_fa')),
              ),
            ],
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'آزمون‌های بین‌المللی' : 'International Exams'),
        for (final e in exams)
          ListTile(
            leading: const Icon(Icons.workspace_premium),
            title: Text(e['name'] as String? ?? ''),
            subtitle: Text(_pick(e as Map<String, dynamic>, fa, 'focus_en', 'focus_fa')),
            trailing: Text(e['provider'] as String? ?? ''),
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'پلتفرم‌ها، سخت‌افزار و نرم‌افزار' : 'Platforms, Hardware & Software'),
        for (final pf in data.platforms['platforms'] as List)
          ExpansionTile(
            leading: const Icon(Icons.computer),
            title: Text(_pick(pf as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                child: Text(_pick(pf, fa, 'desc_en', 'desc_fa')),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                child: Text('${fa ? 'منابع لاگ' : 'Log sources'}: ${((pf['log_sources'] as List?) ?? []).join(' • ')}',
                    style: Theme.of(context).textTheme.bodySmall),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                child: Text('${fa ? 'تشخیص' : 'Detection'}: ${_pick(pf, fa, 'detection_en', 'detection_fa')}',
                    style: Theme.of(context).textTheme.bodySmall),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text('${fa ? 'سخت‌افزاری' : 'Hardening'}: ${_pick(pf, fa, 'hardening_en', 'hardening_fa')}',
                    style: Theme.of(context).textTheme.bodySmall),
              ),
            ],
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'همه‌ی شاخه‌ها — صفر تا صد' : 'All Branches — Zero to Hundred'),
        for (final b in data.branches['branches'] as List)
          ExpansionTile(
            leading: const Icon(Icons.account_tree),
            title: Text(_pick(b as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
            subtitle: Text('${b['status'] ?? ''} • ${(b['exam_mapping'] as String?) ?? ''}'),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                child: Text(_pick(b, fa, 'desc_en', 'desc_fa')),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text('${fa ? 'ابزارها' : 'Tools'}: ${((b['tools'] as List?) ?? []).join(', ')}',
                    style: Theme.of(context).textTheme.bodySmall),
              ),
            ],
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'نمونه‌ی لاگ (ناشناس)' : 'Sample Logs (anonymised)'),
        for (final lg in data.logs['samples'] as List)
          ListTile(
            leading: const Icon(Icons.terminal),
            title: Text((lg as Map<String, dynamic>)['format'] as String? ?? ''),
            subtitle: SelectableText(_pick(lg, fa, 'sample_en', 'sample_fa'),
                style: const TextStyle(fontFamily: 'monospace', fontSize: 12)),
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'ابزارها و لینک رسمی' : 'Tools & Official Links'),
        for (final t in data.tools['tools'] as List)
          ListTile(
            leading: const Icon(Icons.link),
            title: Text((t as Map<String, dynamic>)['name'] as String? ?? ''),
            subtitle: Text('${t['category'] ?? ''} • ${t['platform'] ?? ''} • ${t['url'] ?? ''}\n${t['purpose_en'] ?? ''}'),
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'تیم قرمز — فقط دفاعی و آموزشی' : 'Red Team — Defensive & Educational Only'),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Card(
            color: Colors.red.withValues(alpha: 0.15),
            child: Padding(
              padding: const EdgeInsets.all(12),
              child: Text(_pick(data.redteam, fa, 'ethics_en', 'ethics_fa')),
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Text(_pick(data.redteam, fa, 'safe_lab_en', 'safe_lab_fa'),
              style: Theme.of(context).textTheme.bodySmall),
        ),
        for (final t in data.redteam['topics'] as List)
          ExpansionTile(
            leading: const Icon(Icons.visibility),
            title: Text(_pick(t as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
            subtitle: Text('${t['attck'] ?? ''}'),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                child: Text(_pick(t, fa, 'desc_en', 'desc_fa')),
              ),
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(_pick(t, fa, 'atomic_en', 'atomic_fa'),
                    style: Theme.of(context).textTheme.bodySmall),
              ),
            ],
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'رهبری ساک و تیم آبی' : 'SOC Leadership & Blue Team'),
        for (final sec in data.leadership['sections'] as List)
          ExpansionTile(
            leading: const Icon(Icons.leaderboard),
            title: Text(_pick(sec as Map<String, dynamic>, fa, 'title_en', 'title_fa')),
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                child: Text(_pick(sec, fa, 'desc_en', 'desc_fa')),
              ),
            ],
          ),
        const Divider(),
        _sectionTitle(context, fa ? 'واژه‌نامه' : 'Glossary'),
        for (final term in terms)
          ListTile(
            title: Text(term['term'] as String? ?? ''),
            subtitle: Text(_pick(term as Map<String, dynamic>, fa, 'def_en', 'def_fa')),
          ),
        _footer(context, fa),
      ],
    );
  }
}

class VectorsPage extends StatelessWidget {
  final DataBundle data;
  final bool fa;
  const VectorsPage({super.key, required this.data, required this.fa});
  @override
  Widget build(BuildContext context) {
    final vectors = data.vectors['vectors'] as List;
    final stats = data.framework['breach_stats'] as List;
    final csf = data.framework['nist_csf_2_functions'] as List;
    return Scaffold(
      appBar: AppBar(
        title: Text(fa
            ? 'راه‌های نفوذ به سازمان‌ها و مقابله'
            : 'Organization Intrusion Vectors & Countermeasures'),
      ),
      body: ListView(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Text(fa
                ? 'چارچوب: NIST CSF 2.0 (حکمرانی، شناسایی، محافظت، تشخیص، پاسخ، بازیابی) + مایتر اتک + SOC-CMM. هر بردار: نحوه‌ی کار، مثال واقعی، لاگ، قانون تشخیص، پیشگیری، تشخیص و پاسخ.'
                : 'Spine: NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover) + MITRE ATT&CK + SOC-CMM. Every vector: how it works, real example, log evidence, detection rule, prevention, detection and response.'),
          ),
          _sectionTitle(context, 'NIST CSF 2.0'),
          for (final f in csf)
            ListTile(
              leading: const Icon(Icons.account_balance),
              title: Text((f as Map<String, dynamic>)['id'] as String? ?? ''),
              subtitle: Text(_pick(f, fa, 'desc_en', 'desc_fa')),
            ),
          _sectionTitle(context, fa ? 'آمار نشت‌های واقعی' : 'Real Breach Data'),
          for (final st in stats)
            ListTile(
              leading: const Icon(Icons.bar_chart),
              title: Text(_pick(st as Map<String, dynamic>, fa, 'stat_en', 'stat_fa')),
              subtitle: Text(st['source'] as String? ?? ''),
            ),
          _sectionTitle(context,
              fa ? 'بردارهای نفوذ (${vectors.length})' : 'Intrusion Vectors (${vectors.length})'),
          for (final v in vectors)
            ExpansionTile(
              leading: Chip(label: Text((v as Map<String, dynamic>)['attck_id'] as String? ?? '')),
              title: Text(_pick(v, fa, 'title_en', 'title_fa')),
              subtitle: Text(v['tactic'] as String? ?? ''),
              children: [
                _vecRow(context, fa ? 'چگونه کار می‌کند' : 'How it works', _pick(v, fa, 'how_en', 'how_fa')),
                _vecRow(context, fa ? 'مثال واقعی' : 'Real example', _pick(v, fa, 'examples_en', 'examples_fa')),
                _vecRow(context, fa ? 'شواهد لاگ' : 'Log evidence', _pick(v, fa, 'log_evidence_en', 'log_evidence_fa')),
                _vecRow(context, 'Rule', '${v['detection_rule_id'] ?? ''}'),
                _vecRow(context, fa ? 'پیشگیری' : 'Prevention', _pick(v, fa, 'prevention_en', 'prevention_fa')),
                _vecRow(context, fa ? 'تشخیص' : 'Detection', _pick(v, fa, 'detection_en', 'detection_fa')),
                _vecRow(context, fa ? 'پاسخ' : 'Response', _pick(v, fa, 'response_en', 'response_fa')),
                _vecRow(context, fa ? 'آزمایشگاه' : 'Lab', _pick(v, fa, 'lab_en', 'lab_fa')),
                _vecRow(context, fa ? 'سوال آزمون' : 'Quiz', _pick(v, fa, 'quiz_q_en', 'quiz_q_fa')),
              ],
            ),
          _footer(context, fa),
        ],
      ),
    );
  }

  Widget _vecRow(BuildContext context, String label, String value) => Padding(
        padding: const EdgeInsets.fromLTRB(16, 4, 16, 4),
        child: RichText(
          text: TextSpan(
            style: DefaultTextStyle.of(context).style,
            children: [
              TextSpan(text: '$label: ', style: const TextStyle(fontWeight: FontWeight.bold)),
              TextSpan(text: value),
            ],
          ),
        ),
      );
}

// --- SOC Simulator (idea #1): timed incident drill with MTTD/MTTR scoring ---
class SimulatorPage extends StatefulWidget {
  final bool fa;
  const SimulatorPage({super.key, required this.fa});
  @override
  State<SimulatorPage> createState() => _SimulatorPageState();
}

class _SimulatorPageState extends State<SimulatorPage> {
  int _stage = 0; // 0 triage, 1 investigate, 2 contain, 3 debrief
  int _score = 0;
  int _elapsed = 0;
  int _mttd = -1;
  Timer? _timer;
  final List<String> _log = [];

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (mounted) setState(() => _elapsed++);
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _choose(bool correct, String note) {
    setState(() {
      _log.add(note);
      if (correct) {
        _score += 10;
        if (_stage == 0 && _mttd < 0) _mttd = _elapsed;
      } else {
        _score -= 5;
      }
      _stage++;
      if (_stage > 2) _timer?.cancel();
    });
  }

  @override
  Widget build(BuildContext context) {
    final fa = widget.fa;
    final stages = [
      (
        fa ? 'هشدار: کاربر روی لینک کلیک کرد؛ EDR می‌گوید Outlook یک PowerShell ساخته است. چه می‌کنی؟' : 'Alert: a user clicked a link; EDR says Outlook spawned PowerShell. What do you do?',
        [
          (fa ? 'تایید کن: هدر ایمیل، URL و پردازش را بررسی کن' : 'Verify: check mail headers, URL and the process', true),
          (fa ? 'نادیده بگیر — کاربر همیشه کلیک می‌کند' : 'Ignore it — users always click', false),
          (fa ? 'فورا کل شبکه را خاموش کن' : 'Shut down the whole network at once', false),
        ],
      ),
      (
        fa ? 'تایید شد: PowerShell رمزگذاری‌شده در حال اجراست. قدم بعد؟' : 'Confirmed: encoded PowerShell is running. Next step?',
        [
          (fa ? 'میزبان را ایزوله کن و حافظه/لاگ را حفظ کن' : 'Isolate the host and preserve memory/logs', true),
          (fa ? 'رمز کاربر را عوض کن و تمام' : 'Just reset the password and move on', false),
          (fa ? 'فایل را حذف کن و گزارش نده' : 'Delete the file and do not report it', false),
        ],
      ),
      (
        fa ? 'میزبان ایزوله شد. مهار کامل چیست؟' : 'Host is isolated. What completes containment?',
        [
          (fa ? 'IOCها را بلاک کن، رمزها را ریست کن و به کاربران اطلاع بده' : 'Block IOCs, reset credentials and notify users', true),
          (fa ? 'به همه بگو چیزی نشده است' : 'Tell everyone nothing happened', false),
          (fa ? 'باج را بپرداز' : 'Pay the ransom', false),
        ],
      ),
    ];
    return Scaffold(
      appBar: AppBar(
          title: Text(fa ? 'شبیه‌ساز ساک' : 'SOC Simulator')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: _stage <= 2
            ? Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(children: [
                    Chip(label: Text('${fa ? 'زمان' : 'Time'}: ${_elapsed}s')),
                    const SizedBox(width: 8),
                    Chip(label: Text('${fa ? 'امتیاز' : 'Score'}: $_score')),
                    const SizedBox(width: 8),
                    Chip(label: Text('${fa ? 'مرحله' : 'Stage'} ${_stage + 1}/3')),
                  ]),
                  const SizedBox(height: 16),
                  Text(stages[_stage].$1,
                      style: Theme.of(context).textTheme.titleMedium),
                  const SizedBox(height: 16),
                  for (final opt in stages[_stage].$2)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 8),
                      child: SizedBox(
                        width: double.infinity,
                        child: OutlinedButton(
                          onPressed: () => _choose(opt.$2, opt.$1),
                          child: Text(opt.$1),
                        ),
                      ),
                    ),
                ],
              )
            : ListView(
                children: [
                  Text(fa ? 'جمع‌بندی' : 'Debrief',
                      style: Theme.of(context).textTheme.headlineSmall),
                  const SizedBox(height: 8),
                  Text(fa
                      ? 'امتیاز: $_score از ۳۰. زمان تشخیص (MTTD): ${_mttd < 0 ? '—' : '$_mttd ثانیه'}. زمان تا مهار: $_elapsed ثانیه. درست: تایید → ایزوله و حفظ شواهد → بلاک IOC و اطلاع‌رسانی.'
                      : 'Score: $_score / 30. MTTD: ${_mttd < 0 ? '—' : '$_mttd s'}. Time to containment: $_elapsed s. Correct path: verify → isolate and preserve evidence → block IOCs and notify.'),
                  const SizedBox(height: 12),
                  for (final entry in _log) ListTile(
                    leading: const Icon(Icons.check),
                    title: Text(entry),
                  ),
                  const SizedBox(height: 12),
                  FilledButton(
                    onPressed: () => setState(() {
                      _stage = 0; _score = 0; _elapsed = 0; _mttd = -1; _log.clear();
                      _timer = Timer.periodic(const Duration(seconds: 1),
                          (_) { if (mounted) setState(() => _elapsed++); });
                    }),
                    child: Text(fa ? 'تمرین دوباره' : 'Run again'),
                  ),
                ],
              ),
      ),
    );
  }
}

// --- ATT&CK Coverage Heatmap (idea #2): mark techniques learned/detected ---
class HeatmapPage extends StatefulWidget {
  final DataBundle data;
  final bool fa;
  const HeatmapPage({super.key, required this.data, required this.fa});
  @override
  State<HeatmapPage> createState() => _HeatmapPageState();
}

class _HeatmapPageState extends State<HeatmapPage> {
  final Set<String> _learned = {};
  final Set<String> _detected = {};
  @override
  Widget build(BuildContext context) {
    final tactics = widget.data.mitre['tactics'] as List;
    var total = 0, learned = 0, detected = 0;
    for (final t in tactics) {
      for (final tech in (t as Map<String, dynamic>)['techniques'] as List? ?? []) {
        total++;
        if (_learned.contains(tech)) learned++;
        if (_detected.contains(tech)) detected++;
      }
    }
    return Scaffold(
      appBar: AppBar(
          title: Text(widget.fa ? 'نقشه‌ی پوشش مایتر اتک' : 'ATT&CK Coverage Heatmap')),
      body: ListView(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(widget.fa
                    ? 'روی یک تکنیک بزن تا «آموخته» شود، دوباره بزن تا «قابل تشخیص» شود. پیشرفت در این جلسه نگه داشته می‌شود (ذخیره‌ی دائمی در نسخه‌ی ۱٫۱).'
                    : 'Tap a technique to mark it learned, tap again to mark it detectable. Progress is kept for this session (saved progress in v1.1).'),
                const SizedBox(height: 8),
                LinearProgressIndicator(
                    value: total == 0 ? 0 : learned / total),
                Text(widget.fa
                    ? 'آموخته: $learned از $total • قابل تشخیص: $detected از $total'
                    : 'Learned: $learned / $total • Detectable: $detected / $total'),
              ],
            ),
          ),
          for (final t in tactics)
            ExpansionTile(
              title: Text(_pick(t as Map<String, dynamic>, widget.fa, 'name_en', 'name_fa')),
              children: [
                for (final tech in (t['techniques'] as List? ?? []))
                  ListTile(
                    leading: Icon(
                      _detected.contains(tech)
                          ? Icons.shield
                          : _learned.contains(tech)
                              ? Icons.school
                              : Icons.circle_outlined,
                      color: _detected.contains(tech)
                          ? Colors.green
                          : _learned.contains(tech)
                              ? Colors.amber
                              : null,
                    ),
                    title: Text(tech.toString()),
                    subtitle: Text(_detected.contains(tech)
                        ? (widget.fa ? 'قابل تشخیص' : 'Detectable')
                        : _learned.contains(tech)
                            ? (widget.fa ? 'آموخته' : 'Learned')
                            : (widget.fa ? 'یاد نگرفته' : 'Not learned')),
                    onTap: () => setState(() {
                      if (!_learned.contains(tech)) {
                        _learned.add(tech.toString());
                      } else if (!_detected.contains(tech)) {
                        _detected.add(tech.toString());
                      } else {
                        _learned.remove(tech);
                        _detected.remove(tech);
                      }
                    }),
                  ),
              ],
            ),
          _footer(context, widget.fa),
        ],
      ),
    );
  }
}

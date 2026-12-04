// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Official repository: https://github.com/vahidboush/soc-sentinel
import 'package:flutter_test/flutter_test.dart';
import 'package:soc_sentinel/branding.dart';
import 'package:soc_sentinel/main.dart';

Future<void> settle(WidgetTester tester) async {
  // pumpAndSettle never finishes while the loading spinner animates,
  // so pump a fixed number of frames instead.
  for (var i = 0; i < 10; i++) {
    await tester.pump(const Duration(milliseconds: 100));
  }
}

void main() {
  test('branding: owner is VahidBoush everywhere', () {
    expect(Branding.owner, 'VahidBoush');
    expect(Branding.fullName, 'SOC Sentinel by VahidBoush');
    expect(Branding.buildId, contains('VahidBoush'));
    expect(Branding.buildId, contains(Branding.version));
    // GitHub handle stays lowercase — it is a URL, not display branding.
    expect(Branding.repo, 'https://github.com/vahidboush/soc-sentinel');
    expect(Branding.copyrightEn, contains('VahidBoush'));
  });

  testWidgets('app builds and shows VahidBoush branding', (tester) async {
    await tester.pumpWidget(const SocSentinelApp());
    await settle(tester);
    expect(find.textContaining('SOC Sentinel by VahidBoush'), findsWidgets);
    expect(find.textContaining('VahidBoush'), findsWidgets);
  });

  testWidgets('language toggle switches to Persian', (tester) async {
    await tester.pumpWidget(const SocSentinelApp());
    await settle(tester);
    await tester.tap(find.text('فارسی'));
    await settle(tester);
    expect(find.text('EN'), findsOneWidget);
  });
}

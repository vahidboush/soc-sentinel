// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Branding + theme tests: identity must never drift silently.
import {BRAND} from '../src/branding';
import {fontFor, palette, severityColor} from '../src/theme';

describe('branding', () => {
  it('uses VahidBoush (capital V and B) everywhere', () => {
    expect(BRAND.owner).toBe('VahidBoush');
    expect(BRAND.buildId).toContain('VahidBoush');
    expect(BRAND.repo).toContain('vahidboush/soc-sentinel');
  });

  it('build id matches the version', () => {
    expect(BRAND.buildId).toBe(`SOCS-${BRAND.version}-VahidBoush`);
  });
});

describe('theme', () => {
  it('uses Samim for Persian, system for English', () => {
    expect(fontFor('fa', 'regular').fontFamily).toBe('Samim');
    expect(fontFor('fa', 'bold').fontFamily).toBe('Samim-Bold');
    expect(fontFor('fa', 'medium').fontFamily).toBe('Samim-Medium');
    expect(fontFor('en', 'bold').fontWeight).toBe('700');
    expect(fontFor('en', 'regular').fontFamily).toBeUndefined();
  });

  it('maps severities to colours', () => {
    expect(severityColor('Critical')).toBe(palette.red);
    expect(severityColor('High')).toBe(palette.red);
    expect(severityColor('Medium')).toBe(palette.amber);
    expect(severityColor('Low')).toBe(palette.green);
  });
});

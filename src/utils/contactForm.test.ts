import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_STORAGE_KEY,
  formatSuccessStatus,
  saveContactSubmission,
  validateContactInput,
} from './contactForm';

test('validateContactInput rejects empty or whitespace-only fields', () => {
  const result = validateContactInput({
    name: '   ',
    email: '',
    message: '  ',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateContactInput rejects malformed email addresses', () => {
  const result = validateContactInput({
    name: 'Alex Rivera',
    email: 'alex@invalid',
    message: 'Looking for team pricing details.',
  });

  assert.equal(result.valid, false);
  assert.equal(result.errors.name, undefined);
  assert.equal(result.errors.message, undefined);
  assert.equal(result.errors.email, 'Please enter a valid email address.');
});

test('validateContactInput accepts valid trimmed values', () => {
  const result = validateContactInput({
    name: '  Alex Rivera  ',
    email: ' alex@example.com ',
    message: '  We want to evaluate Pulse for 20 seats.  ',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.deepEqual(result.sanitized, {
    name: 'Alex Rivera',
    email: 'alex@example.com',
    message: 'We want to evaluate Pulse for 20 seats.',
  });
});

test('formatSuccessStatus produces exact user-facing confirmation message', () => {
  assert.equal(
    formatSuccessStatus('  Jordan Lee '),
    'Thanks, Jordan Lee! Your message has been recorded locally.'
  );
});

test('saveContactSubmission persists trimmed record in storage', () => {
  const map = new Map<string, string>();
  const mockStorage = {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };

  const fixedDate = new Date('2026-11-27T12:00:00.000Z');
  const saved = saveContactSubmission(
    {
      name: '  Alex Rivera ',
      email: 'alex@example.com',
      message: 'Tell us about onboarding.',
    },
    mockStorage,
    fixedDate
  );

  assert.equal(saved.name, 'Alex Rivera');
  assert.equal(saved.submittedAt, '2026-11-27T12:00:00.000Z');

  const stored = JSON.parse(map.get(CONTACT_STORAGE_KEY) || '[]');
  assert.equal(stored.length, 1);
  assert.equal(stored[0].email, 'alex@example.com');
});

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface StoredContactSubmission extends ContactFormInput {
  id: string;
  submittedAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const CONTACT_STORAGE_KEY = 'pulse_contact_submissions';

export function sanitizeContactInput(input: ContactFormInput): ContactFormInput {
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
  };
}

export function validateContactInput(input: ContactFormInput): {
  valid: boolean;
  errors: ContactFieldErrors;
  sanitized: ContactFormInput;
} {
  const sanitized = sanitizeContactInput(input);
  const errors: ContactFieldErrors = {};

  if (!sanitized.name) {
    errors.name = 'Please enter your name.';
  } else if (sanitized.name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!sanitized.message) {
    errors.message = 'Please enter a message.';
  } else if (sanitized.message.length < 5) {
    errors.message = 'Message must be at least 5 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function formatSuccessStatus(name: string): string {
  const cleanName = name.trim();
  return `Thanks, ${cleanName}! Your message has been recorded locally.`;
}

export function saveContactSubmission(
  input: ContactFormInput,
  storage?: Pick<Storage, 'getItem' | 'setItem'>,
  now: Date = new Date()
): StoredContactSubmission {
  const sanitized = sanitizeContactInput(input);
  const record: StoredContactSubmission = {
    ...sanitized,
    id: `msg_${now.getTime()}`,
    submittedAt: now.toISOString(),
  };

  if (storage) {
    try {
      const existingRaw = storage.getItem(CONTACT_STORAGE_KEY);
      const existing: StoredContactSubmission[] = existingRaw ? JSON.parse(existingRaw) : [];
      const next = Array.isArray(existing) ? [record, ...existing].slice(0, 50) : [record];
      storage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or serialization issues safely
    }
  }

  return record;
}

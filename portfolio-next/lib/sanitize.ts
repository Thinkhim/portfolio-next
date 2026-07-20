// Sanitize a single-line field: strip HTML chars and collapse newlines
export function sanitizeLine(value: string): string {
  return value
    .replace(/[<>"'`]/g, '')   // strip chars that enable XSS / header injection
    .replace(/[\r\n\t]+/g, ' ') // collapse whitespace (header injection)
    .trim();
}

// Sanitize a multi-line field: strip HTML chars but preserve newlines
export function sanitizeText(value: string): string {
  return value
    .replace(/[<>"'`]/g, '')   // strip XSS chars
    .replace(/\r\n/g, '\n')    // normalise line endings
    .trim();
}

// Keep the old export name so the route import doesn't break
export function sanitize(value: string): string {
  return sanitizeLine(value);
}

export interface ContactFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

// RFC-5321 practical email regex
const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

export function validate(fields: ContactFields): ValidationResult {
  const { name, email, subject, message } = fields;

  if (!name || name.length < 2 || name.length > 50)
    return { valid: false, error: 'Name must be between 2 and 50 characters.' };

  if (!email || !EMAIL_RE.test(email) || email.length > 254)
    return { valid: false, error: 'A valid email address is required.' };

  if (!subject || subject.length < 2 || subject.length > 100)
    return { valid: false, error: 'Subject must be between 2 and 100 characters.' };

  if (!message || message.length < 10 || message.length > 2000)
    return { valid: false, error: 'Message must be between 10 and 2000 characters.' };

  return { valid: true };
}

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export interface ContentItem {
  id: number;
  [key: string]: any;
}

export function toArray(field: any): string[] {
  if (Array.isArray(field)) return field;
  if (typeof field === 'string' && field.startsWith('[')) {
    try {
      return JSON.parse(field);
    } catch {
      return [];
    }
  }
  return [];
}

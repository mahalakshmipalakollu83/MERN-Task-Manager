export function validate(body) {
  if (!body || typeof body.title !== 'string' || !body.title.trim() || body.title.trim().length > 120) return 'Title must contain 1–120 characters.';
  if (body.completed !== undefined && typeof body.completed !== 'boolean') return 'Completed must be a boolean.';
  return null;
}

export function generateUUIDv4() {
  if (crypto && crypto.randomUUID) {
    return crypto.randomUUID(); // Inbyggd metod för UUID v4
  } else {
    // Fallback för äldre miljöer
    console.warn('crypto.randomUUID not supported, using simple fallback');
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}

export function isValidUUID(uuid) {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[4][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return typeof uuid === 'string' && uuidRegex.test(uuid);
}

export function isUUIDUnique(uuid, data) {
  return !data.some(p => p.id === uuid);
}
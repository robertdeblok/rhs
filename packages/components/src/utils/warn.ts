const seenWarnings = new Set<string>();

function isDevelopment(): boolean {
  try {
    const proc = (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process;
    if (proc?.env?.NODE_ENV === 'production') {
      return false;
    }
  } catch {
    // Browser-omgeving zonder process
  }
  return true;
}

/**
 * Toont een ontwikkelwaarschuwing in de console bij ongeldige attribuutwaarden.
 */
export function warnDev(component: string, message: string): void {
  if (!isDevelopment()) return;
  const key = `${component}:${message}`;
  if (seenWarnings.has(key)) return;
  seenWarnings.add(key);
  console.warn(`[${component}] ${message}`);
}

/**
 * Reset de deduplicatie-cache voor waarschuwingen (alleen voor tests).
 */
export function resetWarningsForTests(): void {
  seenWarnings.clear();
}

/**
 * Valideert een string-attribuut tegen toegestane waarden; valt terug op default met waarschuwing.
 */
export function validateEnum<T extends string>(
  component: string,
  attribute: string,
  value: string | undefined | null,
  allowed: readonly T[],
  fallback: T
): T {
  if (value === undefined || value === null || value === '') {
    return fallback;
  }
  if ((allowed as readonly string[]).includes(value)) {
    return value as T;
  }
  warnDev(
    component,
    `Ongeldige waarde "${value}" voor attribuut "${attribute}". Toegestaan: ${allowed.join(', ')}. Valt terug op "${fallback}".`
  );
  return fallback;
}

const lastAllowedAtByKey = new Map<string, number>();

export function checkAndUpdateCooldown(
    key: string,
    nowMs: number,
    cooldownMs: number
): { ok: true; remainingMs: 0 } | { ok: false; remainingMs: number } {
    const until = lastAllowedAtByKey.get(key) ?? 0;
    if (nowMs < until) {
        return { ok: false, remainingMs: until - nowMs };
    }
    lastAllowedAtByKey.set(key, nowMs + cooldownMs);
    return { ok: true, remainingMs: 0 };
}

export const DEFAULT_REACT_COOLDOWN_MS = 5000;



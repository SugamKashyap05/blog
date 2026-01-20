/**
 * Rate Limiter using Cloudflare KV
 * Limits requests per IP to prevent abuse
 */
import { Env } from '../index';

export class RateLimiter {
    private kv: KVNamespace;
    private limit: number;
    private windowMs: number;

    constructor(env: Env, limit = 10, windowMs = 60000) {
        this.kv = env.KV;
        this.limit = limit; // Max requests per window
        this.windowMs = windowMs; // Time window in ms (1 minute)
    }

    async isRateLimited(ip: string): Promise<boolean> {
        const key = `ratelimit:${ip}`;
        const current = await this.kv.get(key, 'json') as { count: number; reset: number } | null;

        const now = Date.now();

        if (!current || now > current.reset) {
            // New window
            await this.kv.put(key, JSON.stringify({ count: 1, reset: now + this.windowMs }), {
                expirationTtl: Math.ceil(this.windowMs / 1000)
            });
            return false;
        }

        if (current.count >= this.limit) {
            return true; // Rate limited
        }

        // Increment counter
        await this.kv.put(key, JSON.stringify({ count: current.count + 1, reset: current.reset }), {
            expirationTtl: Math.ceil((current.reset - now) / 1000)
        });
        return false;
    }
}

import { Env } from '../index';

export class KVService {
    private kv: KVNamespace;

    constructor(env: Env) {
        this.kv = env.KV;
    }

    async set(key: string, value: any, ttl?: number): Promise<void> {
        const options: any = {};
        if (ttl) options.expirationTtl = ttl;
        await this.kv.put(key, JSON.stringify(value), options);
    }

    async get<T>(key: string): Promise<T | null> {
        const value = await this.kv.get(key, 'json');
        return value as T | null;
    }

    async addToHistory(id: string, slug: string): Promise<void> {
        // Basic deduplication logic
        const key = `history:${id}`;
        await this.set(key, { slug, timestamp: Date.now() }, 60 * 60 * 24 * 30); // 30 days retention
    }

    async checkHistory(id: string): Promise<boolean> {
        const exists = await this.get(`history:${id}`);
        return !!exists;
    }
}

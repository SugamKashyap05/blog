export interface TrendStory {
    title: string;
    description: string;
    url: string;
    source: string;
    publishedAt: string;
}

export class TrendsService {
    private apiKey: string;

    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }

    async fetchTrends(category: string): Promise<TrendStory[]> {
        // Fallback/Mock for Free Tier limits
        if (!this.apiKey || this.apiKey === 'your_news_api_key') {
            console.log('Using Mock Trends Data (No API Key)');
            return [
                {
                    title: `The Future of ${category} in 2025`,
                    description: `A deep dive into how ${category} is evolving with AI integration.`,
                    url: 'https://example.com/mock-story',
                    source: 'MockNews',
                    publishedAt: new Date().toISOString()
                }
            ];
        }

        try {
            const url = `https://newsapi.org/v2/top-headlines?category=${category.toLowerCase()}&language=en&apiKey=${this.apiKey}`;
            const response = await fetch(url, { headers: { 'User-Agent': 'InfinityBlog/1.0' } });
            const data: any = await response.json();

            if (data.status !== 'ok') {
                throw new Error(`NewsAPI Error: ${data.message}`);
            }

            return data.articles.map((a: any) => ({
                title: a.title,
                description: a.description || '',
                url: a.url,
                source: a.source.name,
                publishedAt: a.publishedAt
            }));
        } catch (error) {
            console.error('Failed to fetch trends:', error);
            return [];
        }
    }
}

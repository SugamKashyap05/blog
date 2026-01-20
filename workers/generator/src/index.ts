import { TrendsService } from './services/trends_service';
import { AIService } from './services/ai_service';
import { GitHubService } from './services/github_service';
import { KVService } from './services/kv_service';
import { sanitizeContent, validateFrontmatter } from './utils/sanitizer';
import rotationConfig from '../config/rotation.json';
import promptConfig from '../config/prompts.json';

export interface Env {
    KV: KVNamespace;
    GITHUB_TOKEN: string;
    AI_API_KEY: string;
    NEWS_API_KEY: string;
    GITHUB_OWNER: string;
    GITHUB_REPO: string;
}

export default {
    async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext): Promise<void> {
        console.log("Cron triggered at", new Date().toISOString());
        const kv = new KVService(env);

        // 1. Determine Niche
        const currentHour = new Date().getUTCHours();
        const task = rotationConfig.schedule.find(t => t.hour === currentHour);

        if (!task) {
            console.log(`No task scheduled for hour ${currentHour}. Exiting.`);
            return;
        }
        console.log(`Starting generation for: ${task.category}`);

        // 2. Fetch Trends
        const trendsService = new TrendsService(env.NEWS_API_KEY);
        const stories = await trendsService.fetchTrends(task.category);

        // Find a fresh story (naive check)
        let selectedStory = null;
        for (const story of stories) {
            // Hash title or URL to create ID
            const id = btoa(story.url).substring(0, 32);
            const exists = await kv.checkHistory(id);
            if (!exists) {
                selectedStory = { ...story, id };
                break;
            }
        }

        if (!selectedStory) {
            console.log("No new stories found.");
            return; // Or fallback to "Evergreen"
        }

        // 3. Generate Content
        const aiService = new AIService(env.AI_API_KEY);
        const promptTemplate = (promptConfig as any)[task.category] || promptConfig['Tech'];

        const post = await aiService.generatePost(
            JSON.stringify(selectedStory),
            promptTemplate
        );

        if (!post) {
            console.error("AI failed to generate post.");
            return;
        }

        // 4. Publish
        const githubService = new GitHubService(env.GITHUB_TOKEN, env.GITHUB_OWNER, env.GITHUB_REPO);
        const result = await githubService.createPost(
            post.slug,
            post.content,
            `Auto-publish: ${post.title}`
        );

        if (result) {
            console.log(`Published: ${result}`);
            await kv.addToHistory(selectedStory.id, post.slug);
        }
    },
};

import { GoogleGenerativeAI } from '@google/generative-ai';

export interface GeneratedPost {
    title: string;
    slug: string;
    description: string;
    content: string; // The full markdown body including frontmatter
    tags: string[];
}

export class AIService {
    private genAI: GoogleGenerativeAI;

    constructor(apiKey: string) {
        this.genAI = new GoogleGenerativeAI(apiKey);
    }

    async generatePost(context: string, promptTemplate: string): Promise<GeneratedPost | null> {
        try {
            const model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });

            const prompt = promptTemplate.replace('{context}', context);

            const result = await model.generateContent(prompt);
            const response = result.response;
            const text = response.text();

            // Basic parsing (Assuming the LLM outputs valid Markdown with Frontmatter)
            // Robust impl would use regex to extract frontmatter fields
            const slugMatch = text.match(/slug:\s*['"]?([a-z0-9-]+)['"]?/);
            const titleMatch = text.match(/title:\s*['"]?(.+?)['"]?\n/);

            if (!slugMatch || !titleMatch) {
                console.error("AI Output missing slug or title");
                return null;
            }

            return {
                title: titleMatch[1],
                slug: slugMatch[1],
                description: "Auto-generated description", // Should also extract
                content: text,
                tags: ["AI", "Tech"] // Should extract
            };

        } catch (error) {
            console.error('AI Generation Failed:', error);
            return null;
        }
    }
}

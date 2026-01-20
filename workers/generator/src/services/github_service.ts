import { Octokit } from '@octokit/rest';

export class GitHubService {
    private octokit: Octokit;
    private owner: string;
    private repo: string;

    constructor(token: string, owner: string, repo: string) {
        this.octokit = new Octokit({ auth: token });
        this.owner = owner;
        this.repo = repo;
    }

    async createPost(slug: string, content: string, message: string): Promise<string | null> {
        try {
            const path = `src/content/blog/${slug}.md`;
            const base64Content = btoa(unescape(encodeURIComponent(content))); // Safe UTF-8 Base64

            // Check if file exists (Update vs Create logic could go here)
            // For now, strict create

            const response = await this.octokit.repos.createOrUpdateFileContents({
                owner: this.owner,
                repo: this.repo,
                path: path,
                message: message,
                content: base64Content,
                branch: 'main' // Target branch
            });

            return response.data.content?.html_url || 'Success';

        } catch (error) {
            console.error('GitHub Commit Failed:', error);
            return null;
        }
    }
}

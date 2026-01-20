export function getReadingTime(content: string): number {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
}

export function generateTOC(headings: { depth: number; slug: string; text: string }[]) {
    return headings.filter((h) => h.depth > 1 && h.depth < 4);
}

/**
 * Content Sanitizer
 * Strips potentially harmful content from AI-generated markdown
 */

const DANGEROUS_PATTERNS = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, // Script tags
    /on\w+\s*=/gi, // Event handlers
    /<iframe\b/gi,
    /<object\b/gi,
    /<embed\b/gi,
    /javascript:/gi,
    /data:text\/html/gi,
];

export function sanitizeContent(content: string): string {
    let sanitized = content;

    for (const pattern of DANGEROUS_PATTERNS) {
        sanitized = sanitized.replace(pattern, '');
    }

    return sanitized;
}

export function validateFrontmatter(content: string): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Check for required frontmatter
    if (!content.startsWith('---')) {
        errors.push('Missing frontmatter block');
        return { valid: false, errors };
    }

    // Check for title
    if (!/title:\s*.+/i.test(content)) {
        errors.push('Missing title in frontmatter');
    }

    // Check for description
    if (!/description:\s*.+/i.test(content)) {
        errors.push('Missing description in frontmatter');
    }

    // Check for pubDate
    if (!/pubDate:\s*.+/i.test(content)) {
        errors.push('Missing pubDate in frontmatter');
    }

    return { valid: errors.length === 0, errors };
}

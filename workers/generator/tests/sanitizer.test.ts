import { describe, it, expect } from 'vitest';
import { sanitizeContent, validateFrontmatter } from '../src/utils/sanitizer';

describe('Content Sanitizer', () => {
    it('should remove script tags', () => {
        const input = '<script>alert("xss")</script>Hello World';
        const output = sanitizeContent(input);
        expect(output).toBe('Hello World');
    });

    it('should remove event handlers', () => {
        const input = '<div onclick="alert()">Safe Div</div>';
        const output = sanitizeContent(input);
        expect(output).not.toContain('onclick');
    });

    it('should remove javascript: protocol', () => {
        const input = '<a href="javascript:alert()">Click</a>';
        const output = sanitizeContent(input);
        expect(output).not.toContain('javascript:');
    });
});

describe('Frontmatter Validator', () => {
    it('should validate correct frontmatter', () => {
        const content = `---
title: Test Post
description: A test post
pubDate: 2024-01-01
---
Content here`;
        const result = validateFrontmatter(content);
        expect(result.valid).toBe(true);
        expect(result.errors).toHaveLength(0);
    });

    it('should reject missing title', () => {
        const content = `---
description: A test post
pubDate: 2024-01-01
---
Content here`;
        const result = validateFrontmatter(content);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Missing title in frontmatter');
    });

    it('should reject content without frontmatter', () => {
        const content = 'Just plain content without frontmatter';
        const result = validateFrontmatter(content);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Missing frontmatter block');
    });
});

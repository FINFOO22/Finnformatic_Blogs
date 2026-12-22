/*
    YOUR BLOG POSTS LIVE IN THIS FILE.

    To publish a post:
    1. Copy one complete post object (from { to }, including its comma).
    2. Paste it inside the POSTS list.
    3. Change the id, title, date, category, excerpt and content.
    4. Put any image files in the images folder and use their file paths.

    Dates must use YYYY-MM-DD, for example: 2026-12-22.
    The category name is plain text. Use the same spelling for posts
    that belong in the same category.
*/

const POSTS = [
    {
        id: "welcome-to-the-blog",
        title: "Welcome to Finnformatics",
        date: "2026-12-22",
        category: "General",
        excerpt: "A short introduction to this blog and the subjects it will explore.",
        thumbnail: "",
        featured: true,
        content: `
            <h2>Welcome</h2>
            <p>This is a sample article to show how a post appears on the website.</p>
            <p>Replace this text with your own writing. You can add headings, paragraphs, links and images.</p>
            <h2>What to expect</h2>
            <p>Use this space to introduce the topic of your article.</p>
        `
    },
    {
        id: "sample-public-health-post",
        title: "A note on public health",
        date: "2026-12-15",
        category: "Public Health",
        excerpt: "A sample post showing how categories and dates appear in the archive.",
        thumbnail: "",
        featured: false,
        content: `
            <h2>Introduction</h2>
            <p>This is another example post. You can delete it or replace it with a real article.</p>
            <p>To add an image inside an article, use this pattern:</p>
            <figure>
                <img src="images/example-image.jpg" alt="Write a description of your image">
                <figcaption>Optional image caption.</figcaption>
            </figure>
            <p>Make sure the image file exists in the images folder and that the path is correct.</p>
        `
    }
];

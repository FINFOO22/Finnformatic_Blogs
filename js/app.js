// Shared website behaviour for Finnformatics.

document.addEventListener("DOMContentLoaded", function () {
    // Keep the copyright year up to date automatically.
    const year = document.getElementById("current-year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    showLatestPosts();
    setupBlogArchive();
    showArticle();
});

// Turn a date such as 2026-12-22 into a readable date.
function formatDate(dateText) {
    const date = new Date(dateText + "T12:00:00");
    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

// Create the small preview used on the home page and blog archive.
function createPostCard(post) {
    const card = document.createElement("article");
    card.className = "post-card";

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = "article.html?id=" + encodeURIComponent(post.id);
    link.textContent = post.title;
    title.appendChild(link);

    const meta = document.createElement("p");
    meta.className = "post-meta";
    meta.textContent = formatDate(post.date) + " · " + post.category;

    const excerpt = document.createElement("p");
    excerpt.className = "post-excerpt";
    excerpt.textContent = post.excerpt;

    card.append(title, meta, excerpt);
    return card;
}

// Show the three most recent posts on the home page.
function showLatestPosts() {
    const container = document.getElementById("latest-posts");
    if (!container || typeof POSTS === "undefined") return;

    container.innerHTML = "";
    const latest = [...POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

    if (latest.length === 0) {
        container.textContent = "There are no posts yet.";
        return;
    }

    latest.forEach(function (post) {
        container.appendChild(createPostCard(post));
    });
}

// Set up the category filter and date sorting on the blog page.
function setupBlogArchive() {
    const container = document.getElementById("blog-list");
    const categorySelect = document.getElementById("category-filter");
    const sortSelect = document.getElementById("sort-order");

    if (!container || !categorySelect || !sortSelect || typeof POSTS === "undefined") return;

    // Build the category list automatically from the categories used in posts.js.
    const categories = [...new Set(POSTS.map(post => post.category))].sort();
    categories.forEach(function (category) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });

    function renderPosts() {
        const selectedCategory = categorySelect.value;
        const sortOrder = sortSelect.value;

        let visiblePosts = POSTS.filter(function (post) {
            return selectedCategory === "all" || post.category === selectedCategory;
        });

        visiblePosts.sort(function (a, b) {
            if (sortOrder === "oldest") {
                return a.date.localeCompare(b.date);
            }
            return b.date.localeCompare(a.date);
        });

        container.innerHTML = "";

        if (visiblePosts.length === 0) {
            container.textContent = "No posts match this category yet.";
            return;
        }

        visiblePosts.forEach(function (post) {
            container.appendChild(createPostCard(post));
        });
    }

    categorySelect.addEventListener("change", renderPosts);
    sortSelect.addEventListener("change", renderPosts);
    renderPosts();
}

// Find the selected post from the ?id= part of the article URL.
function showArticle() {
    const container = document.getElementById("article-content");
    if (!container || typeof POSTS === "undefined") return;

    const parameters = new URLSearchParams(window.location.search);
    const postId = parameters.get("id");
    const post = POSTS.find(item => item.id === postId);

    if (!post) {
        container.innerHTML = "<h1>Article not found</h1><p>Please return to the <a href='blogs.html'>blog archive</a>.</p>";
        return;
    }

    // Post content is written by the site owner in posts.js.
    container.innerHTML = `
        <h1>${post.title}</h1>
        <p class="article-date">${formatDate(post.date)} · ${post.category}</p>
        <div class="article-body">${post.content}</div>
    `;
}

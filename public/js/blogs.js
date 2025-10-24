// public/js/blogs.js

let allBlogs = [];

async function loadBlogs() {
  try {
    // Fetch all posts from the API
    const res = await fetch('/api/posts');
    const blogs = await res.json();
    allBlogs = blogs; // store for filtering

    // Populate category dropdown
    populateCategories(blogs);

    // Render all blogs initially
    renderBlogs(blogs);

    // Handle category selection
    document.getElementById("categoryFilter").addEventListener("change", (e) => {
      const selected = e.target.value;
      if (selected === "all") {
        renderBlogs(allBlogs);
      } else {
        renderBlogs(allBlogs.filter(b => b.category && b.category.toLowerCase() === selected.toLowerCase()));
      }
    });

  } catch (err) {
    console.error('Failed loading blogs', err);
  }
}

function populateCategories(blogs) {
  const select = document.getElementById("categoryFilter");
  const categories = [...new Set(blogs.map(b => b.category || 'Uncategorized'))];
  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function renderBlogs(blogs) {
  const blogContainer = document.getElementById("blog-container");
  blogContainer.innerHTML = '';

  blogs.forEach(blog => {
    const card = document.createElement("div");
    card.classList.add("blog-card");
    card.innerHTML = `
      <img src="${blog.image}" alt="${escapeHtml(blog.title)}">
      <div class="blog-card-content">
        <div class="blog-card-title">${escapeHtml(blog.title)}</div>
        <div class="blog-card-desc">${escapeHtml(blog.description)}</div>
        <div class="blog-card-category"><em>${escapeHtml(blog.category || 'Uncategorized')}</em></div>
      </div>
    `;

    // Open post in new tab
    card.addEventListener("click", () => {
      window.open(`blog-details.html?slug=${encodeURIComponent(blog.slug)}`, '_blank');
    });

    blogContainer.appendChild(card);
  });
}

function escapeHtml(s) {
  return s.replaceAll('&', '&amp;')
           .replaceAll('<', '&lt;')
           .replaceAll('>', '&gt;');
}

document.addEventListener('DOMContentLoaded', loadBlogs);

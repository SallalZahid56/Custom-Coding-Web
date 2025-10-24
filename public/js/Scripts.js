document.addEventListener("DOMContentLoaded", async () => {
    const blogContainer = document.getElementById("blog-container");

    try {
        const response = await fetch("http://localhost:3000/api/blogs");
        const blogs = await response.json();

        blogs.forEach(blog => {
            const blogElement = document.createElement("div");
            blogElement.innerHTML = `
                <h2>${blog.title}</h2>
                <p>${blog.content}</p>
                <img src="${blog.image}" width="200">
                <hr>
            `;
            blogContainer.appendChild(blogElement);
        });
    } catch (error) {
        console.error("Error loading blogs:", error);
    }
});

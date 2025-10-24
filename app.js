const express = require('express');
const path = require('path');
const fs = require('fs');
const matter = require('gray-matter');


const app = express();
const port = 3001;

// Serve static files (CSS, JS, images)
app.use(express.static('.'));
app.use(express.static(path.join(__dirname, 'public/views')));

// Define routes to serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname + 'index.html'));
});


app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'views', 'about.html'));
});

app.get('/portfolio', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'views', 'portfolio.html'));
});

app.get('/team', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'views', 'team.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'view', 'contact.html'));
});


// Get all posts
app.get('/api/posts', (req, res) => {
    const postsDir = path.join(__dirname, 'public', 'posts');
    const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));

    const posts = files.map(filename => {
        const raw = fs.readFileSync(path.join(postsDir, filename), 'utf8');
        const parsed = matter(raw);
        return {
            slug: filename.replace('.md', ''),
            title: parsed.data.title || filename,
            description: parsed.data.description || parsed.content.substr(0, 150) + '...',
            image: parsed.data.image || '/public/imgs/default.jpg',
            date: parsed.data.date || '',
            category: parsed.data.category || 'Uncategorized'
        };
    });


    res.json(posts);
});

// Get a single post by slug
app.get('/api/posts/:slug', (req, res) => {
    const filePath = path.join(__dirname, 'public', 'posts', `${req.params.slug}.md`);
    if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Not found' });

    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = matter(raw);

    res.json({
        slug: req.params.slug,
        title: parsed.data.title || '',
        description: parsed.data.description || '',
        image: parsed.data.image || '',
        date: parsed.data.date || '',
        content: parsed.content
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at ${port}`);
});


import { useState } from "react";

import Header from "./components/Header";
import BlogCard from "./components/BlogCard";

import posts from "./data/posts.json";

import "./App.css";

function App() {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    // Get unique categories from JSON data
    const categories = [
        "All",
        ...new Set(posts.map(post => post.category))
    ];

    // Search and filter functionality
    const filteredPosts = posts.filter(post => {

        const matchesSearch =
            post.title.toLowerCase().includes(search.toLowerCase()) ||
            post.description.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || post.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="app">

            <Header />

            {/* Hero Section */}
            <section id="home" className="hero">
                <h1>Explore Our Blog</h1>

                <p>
                    Discover articles about programming,
                    technology and innovation.
                </p>
            </section>

            {/* Search and Filter */}
            <section id="posts" className="blog-section">

                <h2>Latest Articles</h2>

                <div className="controls">

                    <input
                        type="text"
                        placeholder="Search blog posts..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {categories.map((cat, index) => (
                            <option key={index} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>

                </div>

                <p className="results">
                    Showing {filteredPosts.length} of {posts.length} articles
                </p>

                {/* Dynamic Blog Cards */}
                <div className="blog-container">

                    {filteredPosts.length > 0 ? (

                        filteredPosts.map(post => (
                            <BlogCard
                                key={post.id}
                                post={post}
                            />
                        ))

                    ) : (

                        <p className="no-results">
                            No blog posts found!
                            Try another search or category.
                        </p>

                    )}

                </div>

            </section>

            {/* About Section */}
            <section id="about" className="about">
                <h2>About TechBlog</h2>

                <p>
                    TechBlog is a platform for exploring
                    technology, programming and innovation.
                    Learn something new with every article.
                </p>
            </section>

            {/* Footer */}
            <footer className="footer">
                <p>
                    © 2026 TechBlog. All Rights Reserved.
                </p>
            </footer>

        </div>
    );
}

export default App;

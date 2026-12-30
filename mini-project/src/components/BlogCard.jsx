
function BlogCard({ post }) {
    return (
        <article className="blog-card">

            <span className="category">
                {post.category}
            </span>

            <h3>{post.title}</h3>

            <p>{post.description}</p>

            <div className="post-info">
                <span>By {post.author}</span>
                <span>{post.readTime}</span>
            </div>

            <small>{post.date}</small>

        </article>
    );
}

export default BlogCard;

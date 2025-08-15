import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="card">
      <h3 style={{ marginTop: 0 }}>
        <Link to={`/post/${post.slug}`}>{post.title}</Link>
      </h3>
      <div className="muted" style={{ marginBottom: 8 }}>
        by {post.author?.username || "Unknown"} • {new Date(post.createdAt).toLocaleString()}
      </div>
      <div className="row">
        {post.tags?.map((t) => (
          <span key={t} className="tag">#{t}</span>
        ))}
      </div>
    </div>
  );
}

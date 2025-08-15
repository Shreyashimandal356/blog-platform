import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { api } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

async function fetchPost(idOrSlug) {
  const { data } = await api.get(`/posts/${idOrSlug}`);
  return data.post;
}

export default function PostDetail() {
  const { idOrSlug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: post, isLoading } = useQuery({ queryKey: ["post", idOrSlug], queryFn: () => fetchPost(idOrSlug) });

  const del = useMutation({
    mutationFn: async () => api.delete(`/posts/${post._id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      navigate("/");
    }
  });

  if (isLoading) return <div className="container">Loading...</div>;
  if (!post) return <div className="container">Not found</div>;

  const canEdit = user && (user.id === post.author?._id || user.role === "admin");

  return (
    <div className="container">
      <div className="card">
        <h1>{post.title}</h1>
        <div className="muted" style={{ marginBottom: 8 }}>
          by {post.author?.username || "Unknown"} • {new Date(post.createdAt).toLocaleString()}
        </div>
        <div className="markdown">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
        {canEdit && (
          <div className="row" style={{ marginTop: 16 }}>
            <Link className="btn secondary" to={`/edit/${post._id}`}>Edit</Link>
            <button className="btn danger" onClick={() => del.mutate()}>Delete</button>
          </div>
        )}
      </div>
    </div>
  );
}

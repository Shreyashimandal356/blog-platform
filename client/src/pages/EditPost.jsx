import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { api } from "../api/client.js";
import MarkdownEditor from "../components/MarkdownEditor.jsx";

export default function EditPost() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const { data: { post } } = await api.get(`/posts/${id}`);
        setTitle(post.title);
        setContent(post.content);
        setTags(post.tags?.join(", ") || "");
      } catch (e) {
        setErr("Failed to load post");
      }
    })();
  }, [id]);

  const update = useMutation({
    mutationFn: async () =>
      api.patch(`/posts/${id}`, {
        title,
        content,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean)
      }),
    onSuccess: ({ data }) => navigate(`/post/${data.post.slug}`),
    onError: (e) => setErr(e?.response?.data?.message || "Failed to update post")
  });

  const onSubmit = (e) => {
    e.preventDefault();
    update.mutate();
  };

  return (
    <div className="container" style={{ maxWidth: 800 }}>
      <h2>Edit Post</h2>
      <div className="card">
        <form onSubmit={onSubmit}>
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <label>Tags (comma-separated)</label>
          <input value={tags} onChange={(e) => setTags(e.target.value)} />
          <label>Content (Markdown)</label>
          <MarkdownEditor value={content} onChange={setContent} />
          {err && <div className="muted" style={{ color: "#e35e6b" }}>{err}</div>}
          <div style={{ marginTop: 12 }}>
            <button className="btn">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}

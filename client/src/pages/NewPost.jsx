import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/client.js";
import MarkdownEditor from "../components/MarkdownEditor.jsx";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: async () =>
      api.post("/posts", {
        title,
        content,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean)
      }),
    onSuccess: ({ data }) => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      navigate(`/post/${data.post.slug}`);
    },
    onError: (e) => setErr(e?.response?.data?.message || "Failed to create post")
  });

  const onSubmit = (e) => {
    e.preventDefault();
    create.mutate();
  };

  return (
    <div className="container" style={{ maxWidth: 800 }}>
      <h2>New Post</h2>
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
            <button className="btn">Publish</button>
          </div>
        </form>
      </div>
    </div>
  );
}

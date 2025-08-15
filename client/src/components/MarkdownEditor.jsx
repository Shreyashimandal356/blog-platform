import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownEditor({ value, onChange }) {
  const [tab, setTab] = useState("edit");
  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 12 }}>
        <button className={`btn ${tab === "edit" ? "" : "secondary"}`} onClick={() => setTab("edit")}>Edit</button>
        <button className={`btn ${tab === "preview" ? "" : "secondary"}`} onClick={() => setTab("preview")}>Preview</button>
      </div>
      {tab === "edit" ? (
        <textarea rows={16} value={value} onChange={(e) => onChange(e.target.value)} placeholder="Write Markdown here..." />
      ) : (
        <div className="markdown">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{value || "*Nothing to preview yet.*"}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}

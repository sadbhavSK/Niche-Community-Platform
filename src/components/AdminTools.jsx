import React, { useState, useEffect } from "react";
import useStore from "../store";
import RichTextEditor from "./RichTextEditor";

export default function AdminTools() {
  const user = useStore((s) => s.user);
  const communities = useStore((s) => s.communities);
  const addPost = useStore((s) => s.addPost);

  const [comm, setComm] = useState(communities[0]?.id || "tech");
  const [content, setContent] = useState("");

  useEffect(() => {
    const key = (e) => {
      if (e.altKey && e.key.toLowerCase() === "n") {
        document.querySelector('[contenteditable="true"]')?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  // Fallback when not signed in
  if (!user) {
    return (
      <div className="card card-hover" style={{ padding: 20 }}>
        <h3 className="title">Admin Tools</h3>
        <p className="muted">
          Please <b>sign in</b> to access admin features and post in your communities.
        </p>
      </div>
    );
  }

  //  Fallback when user is signed in but not an admin
  if (!(user.adminOf || []).length) {
    return (
      <div className="card card-hover" style={{ padding: 20 }}>
        <h3 className="title">Admin Tools</h3>
        <p className="muted">
          You’re signed in as <b>{user.name}</b>, but no admin communities are assigned.
        </p>
        <p className="muted">Ask the project owner to assign you as an admin.</p>
      </div>
    );
  }

  // Core admin interface
  const handlePost = () => {
    if (!content.trim()) {
      alert("Please enter some content before posting.");
      return;
    }
    addPost(comm, content);
    setContent("");
    alert("✅ Post published successfully!");
  };

  return (
    <div className="card card-hover" style={{ padding: 16 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h3 className="title" style={{ margin: 0 }}>
          Admin Tools
        </h3>
        <span className="chip">Admin: {user.adminOf.join(", ")}</span>
      </div>

      <div className="row" style={{ marginTop: 8, gap: 12, alignItems: "flex-start" }}>
        <select
          value={comm}
          onChange={(e) => setComm(e.target.value)}
          className="input"
          style={{
            padding: "6px 8px",
            borderRadius: 8,
            fontSize: 14,
            background: "var(--bg2)",
          }}
        >
          {communities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <div style={{ flex: 1 }}>
          <RichTextEditor value={content} onChange={setContent} />
        </div>

        <button
          className="btn"
          onClick={handlePost}
          style={{ alignSelf: "center", whiteSpace: "nowrap" }}
        >
          Publish Post
        </button>
      </div>

      <div className="muted" style={{ fontSize: 13, marginTop: 8 }}>
        Posts created here are visible to all users following this community.
      </div>
    </div>
  );
}

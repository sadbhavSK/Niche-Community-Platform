import React, { useState } from "react";
import useStore from "../store";

export default function Discover() {
  const { communities, followed, followCommunity, unfollowCommunity } = useStore();
  const [search, setSearch] = useState("");

  const filtered = communities.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card" style={{ padding: 20 }}>
      <h3 className="title">Discover Communities</h3>
      <input
        type="text"
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search communities..."
        className="input"
        style={{ width: "100%", margin: "10px 0" }}
      />

      <div className="row" style={{ flexWrap: "wrap", gap: 12 }}>
        {filtered.map(c => (
          <div key={c.id} className="surface" style={{ padding: 16, width: 260 }}>
            <div className="title">{c.name}</div>
            <p className="muted">{c.description}</p>
            {(followed || []).includes(c.id) ? (
              <button className="btn ghost" onClick={() => unfollowCommunity(c.id)}>
                Unfollow
              </button>
            ) : (
              <button className="btn" onClick={() => followCommunity(c.id)}>
                Follow
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

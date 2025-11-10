import React from "react";
import useStore from "../store";

export default function Recommendations() {
  const personalize = useStore((s) => s.personalize);
  const follow = useStore((s) => s.followCommunity);
  const followed = useStore((s) => s.followed);

  // ✅ Safely call personalize and handle empty cases
  let recs = [];
  try {
    recs = personalize?.() || [];
  } catch (e) {
    console.error("Error computing recommendations:", e);
  }

  if (!Array.isArray(recs) || recs.length === 0) {
    return (
      <div className="card card-hover" style={{ padding: 16 }}>
        <h3 className="title" style={{ margin: 0 }}>Recommended for you</h3>
        <p className="muted">No recommendations yet — follow more communities to personalize your feed.</p>
      </div>
    );
  }

  return (
    <div className="card card-hover" style={{ padding: 16 }}>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h3 className="title" style={{ margin: 0 }}>Recommended for you</h3>
        <span className="chip">Personalized</span>
      </div>

      <div className="row" style={{ marginTop: 12, flexWrap: "wrap" }}>
        {recs.map((c) => (
          <div key={c.id} className="surface card-hover" style={{ padding: 14, width: 280 }}>
            <div className="title" style={{ fontWeight: 700 }}>{c.name}</div>
            <div className="row" style={{ gap: 8, margin: "6px 0" }}>
              <span className="chip">{c.category}</span>
              <span className="chip">{c.members} members</span>
            </div>
            <div className="muted" style={{ fontSize: 14 }}>{c.description}</div>

            {!followed.includes(c.id) && (
              <button
                className="btn"
                style={{ marginTop: 8 }}
                onClick={() => follow(c.id)}
              >
                Follow
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

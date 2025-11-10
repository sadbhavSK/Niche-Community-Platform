import React, { useState } from "react";
import useStore from "../store";

export default function Profile() {
  const {
    user,
    signInWithGoogle,
    signOut,
    signInWithEmail,
    signUpWithEmail,
    followed,
  } = useStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = (e) => {
    e.preventDefault();
    if (isSignUp) {
      signUpWithEmail(email, password);
    } else {
      signInWithEmail(email, password);
    }
  };

  return (
    <div className="card" style={{ padding: 20 }}>
      <h3 className="title">Profile</h3>

      {!user ? (
        <div>
          <p className="muted">You are not signed in.</p>

          {/* Email / Password login form */}
          <form onSubmit={handleAuth} style={{ marginBottom: 12 }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ display: "block", marginBottom: 8, width: "100%" }}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ display: "block", marginBottom: 8, width: "100%" }}
            />
            <button className="btn" type="submit" style={{ width: "100%" }}>
              {isSignUp ? "Sign Up" : "Sign In"}
            </button>
          </form>

          <button
            className="btn ghost"
            style={{ width: "100%", marginBottom: 10 }}
            onClick={signInWithGoogle}
          >
            Sign in with Google
          </button>

          <button
            className="btn neutral"
            style={{ width: "100%" }}
            onClick={() => setIsSignUp(!isSignUp)}
          >
            {isSignUp ? "Have an account? Sign In" : "Create a new account"}
          </button>
        </div>
      ) : (
        <div>
          <div className="row" style={{ alignItems: "center", gap: 12 }}>
            <img
              src={user.avatar || "https://www.gravatar.com/avatar/?d=mp"}
              alt="avatar"
              width="60"
              height="60"
              style={{ borderRadius: "50%" }}
            />
            <div>
              <h4>{user.name}</h4>
              <p className="muted">{user.email}</p>
            </div>
          </div>

          <button
            className="btn ghost"
            style={{ marginTop: 10 }}
            onClick={signOut}
          >
            Sign Out
          </button>

          <h4 style={{ marginTop: 20 }}>Following Communities:</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {(followed || []).length > 0 ? (
              followed.map((c) => <span key={c} className="chip">{c}</span>)
            ) : (
              <span className="muted">No communities followed yet.</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

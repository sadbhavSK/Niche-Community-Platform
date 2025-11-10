
import React from 'react'

export default function Onboarding({ open, onClose }){
  if (!open) return null
  return (
    <div style={{position:'fixed', inset:0, background:'rgba(0,0,0,.45)', backdropFilter:'blur(3px)', display:'grid', placeItems:'center', zIndex:1000}}>
      <div className="card" style={{padding:22, width:600}}>
        <h2 className="title">Welcome to Niche Community 👋</h2>
        <ol className="muted">
          <li>Follow a few communities from the Discover tab.</li>
          <li>Create your first post and try reactions.</li>
          <li>Customize your feed: Recent or Top.</li>
          <li>Try Live Polls and check the Leaderboard.</li>
        </ol>
        <button className="btn" onClick={onClose}>Got it</button>
      </div>
    </div>
  )
}

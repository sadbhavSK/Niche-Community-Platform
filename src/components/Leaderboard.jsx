
import React from 'react'
import useStore from '../store'

export default function Leaderboard(){
  const posts = useStore(s=>s.posts)
  const scoreboard = posts.reduce((map, p) => {
    map[p.author] = (map[p.author]||0) + (p.score||0) + Object.values(p.reactions||{}).reduce((a,b)=>a+b,0)
    ;(p.comments||[]).forEach(c => { map[c.author] = (map[c.author]||0) + (c.score||0) })
    return map
  }, {})
  const rows = Object.entries(scoreboard).sort((a,b)=>b[1]-a[1]).slice(0,10)
  return (
    <div className="card card-hover" style={{padding:16}}>
      <h3 className="title" style={{margin:0}}>Top Contributors</h3>
      <ol className="muted">
        {rows.map(([name, points])=> <li key={name} style={{margin:'6px 0'}}><b className="title">{name}</b> — {points} pts</li>)}
      </ol>
    </div>
  )
}

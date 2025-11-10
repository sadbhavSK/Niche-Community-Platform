
import React, { useState } from 'react'
import useStore from '../store'

export default function Filters(){
  const { communities, followed, followCommunity, unfollowCommunity } = useStore()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const filtered = communities.filter(c => (cat==='all' || c.category===cat) && (c.name.toLowerCase().includes(q.toLowerCase()) || c.id.includes(q.toLowerCase())))
  const categories = ['all', ...Array.from(new Set(communities.map(c=>c.category)))]
  return (
    <div className="card card-hover" style={{padding:16}}>
      <div className="row">
        <input placeholder="Search communities..." value={q} onChange={e=>setQ(e.target.value)} style={{flex:1}}/>
        <select value={cat} onChange={e=>setCat(e.target.value)}>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="row" style={{marginTop:12, flexWrap:'wrap'}}>
        {filtered.map(c => (
          <div key={c.id} className="surface card-hover" style={{padding:14, width:280}}>
            <div className="row" style={{justifyContent:'space-between'}}>
              <div>
                <div className="title" style={{fontWeight:700}}>{c.name}</div>
                <div className="chip" title={c.category}>{c.category}</div>
              </div>
              {followed.includes(c.id) ?
                <button className="btn ghost" onClick={()=>unfollowCommunity(c.id)}>Unfollow</button> :
                <button className="btn" onClick={()=>followCommunity(c.id)}>Follow</button>}
            </div>
            <div className="muted" style={{marginTop:6, fontSize:14}}>{c.description}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

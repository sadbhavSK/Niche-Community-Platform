
import React from 'react'
import useStore from '../store'

export default function Notifications(){
  const notifications = useStore(s=>s.notifications)
  return (
    <div className="card card-hover" style={{padding:16}}>
      <div className="row" style={{justifyContent:'space-between'}}>
        <h3 className="title" style={{margin:0}}>Notifications</h3>
        <span className="chip">{notifications.length}</span>
      </div>
      <div className="col" style={{marginTop:8}}>
        {notifications.slice(0,10).map(n => (
          <div key={n.id} className="surface card-hover" style={{padding:10}}>
            <div>{n.text}</div>
            <small className="muted">{new Date(n.createdAt).toLocaleString()}</small>
          </div>
        ))}
        {notifications.length===0 && <div className="muted">No alerts yet.</div>}
      </div>
    </div>
  )
}

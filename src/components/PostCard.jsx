
import React, { useState } from 'react'
import dayjs from 'dayjs'
import useStore from '../store'

function Comment({ postId, node, depth=0 }){
  const [reply, setReply] = useState('')
  const addComment = useStore(s=>s.addComment)
  const voteComment = useStore(s=>s.voteComment)
  return (
    <div style={{marginLeft: depth*16, paddingTop:8}}>
      <div className="row" style={{justifyContent:'space-between'}}>
        <div className="row" style={{gap:8}}>
          <span className="chip"><span className="dot"></span> {node.author}</span>
          <small className="muted">{dayjs(node.createdAt).fromNow?.() || new Date(node.createdAt).toLocaleString()}</small>
        </div>
        <div className="row" style={{gap:6}}>
          <button className="btn ghost" onClick={()=>voteComment(postId, node.id, +1)}>▲</button>
          <div>{node.score||0}</div>
          <button className="btn ghost" onClick={()=>voteComment(postId, node.id, -1)}>▼</button>
        </div>
      </div>
      <div style={{marginTop:6}} dangerouslySetInnerHTML={{__html:node.content}} />
      <div className="row" style={{marginTop:6}}>
        <input placeholder="Reply..." value={reply} onChange={e=>setReply(e.target.value)} style={{flex:1}}/>
        <button className="btn" onClick={()=>{ if(!reply.trim())return; addComment(postId, reply, node.id); setReply('') }}>Reply</button>
      </div>
      {(node.replies||[]).map(r=> <Comment key={r.id} postId={postId} node={r} depth={depth+1} />)}
    </div>
  )
}

export default function PostCard({ post }){
  const votePost = useStore(s=>s.votePost)
  const reactToPost = useStore(s=>s.reactToPost)
  const addComment = useStore(s=>s.addComment)
  const [comment, setComment] = useState('')
  return (
    <div className="card card-hover" style={{padding:16, marginBottom:16}}>
      <div className="row" style={{justifyContent:'space-between'}}>
        <div className="row" style={{gap:8}}>
          <span className="chip">{post.communityId}</span>
          <strong className="title">{post.author}</strong>
          <small className="muted">{new Date(post.createdAt).toLocaleString()}</small>
        </div>
        <div className="row">
          <button className="btn neutral" onClick={()=>votePost(post.id, +1)}>▲</button>
          <div style={{width:34, textAlign:'center'}}>{post.score}</div>
          <button className="btn ghost" onClick={()=>votePost(post.id, -1)}>▼</button>
        </div>
      </div>
      <div style={{marginTop:8}} dangerouslySetInnerHTML={{__html:post.content}} />
      <div className="row" style={{marginTop:10, gap:8}}>
        {['👍','🔥','🎉','💡','💬'].map(e => (
          <button key={e} className="btn ghost" onClick={()=>reactToPost(post.id, e)}>{e} {(post.reactions?.[e]||0)}</button>
        ))}
      </div>
      <div className="row" style={{marginTop:10}}>
        <input value={comment} onChange={e=>setComment(e.target.value)} placeholder="Write a comment..." style={{flex:1}}/>
        <button className="btn" onClick={()=>{ if(!comment.trim())return; addComment(post.id, comment); setComment('') }}>Comment</button>
      </div>
      <div style={{marginTop:8}}>
        {(post.comments||[]).map(c => <Comment key={c.id} postId={post.id} node={c} />)}
      </div>
    </div>
  )
}


import React, { useMemo } from 'react'
import useStore from '../store'
import PostCard from './PostCard'

export default function Feed({ mode='recent' }){
  const posts = useStore(s=>s.posts)
  const followed = useStore(s=>s.followed)
  const filtered = useMemo(()=> posts.filter(p=>followed.includes(p.communityId)), [posts, followed])
  const sorted = useMemo(()=> {
    const arr = [...filtered]
    if (mode==='recent') return arr.sort((a,b)=>b.createdAt-a.createdAt)
    if (mode==='top') return arr.sort((a,b)=>b.score-a.score)
    return arr
  }, [filtered, mode])
  return <div>{sorted.map(p=> <PostCard key={p.id} post={p} />)}</div>
}


import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from './store'
import Filters from './components/Filters'
import Recommendations from './components/Recommendations'
import Feed from './components/Feed'
import Polls from './components/Polls'
import Leaderboard from './components/Leaderboard'
import Notifications from './components/Notifications'
import Onboarding from './components/Onboarding'
import Profile from './components/Profile'
import AdminTools from './components/AdminTools'

function ThemeToggle(){
  const [theme, setTheme] = useState(() => (localStorage.getItem('theme') || 'dark'))
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])
  return (
    <button className="btn ghost" onClick={()=> setTheme(t=> t==='dark'?'light':'dark')} aria-label="Toggle theme">
      {theme==='dark' ? '☀️ Light' : '🌙 Dark'}
    </button>
  )
}

export default function App(){
  const [tab, setTab] = useState('feed')
  const [mode, setMode] = useState('recent')
  const addNotification = useStore(s=>s.addNotification)

  useEffect(()=>{
    const id = setInterval(()=>{
      addNotification({ text:'🔥 Trending discussion in Tech Innovators' })
    }, 22000)
    return ()=>clearInterval(id)
  }, [])

  const TabButton = ({ id, children }) => (
    <button className={'btn ' + (tab===id? '' : 'ghost')} onClick={()=>setTab(id)}>{children}</button>
  )

  return (
    <div className="container">
      <motion.header
        initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} transition={{duration:.25}}
        className="topbar row" style={{justifyContent:'space-between', marginBottom:16, padding:12}}
      >
        <div className="row" style={{gap:10}}>
          <h1 className="title" style={{margin:0}}>Niche Community</h1>
          <span className="chip">Real-time</span>
          <span className="chip">Threaded</span>
          <span className="chip">Personalized</span>
        </div>
        <div className="row" style={{gap:8}}>
          <TabButton id="feed">Feed</TabButton>
          <TabButton id="discover">Discover</TabButton>
          <TabButton id="polls">Polls</TabButton>
          <TabButton id="leaderboard">Leaderboard</TabButton>
          <TabButton id="notifications">Alerts</TabButton>
          <TabButton id="profile">Profile</TabButton>
          <TabButton id="admin">Admin</TabButton>
          <ThemeToggle />
        </div>
      </motion.header>

      <div className="card card-hover" style={{padding:12, marginBottom:14}}>
        {tab==='feed' && (
  <div className="row">
    <div className="row" role="tablist" aria-label="Feed sort">
      <button
        className={'btn ' + (mode==='recent'?'':'ghost')}
        onClick={()=>setMode('recent')}
      >
        Most Recent
      </button>
      <button
        className={'btn ' + (mode==='top'?'':'ghost')}
        onClick={()=>setMode('top')}
      >
        Top
      </button>
    </div>
  </div>
)}

        {tab==='discover' && <div className="row"><span className="badge">Smart Filters</span><span className="badge">Interest Clusters</span></div>}
      </div>

      <main className="row" style={{alignItems:'flex-start'}}>
        <motion.div
          key={'left-'+tab}
          initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} transition={{duration:.25}}
          style={{flex:2, minWidth:320}}
        >
          <AnimatePresence mode="wait">
            {tab==='feed' && (
              <motion.div key="feed" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.25}}>
                <Feed mode={mode} />
              </motion.div>
            )}
            {tab === 'discover' && (
  <motion.div key="discover">
    <Filters />
    <div style={{ height: 10 }} />
    <Recommendations />
  </motion.div>
)}
            {tab==='polls' && (
              <motion.div key="polls" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.25}}>
                <Polls />
              </motion.div>
            )}
            {tab==='leaderboard' && (
              <motion.div key="leaderboard" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.25}}>
                <Leaderboard />
              </motion.div>
            )}
            {tab==='notifications' && (
              <motion.div key="notifications" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.25}}>
                <Notifications />
              </motion.div>
            )}
            {tab==='profile' && (
              <motion.div key="profile" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.25}}>
                <Profile />
              </motion.div>
            )}
            {tab === 'admin' && (
  <motion.div key="admin">
    <AdminTools />
  </motion.div>
)}
          </AnimatePresence>
        </motion.div>

        <aside style={{flex:1, minWidth:300, display:'flex', flexDirection:'column', gap:14}}>
          <div className="card card-hover" style={{padding:16}}>
            <h3 className="title" style={{margin:0}}>Quick Tips</h3>
            <ul className="muted">
              <li>Posts, comments, reactions update in real-time across tabs.</li>
              <li>Follow communities to curate your feed.</li>
              <li>Use the Admin tab to post rich content.</li>
              <li>Press <span className="kbd">Alt</span> + <span className="kbd">N</span> to focus new post editor (demo).</li>
            </ul>
          </div>
          <Notifications />
        </aside>
      </main>

      <Onboarding open={localStorage.getItem('onboarding_done')!=='1'} onClose={()=>{ localStorage.setItem('onboarding_done','1'); location.reload() }} />
    </div>
  )
}

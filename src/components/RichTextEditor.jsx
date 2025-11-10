
import React, { useRef } from 'react'

export default function RichTextEditor({ value, onChange }){
  const areaRef = useRef(null)
  const exec = (cmd, arg=null) => {
    document.execCommand(cmd, false, arg)
    onChange(areaRef.current.innerHTML)
    areaRef.current.focus()
  }
  return (
    <div className="surface" style={{padding:12}}>
      <div className="toolbar row" style={{marginBottom:8}}>
        <button onClick={()=>exec('bold')}><b>B</b></button>
        <button onClick={()=>exec('italic')}><i>I</i></button>
        <button onClick={()=>exec('underline')}><u>U</u></button>
        <button onClick={()=>{ const url = prompt('Enter link URL'); if(url) exec('createLink', url) }}>Link</button>
        <button onClick={()=>{ const url = prompt('Image URL'); if(url){ document.execCommand('insertImage', false, url); onChange(areaRef.current.innerHTML); areaRef.current.focus() } }}>Image</button>
      </div>
      <div
        ref={areaRef}
        contentEditable
        onInput={(e)=>onChange(e.currentTarget.innerHTML)}
        dangerouslySetInnerHTML={{__html:value||''}}
        style={{minHeight:110, padding:12, border:'1px dashed var(--border)', borderRadius:10}}
      />
    </div>
  )
}

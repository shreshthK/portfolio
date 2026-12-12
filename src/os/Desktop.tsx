import {useCallback, useEffect, useRef, useState} from 'react'
import {Content, Resume, intro} from './Content'
import {Icon, Buddy, Cat} from './Icons'
import {Arcade, Paint, Beats, Terminal} from './Toys'
import {read, save, tone, sections, nextCode, cheatCode} from './system'
import './base.css'
import './desktop.css'

const names=['Welcome',...sections,'Arcade','Paint','Beats','Terminal','Secrets']
const secrets=[
 ['Cat person','Pet the desktop cat.'],
 ['Cat translator','Speak cat in Terminal.'],
 ['Disco fever','Ask Terminal for admin privileges with sudo.'],
 ['Debugger','Catch three bugs in one game.'],
 ['Color theory','Save a drawing with three different inks.'],
 ['Producer','Play a loop with at least twelve lit pads.'],
 ['Old school','A famous cheat code. The shell cat knows it.'],
 ['Best friends','Tap the computer in Welcome three times.']
]
const wallpapers=['Lavender','Mint','Peach','Sky','Midnight']
const directions:Record<string,string>={ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→'}

function Clock(){
 const [date,set]=useState(()=>new Date())
 useEffect(()=>{const id=setInterval(()=>set(new Date()),10000);return ()=>clearInterval(id)},[])
 return <time title={date.toLocaleDateString()}>{date.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}</time>
}

function Frame({id,order,active,hidden,focus,close,minimize,children}:{
 id:number;order:number;active:boolean;hidden:boolean;focus:()=>void;close:()=>void;minimize:()=>void;children:React.ReactNode
}){
 const [max,expand]=useState(false)
 const [pos,move]=useState<{left:number;top:number}>()
 const drag=useRef<{x:number;y:number}|undefined>(undefined)
 useEffect(()=>{
  function reset(){move(undefined)}
  window.addEventListener('resize',reset)
  return ()=>window.removeEventListener('resize',reset)
 },[])
 return <article className={'pane app'+id+(max?' max':'')+(active?' active':'')} aria-label={names[id]} hidden={hidden}
  style={{zIndex:order+1,...(!max&&pos?{...pos,right:"auto",bottom:"auto"}:{})}} onPointerDownCapture={focus} onFocusCapture={focus}>
  <div className="titlebar" onPointerDown={e=>{
   if(max||e.button!==0||(e.target as HTMLElement).closest('button')||window.innerWidth<=760)return
   const rect=e.currentTarget.parentElement!.getBoundingClientRect()
   drag.current={x:e.clientX-rect.left,y:e.clientY-rect.top}
   e.currentTarget.setPointerCapture(e.pointerId)
  }} onPointerMove={e=>{
   if(!drag.current)return
   const rect=e.currentTarget.parentElement!.getBoundingClientRect()
   move({left:Math.max(0,Math.min(innerWidth-rect.width-6,e.clientX-drag.current.x)),
    top:Math.max(46,Math.min(innerHeight-rect.height-66,e.clientY-drag.current.y))})
  }} onLostPointerCapture={()=>drag.current=undefined}
   onDoubleClick={e=>{if(!(e.target as HTMLElement).closest('button'))expand(!max)}}>
   <Icon id={id}/><b>{id===0?'Welcome.txt':names[id]}</b><i/>
   <button aria-label="Minimize" onClick={minimize}>−</button>
   <button aria-label={max?'Restore':'Maximize'} onClick={()=>expand(!max)}>{max?'❐':'□'}</button>
   <button aria-label="Close" onClick={close}>×</button>
  </div>
  <div className="inner">{children}</div>
 </article>
}

export default function Desktop(){
 const [stack,setStack]=useState([0])
 const [hidden,hide]=useState<number[]>([])
 const [menu,setMenu]=useState<{x:number;y:number}|null>(null)
 const [wall,setWall]=useState(()=>Number(read('wall','0')))
 const [sound,setSound]=useState(false)
 const [found,setFound]=useState(()=>read('found',''))
 const discovered=useRef(found)
 const [message,notify]=useState('')
 const [saver,setSaver]=useState(false)
 const [dancing,dance]=useState(false)
 const [taps,tap]=useState(0)
 const [typed,type]=useState('')
 const top=stack.filter(i=>!hidden.includes(i)).at(-1)
 const unlock=useCallback((id:number)=>{
  if(discovered.current.includes(String(id)))return
  discovered.current+=id
  setFound(discovered.current)
  save('found',discovered.current)
  notify('★ Unlocked · '+secrets[id][0])
 },[])
 useEffect(()=>{
  if(!message)return
  const timer=setTimeout(()=>notify(''),3200)
  return ()=>clearTimeout(timer)
 },[message])
 useEffect(()=>{
  if(!dancing)return
  const timer=setTimeout(()=>dance(false),6500)
  return ()=>clearTimeout(timer)
 },[dancing])
 const open=useCallback((id:number)=>{
  setStack(old=>old[old.length-1]===id?old:[...old.filter(n=>n!==id),id])
  hide(old=>old.includes(id)?old.filter(n=>n!==id):old)
  setMenu(null)
 },[])
 function launch(id:number){open(id);if(sound)tone(370+id*36,.1)}
 function wallpaper(n:number){setWall(n);save('wall',String(n));setMenu(null)}
 const cheat=useCallback((key:string)=>{
  type(old=>nextCode(old,key))
 },[])
 useEffect(()=>{
  if(typed===cheatCode){unlock(6);dance(true);type('');notify('★ Midnight wallpaper unlocked');wallpaper(4)}
 },[typed,unlock])
 useEffect(()=>{
  function keys(e:KeyboardEvent){
   if(saver){setSaver(false);e.preventDefault();return}
   if(e.key==='Escape'){setMenu(null);dance(false);return}
   if(e.target instanceof HTMLInputElement||e.metaKey||e.ctrlKey||e.altKey)return
   if(e.key==='/'||e.key==='~'){e.preventDefault();open(8)}
   if(e.key==='?')open(9)
   if(!e.repeat)cheat(directions[e.key]??e.key.toLowerCase())
  }
  window.addEventListener('keydown',keys)
  return ()=>window.removeEventListener('keydown',keys)
 },[open,cheat,saver])
 function toggleMenu(x:number,y:number){setMenu(menu?null:{x:Math.max(4,Math.min(x,innerWidth-265)),y:Math.max(44,Math.min(y,innerHeight-470))})}
 function shortcut(id:number){
  return <button key={id} onClick={()=>launch(id)}><Icon id={id}/><span>{names[id]}</span></button>
 }
 return <div className={'desk wall'+wall+(dancing?' disco':'')} onPointerDown={e=>{
  if(!(e.target as HTMLElement).closest('.popup,.launcher'))setMenu(null)
 }} onContextMenu={e=>{
  if((e.target as HTMLElement).closest('article,.popup'))return
  e.preventDefault();toggleMenu(e.clientX,e.clientY)
 }}>
  <div className="menubar">
   <button className="launcher" onClick={()=>toggleMenu(8,46)} aria-expanded={!!menu}><span>✿</span> Kandari OS ▾</button>
   <button onClick={()=>launch(0)}>Home</button>
   <button onClick={()=>launch(5)}>Play</button>
   <button onClick={()=>wallpaper((wall+1)%4)}>Wallpaper</button>
   <div className="spacer"/>
   <button className="trophy" onClick={()=>launch(9)} aria-label="Secrets"><Icon id={9}/>{found.length}/8</button>
   <button className="volume" aria-label="Sound" aria-pressed={sound} onClick={()=>{if(!sound)tone(440,.18);setSound(!sound)}}>
    <svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 9h4l6-5v16l-6-5H2Z" fill="currentColor"/><path d={sound?'M15 8q4 4 0 8M18 5q7 7 0 14':'M16 9l6 6m0-6-6 6'} fill="none" stroke="currentColor" strokeWidth="2"/></svg>
   </button>
   <Clock/>
  </div>
  <nav aria-label="Portfolio">{[1,2,3,4].map(shortcut)}</nav>
  <nav aria-label="Playground">{[5,6,7,8].map(shortcut)}</nav>
  <button className="cat" aria-label="Pet the cat" title="Mochi" onClick={()=>{
   if(found.includes('0'))notify('Mochi says meow. Try that in Terminal.')
   unlock(0);if(sound)tone(720,.15)
  }}><Cat/></button>
  {stack.slice().sort((a,b)=>a-b).map(id=>{
   const props={unlock,sound,active:!saver&&top===id}
   return <Frame order={stack.indexOf(id)} key={id} id={id} active={top===id} hidden={hidden.includes(id)} focus={()=>open(id)}
    minimize={()=>hide([...hidden,id])} close={()=>setStack(stack.filter(n=>n!==id))}>
    {id===0?<div className="welcome">
     <div className="hello"><span/> HELLO, WORLD!</div>
     <h1>Shreshth<br/>Kandari<span>.</span></h1>
     <button className="buddy" aria-label="Say hello to the computer" onClick={()=>{
      tap(taps+1);if(sound)tone(440+taps%3*110,.18)
      if(taps%3===2){unlock(7);dance(true)}
      else notify(taps%3?'One more high five!':'High five! ✋')
     }}><Buddy happy={taps%3!==0||dancing}/></button>
     <h2>Senior Software Developer</h2>
     <p>{intro}</p>
     <div className="welcome-actions"><button className="key green" onClick={()=>launch(1)}>Open projects →</button><Resume/></div>
    </div>:id<=4?<Content page={id-1}/>:id===5?<Arcade {...props}/>:id===6?<Paint {...props}/>:id===7?<Beats {...props} enable={()=>setSound(true)}/>:id===8?<Terminal {...props} open={open} party={()=>dance(true)} saver={()=>setSaver(true)}/>:<>
     <div className="spread"><b>Discovery log</b><b>{found.length} / 8</b></div>
     <progress value={found.length} max="8"/>
     {secrets.map(([name,hint],i)=><div className="hint" key={name}>{found.includes(String(i))?'★ '+name:'☆ '+hint}</div>)}
     <p>{found.length===8?'All secrets found! You run this place.':'Cheat pad'}</p>
     <div className="cheat">{['↑','↓','←','→','B','A'].map(k=><button key={k} className="key" onClick={()=>cheat(k.toLowerCase())}>{k}</button>)}</div>
    </>}
   </Frame>
  })}
  <footer className="taskbar">
   <button className="key launcher" onClick={()=>toggleMenu(8,innerHeight-470)}><span>✿</span> Start</button>
   <div className="tasks">{stack.slice().sort((a,b)=>a-b).map(i=><button className="key" aria-label={names[i]} aria-pressed={i===top} key={i} onClick={()=>i===top?hide([...hidden,i]):launch(i)}><Icon id={i}/><span>{names[i]}</span></button>)}</div>
   <button className="show" onClick={()=>top===undefined?(stack.length?hide([]):open(0)):hide([...stack])} title="Show desktop" aria-label="Show desktop"><Icon id={0}/></button>
  </footer>
  {menu&&<div className="popup" style={{left:menu.x,top:menu.y}}>
   <b>Kandari OS v2.0</b>
   {names.map((name,i)=><button key={name} onClick={()=>launch(i)}><Icon id={i}/>{name}</button>)}
   <div className="themes">{wallpapers.map((w,i)=>i<4||found.includes('6')?<button title={w} aria-label={w} key={w} className={'wall'+i} onClick={()=>wallpaper(i)}>{wall===i?'✓':''}</button>:null)}</div>
   <button onClick={()=>{hide([...stack]);setMenu(null)}}>Show desktop</button>
   <button onClick={()=>{setSaver(true);setMenu(null)}}>Screensaver</button>
  </div>}
  {saver&&<button autoFocus className="saver" aria-label="Exit screensaver" onClick={()=>setSaver(false)}><span><b>✿ SK</b></span><small>Click or press any key to wake</small></button>}
  {message&&<div role="status" className="notice">{message}</div>}
 </div>
}

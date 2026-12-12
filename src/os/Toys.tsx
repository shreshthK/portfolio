import { useEffect, useRef, useState } from 'react'
import { read, save, tone, step, type Game } from './system'

type Toy = { active:boolean; unlock:(n:number)=>void; sound:boolean }
const initial:Game = {body:[60,59,58],bug:64,dir:1,over:false}
const arrows = ['ArrowUp','ArrowLeft','ArrowDown','ArrowRight']
const moves = [-14,-1,14,1]

export function Arcade({active,unlock,sound}:Toy){
 const [game,setGame]=useState(initial)
 const [running,run]=useState(false)
 const [best,setBest]=useState(()=>Number(read('best','0')))
 const turn=useRef(1)
 const score=game.body.length-3
 function steer(d:number){
  if(!active||game.over)return
  if(d!==-game.dir)turn.current=d
  run(true)
 }
 useEffect(()=>{
  if(!active||!running||game.over)return
  const tick=setTimeout(()=>{
   const next=step(game,turn.current)
   if(next.over){run(false);if(sound)tone(112,.3)}
   if(next.body.length>game.body.length){
    if(sound)tone(620,.1)
    if(score+1>=3)unlock(3)
    if(score+1>best){setBest(score+1);save('best',String(score+1))}
   }
   setGame(next)
  },Math.max(95,220-score*8))
  return ()=>clearTimeout(tick)
 },[active,running,game,best,sound,score,unlock])
 useEffect(()=>{
  if(!active)return
  function keys(e:KeyboardEvent){
   const i=arrows.indexOf(e.key)
   if(i>=0){e.preventDefault();steer(moves[i])}
  }
  window.addEventListener('keydown',keys)
  return ()=>window.removeEventListener('keydown',keys)
 })
 return <div className="arcade">
  <div className="spread"><b>Bug bytes</b><small>FIXED {score} / BEST {best}</small></div>
  <div className="board">{Array.from({length:140},(_,i)=><div key={i} className={game.bug===i?'bug':game.body[0]===i?'head':game.body.includes(i)?'tail':''}/>)}</div>
  <p aria-live="polite">{game.over?score===137?'All clear!':'Crash! Try a fresh build.':'Catch the pink bugs. Avoid walls and your own tail.'}</p>
  <div className="spread">
   <button className="key green" onClick={()=>{
    if(game.over){setGame(initial);turn.current=1}
    run(!running)
   }}>{game.over?'Retry':running&&active?'Pause':score||game!==initial?'Resume':'Start'}</button>
   <div>{['↑','←','↓','→'].map((a,i)=><button className="key" key={a} aria-label={arrows[i]} onClick={()=>steer(moves[i])}>{a}</button>)}</div>
  </div>
 </div>
}

const palette=['#fffcef','#211936','#9171ff','#ff8bbd','#ff6552','#ffb342','#ffe667','#bef178','#50d9ac','#72d5ff']
export function Paint({unlock}:Toy){
 const [ink,setInk]=useState(2)
 const [pixels,setPixels]=useState(()=>read('art','0'.repeat(256)))
 const before=useRef(pixels)
 const last=useRef<number[]>([])
 useEffect(()=>save('art',pixels),[pixels])
 function draw(e:React.PointerEvent<HTMLDivElement>){
  const r=e.currentTarget.getBoundingClientRect()
  const x=Math.floor((e.clientX-r.left)*16/r.width), y=Math.floor((e.clientY-r.top)*16/r.height)
  if(x<0||y<0||x>=16||y>=16)return
  const [px=x,py=y]=last.current
  last.current=[x,y]
  const steps=Math.max(1,Math.abs(x-px),Math.abs(y-py))
  setPixels(old=>{
   const cells=[...old]
   for(let n=0;n<=steps;n++){
    const cx=Math.round(px+(x-px)*n/steps)
    const cy=Math.round(py+(y-py)*n/steps)
    cells[cy*16+cx]=String(ink)
   }
   return cells.join('')
  })
 }
 function download(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const ctx=canvas.getContext('2d')!
  ;[...pixels].forEach((p,i)=>{ctx.fillStyle=palette[+p];ctx.fillRect(i%16*32,Math.floor(i/16)*32,32,32)})
  const a=document.createElement('a')
  a.download='kandari-pixels.png';a.href=canvas.toDataURL();a.click()
  if(new Set(pixels.replace(/0/g,'')).size>=3)unlock(4)
 }
 return <>
  <div className="swatches">{palette.map((c,i)=><button key={c} aria-label={i?'Color '+c:'Eraser'} aria-pressed={ink===i} style={{background:c}} onClick={()=>setInk(i)}>{ink===i?'✓':''}</button>)}</div>
  <div className="pixels" onPointerDown={e=>{
   e.currentTarget.setPointerCapture(e.pointerId)
   last.current=[];before.current=pixels;draw(e)
  }} onLostPointerCapture={()=>last.current=[]} onPointerMove={e=>{if(last.current.length)draw(e)}}>
   {[...pixels].map((p,i)=><i key={i} style={{background:palette[+p]}}/>)}
  </div>
  <div className="spread">
   <button className="key" onClick={()=>{setPixels(before.current);before.current=pixels}}>Undo</button>
   <button className="key" onClick={()=>{before.current=pixels;setPixels('0'.repeat(256))}}>Clear</button>
   <button className="key green" onClick={download}>Save PNG ↓</button>
  </div>
 </>
}

const notes=[523,440,392,330,262,131]
const sample='000010000010001001000001000001001000000010101010'
export function Beats({active,unlock,sound,enable}:Toy&{enable:()=>void}){
 const [pattern,set]=useState(()=>read('tune',sample))
 const [playing,play]=useState(false)
 const [speed,bpm]=useState(110)
 const [col,setCol]=useState(-1)
 const live=playing&&active&&sound
 useEffect(()=>save('tune',pattern),[pattern])
 useEffect(()=>{
  if(!live)return
  const timer=setInterval(()=>setCol(c=>(c+1)%8),30000/speed)
  return ()=>clearInterval(timer)
 },[live,speed])
 useEffect(()=>{
  if(!live||col<0)return
  notes.forEach((freq,i)=>{if(pattern[i*8+col]==='1')tone(freq,.18)})
  if(col===7&&pattern.split('1').length>12)unlock(5)
 },[col,pattern,live,unlock])
 return <>
  <div className="spread"><b>Pocket synth</b><label>{speed} BPM <input aria-label="Tempo" type="range" min="60" max="190" value={speed} onChange={e=>bpm(+e.target.value)}/></label></div>
  <div className="pads">{[...pattern].map((v,i)=><button key={i} aria-label={'Note '+(Math.floor(i/8)+1)+', beat '+(i%8+1)} aria-pressed={v==='1'} className={live&&col===i%8?'now':''} onClick={()=>{
   if(v==='0'){enable();tone(notes[Math.floor(i/8)],.14)}
   set(pattern.slice(0,i)+(v==='0'?'1':'0')+pattern.slice(i+1))
  }}/>)}</div>
  <div className="spread">
   <button className="key green" onClick={()=>{if(!live){enable();tone(262,.05);setCol(0)}play(!live)}}>{live?'Stop':'▶ Play'}</button>
   <button className="key" onClick={()=>set(sample)}>Demo</button>
   <button className="key" onClick={()=>set('0'.repeat(48))}>Clear</button>
  </div>
 </>
}

export function Terminal({active,unlock,open,party,saver}:Toy&{open:(id:number)=>void;party:()=>void;saver:()=>void}){
 const [log,setLog]=useState(['Kandari shell 2.0 • Type help to start.'])
 const input=useRef<HTMLInputElement>(null)
 useEffect(()=>{if(active)input.current?.focus({preventScroll:true})},[active])
 useEffect(()=>{if(active)input.current?.scrollIntoView({block:'nearest'})},[log,active])
 function command(value:string){
  const cmd=value.trim().toLowerCase()
  const files=['home','projects','experience','about','contact','arcade','paint','beats','terminal','secrets']
  const id=files.indexOf(cmd.replace(/^open /,''))
  if(cmd==='clear'){setLog([]);return}
  let response='Unknown command. Try help.'
  if(cmd==='help')response='ls · open <app> · whoami · skills · date · sleep · clear\nTry asking the cat for advice. Or try sudo.'
  if(cmd==='ls')response=files.join('  ')
  if(cmd==='whoami')response='Shreshth Kandari / Senior Software Developer / Fort Worth, TX'
  if(cmd==='skills')response='React · TypeScript · Angular · Java · Node.js · PostgreSQL · Go'
  if(cmd==='sleep'){saver();response='Welcome back!'}
  if(cmd==='date')response=new Date().toLocaleString()
  if(id>=0){open(id);response='Launching '+files[id]+'…'}
  if(cmd==='cat'||cmd==='meow'){response='meow! A classic cheat starts with ↑ ↑ ↓ ↓. Try ← → ← → B A next.';unlock(1)}
  if(cmd==='sudo'||cmd==='sudo party')response='Permission granted. Type disco.'
  if(cmd==='disco'){response='Dance break!';party();unlock(2)}
  if(cmd==='hello world')response='Hello, human ♡'
  setLog(old=>[...old.slice(-48),'$ '+value,response])
 }
 return <div className="shell" onClick={()=>input.current?.focus()}>
  {log.map((s,i)=><div key={i}>{s}</div>)}
  <form onSubmit={e=>{e.preventDefault();const el=input.current!;command(el.value);el.value=''}}>
   $ <input ref={input} aria-label="Terminal command" autoComplete="off" autoCapitalize="off" spellCheck={false}/>
  </form>
 </div>
}

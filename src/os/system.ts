export const sections = ['Projects','Experience','About','Contact']
export const cheatCode = '↑↑↓↓←→←→ba'
export function nextCode(old:string,key:string){
 return (old+key).slice(-cheatCode.length)
}

// File previews and private sessions may disable storage.
export function read(key:string,fallback:string){
 try{return localStorage.getItem('kandari2.'+key)??fallback}catch{return fallback}
}
export function save(key:string,value:string){
 try{localStorage.setItem('kandari2.'+key,value)}catch{/* Keep the session playable. */}
}

let audio:AudioContext|undefined
export function tone(hz:number,duration:number){
 if(!window.AudioContext)return
 audio??=new AudioContext()
 if(audio.state==='suspended')void audio.resume()
 const oscillator=audio.createOscillator(), gain=audio.createGain()
 oscillator.type='triangle'
 oscillator.frequency.value=hz
 gain.gain.setValueAtTime(.11,audio.currentTime)
 gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+duration)
 oscillator.connect(gain).connect(audio.destination)
 oscillator.start()
 oscillator.stop(audio.currentTime+duration)
}

export type Game={body:number[];bug:number;dir:number;over:boolean}
export function step(game:Game,dir:number):Game{
 const head=game.body[0]+dir
 const eat=head===game.bug
 const body=eat?game.body:game.body.slice(0,-1)
 if(head<0||head>=140||body.includes(head)||Math.abs(head%14-game.body[0]%14)>1)
  return {...game,over:true}
 const next=[head,...body]
 const free=Array.from({length:140},(_,i)=>i).filter(i=>!next.includes(i))
 return {body:next,dir,bug:eat?free[Math.floor(Math.random()*free.length)]??-1:game.bug,over:!free.length}
}

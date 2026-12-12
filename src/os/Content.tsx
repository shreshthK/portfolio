import { projectEntries } from '../data/projects'
import { timelineEntries } from '../data/timeline'
import resume from '../assets/shreshth resume.pdf'
const email='shreshth.kandari@gmail.com'
const links=[
  ['GitHub','https://github.com/shreshthk'],
  ['LinkedIn','https://www.linkedin.com/in/shreshth-kandari-7ab84959/'],
  ['X','https://x.com/KandariShreshth']
]
export function Resume(){return <a href={resume} download="Shreshth-Kandari.pdf">Résumé ↓</a>}
export const intro='I build full-stack software at Wabtec in Fort Worth, Texas.'
export function Content({page}:{page:number}){
 if(page===0)return <div className="projects">{projectEntries.map((p,i)=>
  <a key={p.id} href={p.github||p.link} target="_blank" rel="noreferrer">
   <small>0{i+1} / {p.github?'GitHub':'Live demo'} ↗</small>
   <h3>{p.title}</h3><p>{p.description}</p><small>{p.tags.join(' · ')}</small>
  </a>)}</div>
 if(page===1)return <>{timelineEntries.map((t,i)=>
  <details key={t.id} open={i===0}>
   <summary><small>{t.period} / {t.company}</small><strong>{t.title}</strong></summary>
   <p>{t.role}</p><p>{t.description}</p><small>{t.tags.join(' · ')}</small>
  </details>)}</>
 if(page===2)return <>
  <h3>From patient care to supply chains</h3>
  <p>I started out building mobile features for patients at UPMC. At GE, I worked on Supply Chain Connect. Today I build tools for procurement teams at Wabtec, from vendor workflows to automated job scheduling.</p>
  <h3>After hours</h3>
  <p>I’ve raided with a top 30 US guild in World of Warcraft. Away from the keyboard, I like exploring new places and experimenting in the kitchen.</p><Resume/></>
 return <><h3>Get in touch</h3><a href={'mailto:'+email}>{email} ↗</a><div className="social">{links.map(([label,url])=><a key={label} href={url}>{label} ↗</a>)}</div></>
}

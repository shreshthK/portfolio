const icons = [
  <g><rect x="6" y="5" width="36" height="29" rx="4" fill="#cab4ff"/><rect x="11" y="10" width="26" height="18" rx="2" fill="#8af7cf"/><path d="M18 16v3m12-3v3m-9 3q3 3 6 0M19 34l-2 7h14l-2-7M12 41h24"/></g>,
  <g><path fill="#ffab48" d="M3 38V9h15l5 5h19v24z"/><path fill="#fff" d="M9 11h25l4 19H9z"/><path fill="#ffdc63" d="M3 39l4-21h38l-4 21z"/><path stroke="white" d="M10 23h15"/></g>,
  <g><path fill="#89daff" d="M6 5h29l7 7v31H6z"/><path fill="#fffcef" d="M12 5h20v13H12zM12 43V26h24v17z"/><path d="M26 9v5m-9 18h14m-14 5h9"/></g>,
  <g><path fill="#fffcef" d="M8 3h23l9 9v33H8z"/><path d="M31 3v10h9M15 35h18m-18 5h12"/><circle cx="23" cy="18" r="6" fill="#ffaccc"/><path d="M14 30q9-14 18 0z" fill="#ffaccc"/></g>,
  <g><path fill="#fffcef" d="M3 10h42v29H3z"/><path d="M3 39l20-18 22 18M3 10l21 17 21-17" fill="#ffb4d8"/><path fill="#ff6279" d="M24 20q-10-8-10 1 0 4 10 11 10-7 10-11 0-9-10-1z"/></g>,
  <g><path d="M23 13V8h8V3" fill="none"/><path fill="#caff82" d="M13 13h22q6 0 8 12l2 11q-1 12-13-2H16Q2 48 3 36l2-11q2-12 8-12z"/><path strokeWidth="4" d="M10 24h10m-5-5v10"/><circle fill="#f488ae" cx="31" cy="26" r="2.5"/><circle fill="#9171ff" cx="37" cy="21" r="2.5"/></g>,
  <g><path fill="#ffda89" d="M37 31C26 26 46 23 41 15 31-2 2 8 3 27s43 22 34 4Z"/><circle fill="#ff6c87" cx="12" cy="23" r="4"/><circle fill="#77d9ff" cx="20" cy="14" r="4"/><circle fill="#a9ef6f" cx="28" cy="34" r="4"/><path fill="#ad85ff" d="M14 35L42 4q5-3 3 4L18 38z"/></g>,
  <g><path fill="#ff97c8" d="M13 32V10l28-6v27a7 6 0 1 1-5-6V14l-18 4v18a7 6 0 1 1-5-4Z"/></g>,
  <g><rect x="3" y="6" width="42" height="36" rx="3" fill="#29243c"/><path d="M3 14h42" stroke="white"/><path d="M10 21l7 6-7 6m11 0h11" stroke="#afef95" fill="none"/></g>,
  <g><path fill="#ffc34f" d="M14 11H3q1 15 13 15M34 11h11q-1 15-13 15M12 6h24q0 24-10 24v7h7v6H15v-6h7v-7Q12 30 12 6Z"/><path d="M18 11v7" stroke="white"/></g>
]
export function Icon({id}:{id:number}){
 return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden>{icons[id]}</svg>
}

export function Buddy({happy}:{happy:boolean}){
 return <svg viewBox="0 0 208 214" fill="none" stroke="#211936" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
  <ellipse cx="108" cy="193" rx="78" ry="8" fill="#dcd1ef" stroke="none"/>
  <g className="bob">
   <path fill="#ffe26a" d="M28 21q0 16 14 17-14 3-14 18-2-15-15-18 14-2 15-17ZM180 94q2 13 12 14-10 2-12 15-2-13-12-15 11-1 12-14Z"/>
   <path d="M90 34 78 14m32 18 15-16"/><circle cx="78" cy="13" r="6" fill="#ff91ba"/><circle cx="125" cy="14" r="6" fill="#ff91ba"/>
   <rect x="44" y="33" width="120" height="119" rx="14" fill="#9276ed"/>
   <rect x="34" y="33" width="116" height="119" rx="14" fill="#c4aaff"/>
   <path d="M45 63V49q0-6 7-6h16" stroke="white"/>
   <rect x="49" y="49" width="86" height="70" rx="16" fill="#292242"/>
   <path d="M59 69q0-10 9-10h9" stroke="#564974"/>
   <g stroke="#a7ffd6" strokeWidth="7" className="eyes">
    <path d={happy?'M65 83l8-8 8 8m20 0 8-8 8 8':'M74 75v9m35-9v9'}/>
   </g>
   <path d="M84 94q8 11 16 0" stroke="#a7ffd6" strokeWidth="4"/>
   <path d="M63 93h7m43 0h7" stroke="#ff98cb" strokeWidth="5"/>
   <circle cx="56" cy="135" r="5" fill="#bcff78"/><path d="M94 135h38" strokeWidth="6"/>
   <path d="M165 78q17 2 16-24M34 90Q10 97 20 128" strokeWidth="7"/>
   <circle cx="20" cy="131" r="10" fill="#fff"/>
   <g fill="#fff" className="wave"><path d="M172 60q-15-13-10-20 4-5 10 3l-3-18q0-8 7-5l5 18 6-17q6-6 9 2l-6 21q9 3 1 15Z"/><path d="M190 43q-13-5-11 3l6 4"/></g>
  </g>
  <path strokeWidth="8" d="M74 153v24m49-24v24"/>
  <path fill="#ff93bf" d="M80 190H40q-1-15 20-15h20zm36 0h40q1-15-20-15h-20z"/>
 </svg>
}

export function Cat(){
 return <svg viewBox="0 0 38 25" shapeRendering="crispEdges" aria-hidden>
  <path fill="#211936" d="M2 6h3v3h2v4h4v-2h9V3h3v2h3v2h5V5h3V3h2v16h-4v5h-6v-3H16v3h-6v-5H6v-3H3v-5H1V6Z"/>
  <path fill="#ffac55" d="M3 8h1v3h1v4h7v-2h10V7l4 3h6l2-3v10h-4v5h-2v-3H14v3h-2v-5H7v-1H4v-4H3Z"/>
  <path fill="#211936" d="M24 12h2v3h-2zm7 0h2v3h-2zm-4 4h3v1h-3zM15 13h2v3h-2z"/>
 </svg>
}

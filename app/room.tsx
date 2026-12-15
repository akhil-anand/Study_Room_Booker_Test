const palettes = [
  ["#dae9dc","#afcebb","#306c60","#f5cf91"],
  ["#f6dfbf","#e9b690","#a75336","#f5c15e"],
  ["#dcdff6","#a7b5db","#535782","#ffa787"],
  ["#f2d7cd","#daa89d","#914f54","#ffbf69"],
  ["#d4e8f1","#91bdcf","#345b72","#f9c681"],
  ["#eee4bb","#cbc58d","#656332","#eca15d"]
];

export function Room({ id }: { id: number }) {
  const [wall, shade, dark, accent] = palettes[id];
  const flip = id % 2;
  return <svg aria-hidden viewBox="0 0 400 198" className="w-full">
    <rect width="400" height="198" fill={wall}/>
    <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
      <path fill={shade} d="M0 0h48v164L0 184zm400 0h-37v164l37 20z"/>
      <path fill="#fff9ea" d="M0 184l48-20h315l37 20v14H0z"/>
      <rect x="73" y="-5" width="149" height="125" fill="#fffdf3"/>
      <circle cx={id%3===0?170:114} cy="43" r="21" fill={accent}/>
      <path d="M78 90Q95 35 145 77T217 53V113H78" fill={wall}/>
      <path d="M78 71Q119 112 156 82T217 76V114H78" fill={shade}/>
      <path d="M123 0v116m48 0V0M76 28h144" stroke="#fffdf3" strokeWidth="5"/>
      <path d="M67 121h162" stroke={dark} strokeWidth="5"/>
      {id%3===1 ? <g><rect x="248" y="53" width="93" height="55" rx="3" fill={dark}/><rect x="252" y="57" width="85" height="47" fill="#fdf6e7"/></g> :
        <g><rect x="266" y="47" width="58" height="69" fill="#fff9eb"/><circle cx="294" cy="71" r="14" fill={accent}/><path d="M271 111V83q21 20 48-7v35" fill={dark}/></g>}
      <g stroke={dark} strokeWidth="2"><path d="M230 0v31M243 0v17"/></g>
      <path fill={dark} d="M210 48q20-40 40 0zm21-21q12-24 24 0z"/>
      <ellipse cx="230" cy="48" rx="18" ry="3" fill="#fff3c3"/>
      <g transform="translate(57 151)">
        {[-55,-27,0,32,57].map(a=><g key={a} transform={`rotate(${a})`}><path d="M0 0v-41" stroke={dark} strokeWidth="2"/><ellipse cy="-40" rx="8" ry="24" fill={a%2?dark:"#679777"}/></g>)}
        <path fill="#bc714e" d="M-19-6h38L14 29h-28z"/>
      </g>
      <ellipse cx="213" cy="184" rx="118" ry="11" fill={shade} opacity=".6"/>
      <path d="M121 148l-7 40m178-40 7 40" stroke="#734e3c" strokeWidth="7"/>
      <rect x="96" y="139" width="223" height="11" rx="4" fill="#b87749"/>
      <path fill="#efbc82" d="M96 141l18-11h186l19 11z"/>
      <path fill="#36414b" d="M182 111h48l5 26h-48z"/><circle cx="209" cy="124" r="3" fill={wall}/>
      <path stroke={dark} strokeWidth="5" d="M252 134h32"/><path stroke={accent} strokeWidth="6" d="M256 129h30"/>
      {(id===3?[202]:[149,267]).map(x=><g key={x} transform={`translate(${x} 0)`}>
        <path d="M-17 160l-5 38m39-38 5 38" stroke="#35413e" strokeWidth="4"/>
        <rect x="-28" y="130" width="56" height="40" rx="13" fill={dark}/>
        <rect x="-24" y="166" width="48" height="6" rx="3" fill={dark}/>
      </g>)}
    </g>
  </svg>
}

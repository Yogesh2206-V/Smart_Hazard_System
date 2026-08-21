import {CheckCircle2,RotateCcw} from 'lucide-react';

export default function GoBagChecklist({items,checked,toggle,reset}){return <><div className="toolkit-progress-copy"><span>{checked.length} of {items.length} packed</span><button type="button" onClick={reset} disabled={!checked.length}><RotateCcw/>Reset</button></div><div className="go-bag-list">{items.map(item=><button type="button" className={checked.includes(item)?'checked':''} onClick={()=>toggle(item)} key={item}><CheckCircle2/><span>{item}</span></button>)}</div></>}

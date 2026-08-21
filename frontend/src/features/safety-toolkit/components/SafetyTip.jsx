import {Lightbulb} from 'lucide-react';

export default function SafetyTip({tip}){return <aside className="safety-tip"><Lightbulb/><div><small>SAFETY TIP</small><p>{tip}</p></div></aside>}

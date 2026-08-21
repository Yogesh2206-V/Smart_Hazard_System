import {Phone} from 'lucide-react';
import {phoneHref} from '../utils/formatPhone';

export default function ContactCard({contact}){return <article className="contact-card"><div><h3>{contact.name}</h3><p>{contact.note}</p></div><a href={phoneHref(contact.number)} aria-label={`Call ${contact.name}`}><Phone/><span>{contact.number}</span></a></article>}

import ContactCard from './ContactCard';

export default function ContactList({contacts}){return <div className="contact-list">{contacts.map(contact=><ContactCard key={contact.number} contact={contact}/>)}</div>}

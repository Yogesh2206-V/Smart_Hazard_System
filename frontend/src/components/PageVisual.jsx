const pagePhotos={
  alerts:{src:'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=80',alt:'Storm clouds gathering above a road'},
  weather:{src:'https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=1400&q=80',alt:'Rain falling during a storm'},
  'go-bag':{src:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1400&q=80',alt:'A travel bag ready to be packed'},
  'family-plan':{src:'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=80',alt:'A family spending time together at home'},
  evacuation:{src:'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80',alt:'A safe home in a neighbourhood'},
  'first-aid':{src:'https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&w=1400&q=80',alt:'First-aid supplies in a medical kit'},
  radio:{src:'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1400&q=80',alt:'A portable radio ready for use'},
  routes:{src:'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80',alt:'A clear road through a landscape'},
  volunteers:{src:'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=80',alt:'Volunteers working together as a team'},
  shelters:{src:'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=80',alt:'A calm, welcoming temporary shelter space'},
};
export default function PageVisual({page,label}){const photo=pagePhotos[page];if(!photo)return null;return <figure className="page-visual"><img src={photo.src} alt={photo.alt}/><figcaption>{label}</figcaption></figure>}

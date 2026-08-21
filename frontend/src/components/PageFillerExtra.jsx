import { useState } from 'react';
import { Bookmark, CheckCircle, Download, ExternalLink, HelpCircle, Layers, Radio, Shield, Sparkles, Star } from 'lucide-react';

const fillerPresets = {
  alerts: {
    title: 'Interactive Alert Dashboard & Notification Hub',
    subtitle: 'Customize alert view modes, monitor regional feeds, and test notification channels',
    radios: [
      { id: 'all', label: 'All Severity Levels' },
      { id: 'critical', label: 'Critical Only' },
      { id: 'warnings', label: 'Warnings & Advisories' }
    ],
    cards: [
      {
        id: 1,
        title: 'Coastal Storm Preparedness',
        badge: 'Free Safety Guide',
        image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80',
        desc: 'Real-time monitoring advice for coastal storm surges, wind speeds, and emergency radio frequencies.',
        action: 'View Checklist'
      },
      {
        id: 2,
        title: 'Flood Defense & Evacuation Zones',
        badge: 'Live Map Data',
        image: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=800&q=80',
        desc: 'Interactive guidance on identifying high-elevation safe zones during severe urban rainfall.',
        action: 'Inspect Zones'
      },
      {
        id: 3,
        title: 'Emergency SMS & Push Test',
        badge: 'Channel Status',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
        desc: 'Test your broadcast notification readiness and ensure local authority numbers are unblocked.',
        action: 'Test Channel'
      }
    ]
  },
  weather: {
    title: 'Radar Insights & Weather Safety Gallery',
    subtitle: 'Explore radar layers, micro-climate forecasts, and seasonal hazard precautions',
    radios: [
      { id: 'standard', label: 'Standard Forecast' },
      { id: 'radar', label: 'Radar Overlay' },
      { id: 'wind', label: 'Wind Vector View' }
    ],
    cards: [
      {
        id: 1,
        title: 'Atmospheric Radar Tracking',
        badge: 'Live Sensor Feed',
        image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=800&q=80',
        desc: 'Monitors precipitation density, storm trajectory, and cloud top heights in real time.',
        action: 'Explore Layers'
      },
      {
        id: 2,
        title: 'Urban Heat Island Management',
        badge: 'Thermal Index',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        desc: 'Hydration and shade directives during extreme high-temperature advisory periods.',
        action: 'View Directives'
      },
      {
        id: 3,
        title: 'Monsoon Preparedness Protocol',
        badge: 'Seasonal Advisory',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        desc: 'Pre-monsoon drainage checks, roof inspections, and emergency power backup recommendations.',
        action: 'Download Protocol'
      }
    ]
  },
  preparedness: {
    title: 'Readiness Benchmark & Household Safety Toolkit',
    subtitle: 'Select household size, complete checklist milestones, and access resource guides',
    radios: [
      { id: 'single', label: 'Individual Plan' },
      { id: 'family', label: 'Family Household' },
      { id: 'elderly', label: 'Special Care Plan' }
    ],
    cards: [
      {
        id: 1,
        title: '72-Hour Survival Kit Manual',
        badge: 'Essential Guide',
        image: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=800&q=80',
        desc: 'Comprehensive inventory list for food, clean water, first aid items, and multi-tool equipment.',
        action: 'Download PDF'
      },
      {
        id: 2,
        title: 'Home Power Backup & Off-Grid Energy',
        badge: 'Tech & Safety',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
        desc: 'Instructions on battery generators, solar power banks, and hand-crank radios during blackouts.',
        action: 'View Power Guide'
      },
      {
        id: 3,
        title: 'Community Muster Point Verification',
        badge: 'Location Map',
        image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
        desc: 'Identify pre-arranged neighborhood gathering areas and designated safe rally locations.',
        action: 'Locate Points'
      }
    ]
  },
  map: {
    title: 'GIS Map Controls & Spatial Hazard Layers',
    subtitle: 'Filter map density, toggle disaster zones, and inspect live field camera points',
    radios: [
      { id: 'all', label: 'All Hazards' },
      { id: 'shelters', label: 'Shelters & Relief' },
      { id: 'teams', label: 'Response Teams' }
    ],
    cards: [
      {
        id: 1,
        title: 'High-Resolution Satellite Imagery',
        badge: 'Spatial Layer',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
        desc: 'Overlay top-down satellite elevation maps with live GIS flood modeling data.',
        action: 'Toggle Layer'
      },
      {
        id: 2,
        title: 'Field Team GPS Telemetry',
        badge: 'Live Dispatch',
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
        desc: 'Real-time coordinates of active search & rescue vehicles and mobile medical command posts.',
        action: 'Track Units'
      },
      {
        id: 3,
        title: 'Terrain & Altitude Profiling',
        badge: 'Elevation Model',
        image: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=800&q=80',
        desc: 'Identify low-risk ridge routes and avoid flood-prone basin areas during travel.',
        action: 'View Topography'
      }
    ]
  },
  shelters: {
    title: 'Shelter Network Operations & Capacity Tracking',
    subtitle: 'Filter by shelter accessibility, live occupancy status, and amenity support',
    radios: [
      { id: 'open', label: 'Open & Accepting' },
      { id: 'medical', label: 'Medical Facilities' },
      { id: 'all', label: 'All Facilities' }
    ],
    cards: [
      {
        id: 1,
        title: 'Community Relief Center Logistics',
        badge: 'High Capacity',
        image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80',
        desc: 'Equipped with emergency cots, clean sanitation facilities, hot meals, and power stations.',
        action: 'Directions'
      },
      {
        id: 2,
        title: 'Mobile Emergency Medical Tent',
        badge: 'Urgent Care',
        image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=800&q=80',
        desc: 'On-site paramedics, triage units, essential pharmaceuticals, and ambulance dispatch.',
        action: 'View Medical'
      },
      {
        id: 3,
        title: 'Supply Drop-Off & Donation Hub',
        badge: 'Relief Depot',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
        desc: 'Central receiving station for blankets, bottled water, canned goods, and baby supplies.',
        action: 'Hub Info'
      }
    ]
  },
  responders: {
    title: 'Emergency Responder Coordination & Fleet Status',
    subtitle: 'Filter response teams by specialization, active deployment, or standby readiness',
    radios: [
      { id: 'all', label: 'All Teams' },
      { id: 'rescue', label: 'Search & Rescue' },
      { id: 'medical', label: 'Medical Units' }
    ],
    cards: [
      {
        id: 1,
        title: 'Rapid Water Rescue Taskforce',
        badge: 'Tier 1 Responder',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
        desc: 'Equipped with inflatable boats, life jackets, sonar tools, and specialized water rescue divers.',
        action: 'Unit Roster'
      },
      {
        id: 2,
        title: 'Urban Search & Extraction Team',
        badge: 'Heavy Equipment',
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
        desc: 'Specialized structural collapse recovery, thermal imaging cameras, and heavy lifting gear.',
        action: 'Equipment List'
      },
      {
        id: 3,
        title: 'Mobile Communications Command Bus',
        badge: 'Comms Relay',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
        desc: 'Satellite uplink, VHF radio broadcast relay, and multi-agency tactical radio bridge.',
        action: 'Signal Status'
      }
    ]
  },
  default: {
    title: 'Resource Directory & Interactive Operations Hub',
    subtitle: 'Explore active safety tools, toggle display options, and review emergency imagery',
    radios: [
      { id: 'grid', label: 'Grid View' },
      { id: 'list', label: 'Compact List' },
      { id: 'highlight', label: 'High Priority' }
    ],
    cards: [
      {
        id: 1,
        title: 'Emergency Logistics & Distribution',
        badge: 'Operations',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
        desc: 'Coordinate local food drives, clean water supply trucks, and essential medicine stocks.',
        action: 'Explore Details'
      },
      {
        id: 2,
        title: 'Medical Triage & Field Care',
        badge: 'Healthcare',
        image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&w=800&q=80',
        desc: 'Quick reference instructions for wound care, burn treatment, and emergency stabilization.',
        action: 'Medical Guide'
      },
      {
        id: 3,
        title: 'Community Radio & Broadcast Link',
        badge: 'Telecom',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
        desc: 'Tune into official disaster management frequencies for un-interrupted emergency bulletins.',
        action: 'Radio Tuning'
      }
    ]
  }
};

export default function PageFillerExtra({ type = 'default' }) {
  const data = fillerPresets[type] || fillerPresets.default;
  const [selectedRadio, setSelectedRadio] = useState(data.radios[0].id);
  const [savedCards, setSavedCards] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  const toggleSaveCard = (cardId, cardTitle) => {
    if (savedCards.includes(cardId)) {
      setSavedCards(items => items.filter(id => id !== cardId));
      showToast(`Removed "${cardTitle}" from bookmarks.`);
    } else {
      setSavedCards(items => [...items, cardId]);
      showToast(`Bookmarked "${cardTitle}".`);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <section className="page-filler-container">
      <div className="page-filler-header">
        <div className="page-filler-title-box">
          <h3>
            <Sparkles className="icon" size={20} color="#176151" />
            {data.title}
          </h3>
          <p>{data.subtitle}</p>
        </div>

        {/* Radio Button Options */}
        <div className="filler-radio-group" role="radiogroup" aria-label="View Mode Filter">
          {data.radios.map(radio => (
            <label
              key={radio.id}
              className={`filler-radio-label ${selectedRadio === radio.id ? 'active' : ''}`}
            >
              <input
                type="radio"
                name={`filler-radio-${type}`}
                value={radio.id}
                checked={selectedRadio === radio.id}
                onChange={() => setSelectedRadio(radio.id)}
              />
              {radio.label}
            </label>
          ))}
        </div>
      </div>

      {/* Free Images & Hover Cards Grid */}
      <div className="filler-content-grid">
        {data.cards.map(card => {
          const isSaved = savedCards.includes(card.id);
          return (
            <article key={card.id} className="filler-card">
              <div className="filler-card-image-wrap">
                <img src={card.image} alt={card.title} loading="lazy" />
                <span className="filler-card-badge">{card.badge}</span>
              </div>
              <div className="filler-card-body">
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
                <div className="filler-card-actions">
                  <button
                    type="button"
                    className="filler-btn filler-btn-primary"
                    onClick={() => showToast(`Action triggered for ${card.title}`)}
                  >
                    <ExternalLink size={14} />
                    {card.action}
                  </button>
                  <button
                    type="button"
                    className={`filler-btn filler-btn-secondary ${isSaved ? 'clicked' : ''}`}
                    onClick={() => toggleSaveCard(card.id, card.title)}
                  >
                    {isSaved ? <CheckCircle size={14} /> : <Bookmark size={14} />}
                    {isSaved ? 'Saved' : 'Bookmark'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {toastMessage && (
        <div className="filler-feedback-toast">
          <CheckCircle size={16} color="#176151" />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
}

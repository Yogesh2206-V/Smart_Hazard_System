import {CircleMarker,MapContainer,Popup,TileLayer} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const colors={CRITICAL:'#ef4444',HIGH:'#f97316',ELEVATED:'#fbbf24',MODERATE:'#38bdf8',LOW:'#22c55e',NORMAL:'#38bdf8'};
const indiaBounds=[[6.5,68],[37.5,97.5]];
export default function RiskMap({zones,onZoneSelect,selectedZoneId}){return <MapContainer bounds={indiaBounds} maxBounds={[[5,66],[39,99]]} minZoom={4} className="map"><TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>{zones.map((zone)=>{const selected=zone.id===selectedZoneId;const color=colors[zone.level]||'#176151';return <CircleMarker key={zone.id} center={[zone.latitude,zone.longitude]} radius={selected?17:13} pathOptions={{color,fillColor:color,fillOpacity:selected?.95:.75,weight:selected?4:2}} eventHandlers={{click:()=>onZoneSelect?.(zone)}}><Popup><b>{zone.name}</b><br/>{zone.type} hazard<br/>Risk: {zone.risk}% · {zone.level}<br/><small>Click marker to view priority details.</small></Popup></CircleMarker>})}</MapContainer>}

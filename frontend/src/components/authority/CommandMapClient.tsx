'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Link from 'next/link';
import {
  AlertTriangle,
  Shield,
  Home,
  Users,
  Eye,
  Send,
  Layers,
  Phone,
  Radio,
  Clock,
  Maximize2,
} from 'lucide-react';
import type { Incident, ResponseTeam } from '@/types/authority';
import type { Shelter, CommandMapProps } from './CommandMap';
import PulsingDot from '@/components/ui/PulsingDot';

// ─── Scope Center Coordinates ───
const SCOPE_CENTERS: Record<string, { center: [number, number]; zoom: number }> = {
  central: { center: [22.9734, 78.6569], zoom: 5 },
  maharashtra: { center: [19.7515, 75.7139], zoom: 7 },
  pune: { center: [18.5204, 73.8567], zoom: 12 },
  mumbai: { center: [19.076, 72.8777], zoom: 11 },
  delhi: { center: [28.6139, 77.209], zoom: 11 },
  karnataka: { center: [15.3173, 75.7139], zoom: 7 },
  bengaluru: { center: [12.9716, 77.5946], zoom: 12 },
};

// ─── Fallback Mock Data for Standalone Testing ───
const MOCK_INCIDENTS: Incident[] = [
  {
    _id: 'mock-inc-1',
    title: 'Severe Urban Inundation & Road Submersion',
    description: 'Flash flooding affecting Shivaji Nagar and surrounding low-lying settlements.',
    type: 'flood',
    severity: 'critical',
    status: 'assigned',
    isSOS: true,
    location: { type: 'Point', coordinates: [73.8567, 18.5314] },
    address: 'JM Road, Shivaji Nagar',
    state: 'Maharashtra',
    district: 'Pune',
    mediaUrls: [],
    reportedBy: { _id: 'u1', name: 'Citizen Amit', email: 'amit@example.com' },
    verifiedBy: { _id: 'a1', name: 'Pune Command Officer' },
    assignedTo: null,
    assignedTeam: 'mock-team-1',
    priorityScore: 48,
    createdAt: new Date(Date.now() - 35 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-inc-2',
    title: 'Commercial Complex Fire Outbreak',
    description: 'Transformer burst resulting in structural fire on 2nd floor.',
    type: 'fire',
    severity: 'high',
    status: 'in_progress',
    isSOS: false,
    location: { type: 'Point', coordinates: [73.8143, 18.5074] },
    address: 'Karve Road, Kothrud',
    state: 'Maharashtra',
    district: 'Pune',
    mediaUrls: [],
    reportedBy: { _id: 'u2', name: 'Pooja K.', email: 'pooja@example.com' },
    verifiedBy: { _id: 'a1', name: 'Pune Command Officer' },
    assignedTo: null,
    assignedTeam: 'mock-team-2',
    priorityScore: 35,
    createdAt: new Date(Date.now() - 75 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-inc-3',
    title: 'Structural Wall Collapse Risk',
    description: 'Cracks widening in old masonry structure following torrential rains.',
    type: 'landslide',
    severity: 'medium',
    status: 'verified',
    isSOS: false,
    location: { type: 'Point', coordinates: [73.8785, 18.5196] },
    address: 'Camp Area, Pune Cantonment',
    state: 'Maharashtra',
    district: 'Pune',
    mediaUrls: [],
    reportedBy: { _id: 'u3', name: 'Vikram S.', email: 'vikram@example.com' },
    verifiedBy: { _id: 'a1', name: 'Pune Command Officer' },
    assignedTo: null,
    assignedTeam: null,
    priorityScore: 24,
    createdAt: new Date(Date.now() - 120 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-inc-4',
    title: 'Cyclone Storm Water Accumulation',
    description: 'Coastal sea surge flooding promenade and low-lying residential sectors.',
    type: 'cyclone',
    severity: 'high',
    status: 'verified',
    isSOS: false,
    location: { type: 'Point', coordinates: [72.8258, 18.922] },
    address: 'Colaba Waterfront',
    state: 'Maharashtra',
    district: 'Mumbai',
    mediaUrls: [],
    reportedBy: { _id: 'u4', name: 'Rahul V.', email: 'rahul@example.com' },
    verifiedBy: { _id: 'a2', name: 'Mumbai Command Officer' },
    assignedTo: null,
    assignedTeam: null,
    priorityScore: 38,
    createdAt: new Date(Date.now() - 50 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-inc-5',
    title: 'Major Hospital Power Hazard',
    description: 'Basement transformer flooding causing short circuit risks in ICU wing.',
    type: 'other',
    severity: 'critical',
    status: 'assigned',
    isSOS: true,
    location: { type: 'Point', coordinates: [77.209, 28.6139] },
    address: 'Ring Road, New Delhi',
    state: 'Delhi',
    district: 'New Delhi',
    mediaUrls: [],
    reportedBy: { _id: 'u5', name: 'Dr. Mehra', email: 'mehra@example.com' },
    verifiedBy: { _id: 'a3', name: 'Central Authority Officer' },
    assignedTo: null,
    assignedTeam: null,
    priorityScore: 45,
    createdAt: new Date(Date.now() - 20 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const MOCK_TEAMS: ResponseTeam[] = [
  {
    _id: 'mock-team-1',
    name: 'NDRF 5th Battalion Unit Alpha',
    type: 'flood',
    state: 'Maharashtra',
    district: 'Pune',
    members: [{ _id: 'm1', name: 'Insp. Deshmukh', email: 'd@resqtech.gov.in', phone: '+91 98230 11223' }],
    leader: { _id: 'm1', name: 'Insp. Deshmukh', email: 'd@resqtech.gov.in' },
    capabilities: ['flood_rescue', 'inflatable_boats', 'diving', 'first_aid'],
    status: 'busy',
    currentLocation: { type: 'Point', coordinates: [73.854, 18.528] },
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-team-2',
    name: 'Pune Fire & Rescue Squad 03',
    type: 'fire',
    state: 'Maharashtra',
    district: 'Pune',
    members: [{ _id: 'm2', name: 'Capt. R. Pawar', email: 'pawar@resqtech.gov.in', phone: '+91 98221 44556' }],
    leader: { _id: 'm2', name: 'Capt. R. Pawar', email: 'pawar@resqtech.gov.in' },
    capabilities: ['hazmat', 'fire_suppression', 'hydraulic_cutters'],
    status: 'busy',
    currentLocation: { type: 'Point', coordinates: [73.818, 18.509] },
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-team-3',
    name: 'SDRF Quick Reaction Medical Corps',
    type: 'medical',
    state: 'Maharashtra',
    district: 'Pune',
    members: [{ _id: 'm3', name: 'Dr. S. Kulkarni', email: 'kulkarni@resqtech.gov.in', phone: '+91 94220 77889' }],
    leader: { _id: 'm3', name: 'Dr. S. Kulkarni', email: 'kulkarni@resqtech.gov.in' },
    capabilities: ['mobile_icu', 'trauma_triage', 'airlift_support'],
    status: 'available',
    currentLocation: { type: 'Point', coordinates: [73.868, 18.522] },
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-team-4',
    name: 'Mumbai Coastal Rescue Unit 01',
    type: 'rescue',
    state: 'Maharashtra',
    district: 'Mumbai',
    members: [{ _id: 'm4', name: 'Officer Sawant', email: 'sawant@resqtech.gov.in' }],
    leader: { _id: 'm4', name: 'Officer Sawant', email: 'sawant@resqtech.gov.in' },
    capabilities: ['water_rescue', 'night_search'],
    status: 'available',
    currentLocation: { type: 'Point', coordinates: [72.83, 18.93] },
    createdBy: 'admin',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const MOCK_SHELTERS: Shelter[] = [
  {
    _id: 'mock-sh-1',
    name: 'Shivaji Nagar Community Relief Centre',
    state: 'Maharashtra',
    district: 'Pune',
    address: 'Near Deccan Gymkhana Ground, Pune',
    capacity: 450,
    occupancy: 210,
    status: 'open',
    location: { type: 'Point', coordinates: [73.848, 18.52] },
    contactPhone: '+91 20 2553 4100',
  },
  {
    _id: 'mock-sh-2',
    name: 'Kothrud Municipal School Shelter',
    state: 'Maharashtra',
    district: 'Pune',
    address: 'Paud Road, Kothrud, Pune',
    capacity: 300,
    occupancy: 95,
    status: 'open',
    location: { type: 'Point', coordinates: [73.805, 18.502] },
    contactPhone: '+91 20 2544 8900',
  },
  {
    _id: 'mock-sh-3',
    name: 'Cantonment Multipurpose Hall',
    state: 'Maharashtra',
    district: 'Pune',
    address: 'East Street, Camp, Pune',
    capacity: 600,
    occupancy: 580,
    status: 'open',
    location: { type: 'Point', coordinates: [73.882, 18.515] },
    contactPhone: '+91 20 2636 1200',
  },
];

// ─── Custom DivIcons ───
const createIncidentIcon = (severity: Incident['severity'], isCritical: boolean, isSOS?: boolean) => {
  const color =
    severity === 'critical' ? '#dc2626' : severity === 'high' ? '#ea580c' : severity === 'medium' ? '#d97706' : '#2563eb';

  return L.divIcon({
    className: 'custom-incident-marker',
    html: `
      <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 28px; height: 28px;">
        ${
          isCritical || isSOS
            ? `<div style="position: absolute; inset: -4px; border-radius: 50%; background: ${color}; opacity: 0.35; animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>`
            : ''
        }
        <div style="
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: ${color};
          border: 2.5px solid white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(15, 23, 42, 0.35);
          color: white;
          font-weight: 800;
          font-size: 10px;
          font-family: monospace;
        ">
          ${isSOS ? '!' : severity.charAt(0).toUpperCase()}
        </div>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
};

const createTeamIcon = (status: ResponseTeam['status']) => {
  const color = status === 'available' ? '#059669' : status === 'busy' ? '#d97706' : '#64748b';

  return L.divIcon({
    className: 'custom-team-marker',
    html: `
      <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 26px; height: 26px;">
        ${
          status === 'available'
            ? `<div style="position: absolute; inset: -3px; border-radius: 50%; background: ${color}; opacity: 0.3; animation: ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>`
            : ''
        }
        <div style="
          width: 22px;
          height: 22px;
          border-radius: 6px;
          background: ${color};
          border: 2px solid white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 3px 8px rgba(15, 23, 42, 0.25);
          color: white;
        ">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });
};

const createShelterIcon = () => {
  return L.divIcon({
    className: 'custom-shelter-marker',
    html: `
      <div style="
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: #0284c7;
        border: 2px solid white;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 3px 8px rgba(15, 23, 42, 0.2);
        color: white;
      ">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
};

// ─── Map Pan & Zoom Controller ───
function MapViewController({
  targetCenter,
  targetZoom,
}: {
  targetCenter: [number, number];
  targetZoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(targetCenter, targetZoom, { duration: 1.2 });
  }, [map, targetCenter, targetZoom]);

  return null;
}

export default function CommandMapClient({
  scope = 'central',
  state,
  district,
  incidents: propIncidents,
  teams: propTeams,
  shelters: propShelters,
  selectedIncidentId,
  onSelectIncident,
  height = '480px',
  className = '',
}: CommandMapProps) {
  // Merge prop or mock data
  const incidents = useMemo(() => {
    const list = propIncidents && propIncidents.length > 0 ? propIncidents : MOCK_INCIDENTS;
    if (district) {
      return list.filter((i) => i.district?.toLowerCase() === district.toLowerCase());
    }
    if (state) {
      return list.filter((i) => i.state?.toLowerCase() === state.toLowerCase());
    }
    return list;
  }, [propIncidents, state, district]);

  const teams = useMemo(() => {
    const list = propTeams && propTeams.length > 0 ? propTeams : MOCK_TEAMS;
    if (district) {
      return list.filter((t) => t.district?.toLowerCase() === district.toLowerCase());
    }
    if (state) {
      return list.filter((t) => t.state?.toLowerCase() === state.toLowerCase());
    }
    return list;
  }, [propTeams, state, district]);

  const shelters = useMemo(() => {
    const list = propShelters && propShelters.length > 0 ? propShelters : MOCK_SHELTERS;
    if (district) {
      return list.filter((s) => s.district?.toLowerCase() === district.toLowerCase());
    }
    if (state) {
      return list.filter((s) => s.state?.toLowerCase() === state.toLowerCase());
    }
    return list;
  }, [propShelters, state, district]);

  // Layer Toggles
  const [showIncidents, setShowIncidents] = useState(true);
  const [showTeams, setShowTeams] = useState(true);
  const [showShelters, setShowShelters] = useState(true);
  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');

  // Compute Active View Center
  const { center, zoom } = useMemo(() => {
    if (district && SCOPE_CENTERS[district.toLowerCase()]) {
      return SCOPE_CENTERS[district.toLowerCase()];
    }
    if (state && SCOPE_CENTERS[state.toLowerCase()]) {
      return SCOPE_CENTERS[state.toLowerCase()];
    }
    if (scope && SCOPE_CENTERS[scope.toLowerCase()]) {
      return SCOPE_CENTERS[scope.toLowerCase()];
    }
    return SCOPE_CENTERS.central;
  }, [scope, state, district]);

  // Filtered Incidents
  const visibleIncidents = useMemo(() => {
    if (!showIncidents) return [];
    if (severityFilter === 'all') return incidents;
    return incidents.filter((i) => i.severity === severityFilter);
  }, [incidents, showIncidents, severityFilter]);

  const criticalCount = useMemo(() => incidents.filter((i) => i.severity === 'critical' || i.isSOS).length, [incidents]);
  const availableTeamsCount = useMemo(() => teams.filter((t) => t.status === 'available').length, [teams]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm ${className}`}
      style={{ height }}
    >
      {/* ─── Map Container ─── */}
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        />

        <MapViewController targetCenter={center} targetZoom={zoom} />

        {/* ─── Incident Markers ─── */}
        {visibleIncidents.map((incident) => {
          const coords = incident.location?.coordinates;
          if (!coords || coords.length !== 2 || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) {
            return null;
          }
          const [lng, lat] = coords;
          const isCritical = incident.severity === 'critical';
          const isSelected = selectedIncidentId === incident._id;

          return (
            <Marker
              key={`inc-${incident._id}`}
              position={[lat, lng]}
              icon={createIncidentIcon(incident.severity, isCritical, incident.isSOS)}
              eventHandlers={{
                click: () => {
                  if (onSelectIncident) onSelectIncident(incident);
                },
              }}
            >
              <Popup className="custom-resqtech-popup" closeButton={false}>
                <div className="min-w-[240px] max-w-[280px] p-3 text-slate-800 space-y-2">
                  <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                            incident.severity === 'critical'
                              ? 'bg-red-100 text-red-700'
                              : incident.severity === 'high'
                              ? 'bg-orange-100 text-orange-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {incident.severity}
                        </span>
                        {incident.isSOS && (
                          <span className="bg-red-600 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded animate-pulse">
                            SOS
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400 font-mono">P{incident.priorityScore >= 40 ? '0' : incident.priorityScore >= 30 ? '1' : '2'}</span>
                      </div>
                      <h4 className="font-bold text-xs text-slate-900 mt-1 leading-snug line-clamp-2">
                        {incident.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                    {incident.description}
                  </p>

                  <div className="text-[10px] text-slate-500 space-y-0.5 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <p className="font-medium text-slate-700">
                      📍 {incident.district}, {incident.state} {incident.address ? `(${incident.address})` : ''}
                    </p>
                    <p className="flex items-center justify-between">
                      <span>Status: <b className="capitalize text-slate-800">{incident.status.replace('_', ' ')}</b></span>
                      <span className="text-slate-400 font-mono">Score: {incident.priorityScore}</span>
                    </p>
                  </div>

                  <div className="pt-1 flex items-center gap-2">
                    <Link
                      href={`/authority/incidents/${incident._id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 bg-blue-600 text-white rounded-lg text-[11px] font-semibold hover:bg-blue-700 transition-colors shadow-2xs"
                    >
                      <Eye className="w-3 h-3" />
                      View Incident
                    </Link>
                    <Link
                      href={`/authority/dispatches?incident=${incident._id}`}
                      className="inline-flex items-center justify-center p-1.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                      title="Dispatch Response Unit"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* ─── Response Team Markers ─── */}
        {showTeams &&
          teams.map((team) => {
            const coords = team.currentLocation?.coordinates;
            if (!coords || coords.length !== 2 || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) {
              return null;
            }
            const [lng, lat] = coords;

            return (
              <Marker
                key={`team-${team._id}`}
                position={[lat, lng]}
                icon={createTeamIcon(team.status)}
              >
                <Popup className="custom-resqtech-popup" closeButton={false}>
                  <div className="min-w-[220px] p-3 text-slate-800 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span
                        className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          team.status === 'available'
                            ? 'bg-emerald-100 text-emerald-700'
                            : team.status === 'busy'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {team.status}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium capitalize">{team.type} Squad</span>
                    </div>

                    <h4 className="font-bold text-xs text-slate-900 leading-snug">{team.name}</h4>

                    <div className="text-[10px] text-slate-500 space-y-1 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <p>📍 Sector: <b>{team.district}, {team.state}</b></p>
                      {team.leader && <p>👤 Leader: <b>{team.leader.name}</b></p>}
                      <p>👥 Squad Size: <b>{team.members?.length || 1} responders</b></p>
                    </div>

                    {team.capabilities && team.capabilities.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {team.capabilities.slice(0, 3).map((cap, i) => (
                          <span key={i} className="text-[9px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                            {cap.replace(/_/g, ' ')}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}

        {/* ─── Relief Camp / Shelter Markers ─── */}
        {showShelters &&
          shelters.map((shelter) => {
            const coords = shelter.location?.coordinates;
            if (!coords || coords.length !== 2 || !Number.isFinite(coords[0]) || !Number.isFinite(coords[1])) {
              return null;
            }
            const [lng, lat] = coords;
            const occPct = Math.round((shelter.occupancy / shelter.capacity) * 100);

            return (
              <Marker
                key={`sh-${shelter._id}`}
                position={[lat, lng]}
                icon={createShelterIcon()}
              >
                <Popup className="custom-resqtech-popup" closeButton={false}>
                  <div className="min-w-[220px] p-3 text-slate-800 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
                        Relief Shelter
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold">{occPct}% Full</span>
                    </div>

                    <h4 className="font-bold text-xs text-slate-900 leading-snug">{shelter.name}</h4>
                    <p className="text-[10px] text-slate-500">📍 {shelter.address || `${shelter.district}, ${shelter.state}`}</p>

                    {/* Progress */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-600">
                        <span>Occupancy</span>
                        <b>{shelter.occupancy} / {shelter.capacity}</b>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${occPct > 85 ? 'bg-red-500' : 'bg-sky-500'}`}
                          style={{ width: `${Math.min(occPct, 100)}%` }}
                        />
                      </div>
                    </div>

                    {shelter.contactPhone && (
                      <p className="text-[10px] text-slate-500 flex items-center gap-1 pt-1">
                        <Phone className="w-3 h-3 text-slate-400" /> {shelter.contactPhone}
                      </p>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
      </MapContainer>

      {/* ─── Top-Right Operational Telemetry HUD ─── */}
      <div className="absolute right-3 top-3 z-[1000] flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-2 rounded-xl border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-md backdrop-blur-md">
          <PulsingDot variant="live" size="sm" />
          <span>Telecommand Active</span>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-white/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-md backdrop-blur-md">
          <span className="flex items-center gap-1.5 text-red-600 font-bold">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            {criticalCount} Critical
          </span>
          <span className="text-slate-300">|</span>
          <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
            <Shield className="w-3.5 h-3.5" />
            {availableTeamsCount} Ready
          </span>
        </div>
      </div>

      {/* ─── Top-Left Layer Controls ─── */}
      <div className="absolute left-3 top-3 z-[1000] rounded-xl border border-white/80 bg-white/95 p-2 shadow-md backdrop-blur-md text-xs">
        <div className="flex items-center gap-1.5 font-bold text-slate-800 mb-1.5 pb-1 border-b border-slate-100 px-1">
          <Layers className="w-3.5 h-3.5 text-blue-600" />
          <span>Operational Layers</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowIncidents(!showIncidents)}
            className={`px-2 py-1 rounded-lg font-semibold transition-all ${
              showIncidents ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-slate-100 text-slate-400'
            }`}
          >
            Incidents ({incidents.length})
          </button>

          <button
            type="button"
            onClick={() => setShowTeams(!showTeams)}
            className={`px-2 py-1 rounded-lg font-semibold transition-all ${
              showTeams ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-400'
            }`}
          >
            Squads ({teams.length})
          </button>

          <button
            type="button"
            onClick={() => setShowShelters(!showShelters)}
            className={`px-2 py-1 rounded-lg font-semibold transition-all ${
              showShelters ? 'bg-sky-50 text-sky-700 border border-sky-200' : 'bg-slate-100 text-slate-400'
            }`}
          >
            Shelters ({shelters.length})
          </button>
        </div>
      </div>

      {/* ─── Bottom-Left Legend ─── */}
      <div className="absolute bottom-3 left-3 z-[1000] rounded-xl border border-white/80 bg-white/90 px-3 py-2 shadow-md backdrop-blur-md">
        <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-600">
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-red-600 animate-pulse" />
            <span>P0 / Critical</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
            <span>High</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span>Medium</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-600" />
            <span>Active Squad</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-600" />
            <span>Shelter</span>
          </div>
        </div>
      </div>
    </div>
  );
}

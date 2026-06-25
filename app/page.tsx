'use client';

import { useMemo, useState } from 'react';
import { Check, Plus, Sparkles, ShoppingBag, Megaphone, UserRound } from 'lucide-react';
import { defaultTrips, roadmap, TripType } from './lib/data';

type Item = { label: string; checked: boolean; source: 'default' | 'custom' | 'ai' };

const brainstormIcon = (word: string) => {
  const w = word.toLowerCase();
  if (w.includes('ski') || w.includes('snow')) return '⛷️';
  if (w.includes('resort') || w.includes('luxury')) return '🍹';
  if (w.includes('cruise')) return '🚢';
  if (w.includes('road')) return '🚗';
  if (w.includes('hike')) return '🥾';
  return '✨';
};

const brainstormList = (word: string) => [
  `${word} outfit`,
  `${word} shoes`,
  `${word} day bag`,
  `${word} backup layer`,
  `${word} small essential`,
  'Phone charger',
];

export default function Home() {
  const [trips, setTrips] = useState<TripType[]>(defaultTrips);
  const [activeId, setActiveId] = useState('beach');
  const [customWord, setCustomWord] = useState('');
  const [tab, setTab] = useState<'pack' | 'shop' | 'ads' | 'future'>('pack');

  const activeTrip = trips.find(t => t.id === activeId) ?? trips[0];
  const [itemsByTrip, setItemsByTrip] = useState<Record<string, Item[]>>(() =>
    Object.fromEntries(defaultTrips.map(t => [t.id, t.list.map(label => ({ label, checked: false, source: 'default' as const }))]))
  );
  const items = itemsByTrip[activeTrip.id] ?? activeTrip.list.map(label => ({ label, checked: false, source: 'default' as const }));
  const packed = useMemo(() => items.filter(i => i.checked).length, [items]);

  function addTrip() {
    const clean = customWord.trim();
    if (!clean) return;
    const id = clean.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newTrip: TripType = {
      id,
      name: clean[0].toUpperCase() + clean.slice(1),
      icon: brainstormIcon(clean),
      remark: 'AI-ready custom list',
      list: brainstormList(clean),
    };
    setTrips(prev => prev.some(t => t.id === id) ? prev : [...prev, newTrip]);
    setItemsByTrip(prev => ({ ...prev, [id]: newTrip.list.map(label => ({ label, checked: false, source: 'ai' })) }));
    setActiveId(id);
    setCustomWord('');
  }

  function toggle(label: string) {
    setItemsByTrip(prev => ({
      ...prev,
      [activeTrip.id]: items.map(i => i.label === label ? { ...i, checked: !i.checked } : i),
    }));
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <div className="logo">S</div>
          <h1>Stowe</h1>
          <p className="subtitle">A calmer way to pack: choose a trip, tune the list, and keep future monetization ready.</p>
        </div>
        <span className="pill"><Sparkles size={14}/> AI-ready</span>
      </section>

      <section className="card">
        <div className="section-title"><h2>Trip type</h2><span className="tiny">{trips.length} templates</span></div>
        <div className="trip-grid">
          {trips.map(trip => (
            <button key={trip.id} className={`trip-tile ${trip.id === activeId ? 'active' : ''}`} onClick={() => setActiveId(trip.id)}>
              <span className="trip-icon">{trip.icon}</span>
              <span className="trip-name">{trip.name}</span><br />
              <span className="tiny">{trip.remark}</span>
            </button>
          ))}
        </div>
        <div className="row" style={{marginTop: 12}}>
          <input className="input" value={customWord} onChange={e => setCustomWord(e.target.value)} placeholder="Add one word, e.g. ski, cruise" />
          <button className="primary" onClick={addTrip}><Plus size={18}/></button>
        </div>
      </section>

      {tab === 'pack' && <section className="card">
        <div className="section-title"><h2>{activeTrip.icon} {activeTrip.name} list</h2><span className="pill">{packed}/{items.length} packed</span></div>
        {items.map(item => (
          <button key={item.label} className={`check-row ${item.checked ? 'checked' : ''}`} onClick={() => toggle(item.label)} style={{width:'100%', background:'transparent', borderLeft:0, borderRight:0, borderBottom:0, textAlign:'left'}}>
            <span className="check">{item.checked ? <Check size={15}/> : ''}</span>
            <span><span className="item-label">{item.label}</span><br/><span className="item-meta">{item.source === 'ai' ? 'AI placeholder suggestion' : 'template item'}</span></span>
          </button>
        ))}
      </section>}

      {tab === 'shop' && <section className="card">
        <div className="section-title"><h2><ShoppingBag size={18}/> Shop-ready layer</h2></div>
        <p className="subtitle">Later this can connect to Amazon, Target, Walmart, or travel-specific affiliate links. For now it shows where recommendations will live.</p>
        {['Travel sunscreen refill', 'Packing cubes', 'Mini medicine pouch'].map(x => <div className="affiliate" key={x}><b>{x}</b><button className="secondary">Add link later</button></div>)}
      </section>}

      {tab === 'ads' && <section className="card">
        <div className="section-title"><h2><Megaphone size={18}/> Ads-ready</h2></div>
        <div className="ad-slot">Reserved ad slot. Leave hidden at launch; enable later with Google AdMob, AdSense for web, or a sponsored travel-card placement.</div>
        <p className="tiny" style={{marginTop:10}}>The layout already has a safe place for ads so monetization can be added without rebuilding the whole app.</p>
      </section>}

      {tab === 'future' && <section className="card">
        <div className="section-title"><h2><UserRound size={18}/> Future features</h2></div>
        {roadmap.map(r => <div className="check-row" key={r}><span className="check"><Check size={14}/></span><span>{r}</span></div>)}
      </section>}

      <nav className="tabs">
        <button className={`tab ${tab === 'pack' ? 'active' : ''}`} onClick={() => setTab('pack')}>Pack</button>
        <button className={`tab ${tab === 'shop' ? 'active' : ''}`} onClick={() => setTab('shop')}>Shop</button>
        <button className={`tab ${tab === 'ads' ? 'active' : ''}`} onClick={() => setTab('ads')}>Ads</button>
        <button className={`tab ${tab === 'future' ? 'active' : ''}`} onClick={() => setTab('future')}>Future</button>
      </nav>
    </main>
  );
}

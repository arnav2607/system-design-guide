import { useMemo, useState, type CSSProperties } from 'react';

const tabs = ['Load balancing', 'Caching', 'Consistent hashing'] as const;
type Tab = typeof tabs[number];
const serverColors = ['#7387e8', '#f0a86b', '#56aa92', '#c17ac1', '#e27676'];

function LoadBalancer() {
  const [algorithm, setAlgorithm] = useState<'Round robin' | 'Least connections'>('Round robin');
  const [count, setCount] = useState(9);
  const loads = useMemo(() => {
    if (algorithm === 'Round robin') return [2, 0, 1].map((existing, i) => existing + Math.floor(count / 3) + (i < count % 3 ? 1 : 0));
    const active = [2, 0, 1];
    for (let i = 0; i < count; i++) { const leastBusy = active.indexOf(Math.min(...active)); active[leastBusy] += 1; }
    return active;
  }, [algorithm, count]);
  return <div className="sim-panel"><div className="sim-controls"><label>Routing algorithm<select value={algorithm} onChange={e => setAlgorithm(e.target.value as typeof algorithm)}><option>Round robin</option><option>Least connections</option></select></label><label>Requests <strong>{count}</strong><input type="range" min="3" max="18" value={count} onChange={e => setCount(+e.target.value)} /></label><button className="secondary-button" onClick={() => setCount(value => value >= 18 ? 3 : Math.min(18, value + 3))}>Send requests ↗</button></div>
    <div className="flow-stage"><div className="client-node"><span>▣</span><b>Clients</b><small>{count} new requests</small></div><div className="flow-line" /><div className="lb-node"><span>⇄</span><b>Load balancer</b><small>{algorithm}</small></div><div className="server-stack">{loads.map((load, i) => <div className="server-node" key={i}><span className="server-icon" style={{ background: serverColors[i] }}>▤</span><div><b>Server {i + 1}</b><small>{load} active {load === 1 ? 'request' : 'requests'}</small></div><div className="load-meter"><span style={{ width: `${Math.min(100, load / 7 * 100)}%`, background: serverColors[i] }} /></div></div>)}</div></div>
    <p className="sim-insight"><b>What to notice</b> {algorithm === 'Round robin' ? 'Requests take turns across servers, which works well when they can handle similar amounts of work.' : 'The balancer steers work toward less-busy servers, which can help when requests take different amounts of time.'}</p>
  </div>;
}

function CacheLab() {
  const [cache, setCache] = useState<string[]>([]);
  const [capacity, setCapacity] = useState(3);
  const [last, setLast] = useState<{ key: string; hit: boolean } | null>(null);
  const [requests, setRequests] = useState(0);
  const [hits, setHits] = useState(0);
  const request = (key: string) => { const hit = cache.includes(key); setLast({ key, hit }); setRequests(n => n + 1); if (hit) setHits(n => n + 1); setCache(prev => [key, ...prev.filter(item => item !== key)].slice(0, capacity)); };
  return <div className="sim-panel"><div className="sim-controls"><label>Cache capacity<select value={capacity} onChange={e => { setCapacity(+e.target.value); setCache(items => items.slice(0, +e.target.value)); }}><option value="2">2 items</option><option value="3">3 items</option><option value="4">4 items</option></select></label><button className="secondary-button" onClick={() => { setCache([]); setLast(null); setRequests(0); setHits(0); }}>Reset cache ↺</button></div>
    <div className="cache-demo"><div className="cache-keys"><span className="card-kicker">REQUEST A PAGE</span><p>Choose an item to ask the server for it.</p><div className="key-buttons">{['Profile', 'Feed', 'Settings', 'Photo'].map(key => <button key={key} onClick={() => request(key)}>{key} <span>↗</span></button>)}</div></div><div className="cache-box"><div className="cache-title"><div><span className="card-kicker">FAST STORAGE</span><b>Cache (LRU)</b></div><span className="cache-count">{cache.length} / {capacity}</span></div>{Array.from({ length: capacity }, (_, i) => <div className={`cache-slot ${cache[i] ? 'occupied' : ''}`} key={i}><span>{i + 1}</span>{cache[i] || 'Empty slot'}{cache[i] && <small>{i === 0 ? 'Most recently used' : 'Recently used'}</small>}</div>)}</div></div>
    <div className={`cache-result ${last ? (last.hit ? 'hit' : 'miss') : ''}`}>{last ? <><b>{last.hit ? '⚡ Cache hit' : '↗ Cache miss'}</b><span>{last.key} {last.hit ? 'was served from fast storage.' : 'was fetched from the server and saved in the cache.'}</span></> : <><b>Ready for a request</b><span>Try the same item twice to see a cache hit.</span></>}</div><p className="sim-insight"><b>Hit rate</b> {requests ? `${Math.round(hits / requests * 100)}%` : '—'} · {hits} hits across {requests} requests. When the cache fills, the least recently used item is evicted.</p>
  </div>;
}

function HashingLab() {
  const [nodes, setNodes] = useState(3);
  const [keys, setKeys] = useState(8);
  const positions = Array.from({ length: nodes }, (_, i) => (i * 360 / nodes + 18) % 360);
  const keyPositions = Array.from({ length: keys }, (_, i) => (i * 137.508 + 43) % 360);
  const assigned = keyPositions.map(angle => { const distances = positions.map(pos => (pos - angle + 360) % 360); return distances.indexOf(Math.min(...distances)); });
  return <div className="sim-panel"><div className="sim-controls"><label>Servers <strong>{nodes}</strong><input type="range" min="2" max="5" value={nodes} onChange={e => setNodes(+e.target.value)} /></label><label>Data keys <strong>{keys}</strong><input type="range" min="4" max="12" value={keys} onChange={e => setKeys(+e.target.value)} /></label><button className="secondary-button" onClick={() => setNodes(value => Math.min(5, value + 1))} disabled={nodes >= 5}>Add a server ↗</button></div>
    <div className="hash-layout"><div className="ring-wrap"><div className="hash-ring"><span className="ring-center">HASH<br/>RING</span>{positions.map((angle, i) => <div className="ring-node" key={i} style={{ '--angle': `${angle}deg`, '--node-color': serverColors[i] } as CSSProperties}><span>{i + 1}</span></div>)}{keyPositions.map((angle, i) => <div className="ring-key" key={i} style={{ '--angle': `${angle}deg`, '--key-color': serverColors[assigned[i]] } as CSSProperties}><span>{String.fromCharCode(65 + i)}</span></div>)}</div><div className="ring-legend">{positions.map((_, i) => <span key={i}><i style={{ background: serverColors[i] }} />Server {i + 1}</span>)}</div></div><div className="assignment-list"><span className="card-kicker">KEY → SERVER</span>{keyPositions.map((_, i) => <div className="assignment" key={i}><span className="key-chip">{String.fromCharCode(65 + i)}</span><span className="assignment-line"/><span className="server-chip" style={{ color: serverColors[assigned[i]], background: `${serverColors[assigned[i]]}18` }}>Server {assigned[i] + 1}</span></div>)}</div></div>
    <p className="sim-insight"><b>Why this helps</b> Moving around the ring changes ownership for only some keys. With ordinary hashing, adding a server can reshuffle almost every key.</p>
  </div>;
}

export default function Simulators({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<Tab>(tabs[0]);
  return <div className="simulator-page"><div className="eyebrow"><span>INTERACTIVE LAB</span><i /> PLAY WITH THE BUILDING BLOCKS</div><h1>Learn by experimenting</h1><p className="subtitle">Change the inputs and watch the system respond. No wrong answers here.</p><div className="sim-tabs" role="tablist">{tabs.map(item => <button role="tab" aria-selected={item === tab} className={item === tab ? 'active' : ''} key={item} onClick={() => setTab(item)}>{item}</button>)}</div><div className="sim-title-row"><div><span className="card-kicker">SIMULATOR {tabs.indexOf(tab) + 1} OF 3</span><h2>{tab}</h2></div><button className="text-button" onClick={onBack}>← Back to lesson</button></div>{tab === tabs[0] ? <LoadBalancer /> : tab === tabs[1] ? <CacheLab /> : <HashingLab />}</div>;
}

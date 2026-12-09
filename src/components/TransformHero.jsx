import { useEffect, useRef, useState } from 'react';
import { whatsappLink } from '../content.js';
import { useGoToWork } from './Layout.jsx';

// The hero shows the transformation we sell: a handwritten order book becomes a dashboard, then an app.
// Everything inside the window is built in code (no images), which is itself a demo of the work.

const stages = [
  { id: 'before', label: 'Your order book today', short: 'Order book' },
  { id: 'dashboard', label: 'Your dashboard', short: 'Dashboard' },
  { id: 'app', label: 'Your mobile app', short: 'Mobile app' },
];

const orders = [
  { id: 'ORD-1042', customer: 'Sri Vel Textiles', item: '40 bales cotton yarn', status: 'Dispatched' },
  { id: 'ORD-1043', customer: 'Kumar Traders', item: '12 cartons W320', status: 'Packing' },
  { id: 'ORD-1044', customer: 'Anbu Exports', item: '6 pallets granite tiles', status: 'New' },
  { id: 'ORD-1045', customer: 'Lakshmi Stores', item: '200 kg turmeric', status: 'Dispatched' },
];

const bars = [42, 58, 51, 74, 66, 88, 79];
const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function Notebook() {
  return (
    <div className="nb">
      <div className="nb-head">Orders — December</div>
      <ol className="nb-lines">
        <li>3/12 Sri Vel Tex — 40 bales — <em>paid??</em></li>
        <li>4/12 Kumar — 12 ctn W320 — call back</li>
        <li className="nb-strike">5/12 Anbu — 8 pallets</li>
        <li>5/12 Anbu — 6 pallets granite (changed)</li>
        <li>6/12 Lakshmi — 200 kg — send with Ravi</li>
        <li className="nb-note">stock of W320 ? ask Murugan</li>
      </ol>
      <span className="nb-ring" aria-hidden="true" />
    </div>
  );
}

function Dashboard() {
  return (
    <div className="db">
      <aside className="db-side" aria-hidden="true">
        <span className="db-logo" />
        <span className="is-on" />
        <span />
        <span />
        <span />
      </aside>
      <div className="db-main">
        <div className="db-top">
          <strong>Today</strong>
          <span className="db-search">Search orders…</span>
        </div>
        <div className="db-kpis">
          <div><span>Orders this week</span><b>48</b><i className="up">+12%</i></div>
          <div><span>Waiting to dispatch</span><b>7</b><i>2 due today</i></div>
          <div><span>Revenue</span><b>₹3.2L</b><i className="up">+8%</i></div>
        </div>
        <div className="db-chart" aria-hidden="true">
          {bars.map((h, i) => (
            <div key={i} className="db-bar">
              <span style={{ '--h': `${h}%`, '--d': `${i * 60}ms` }} />
              <em>{days[i]}</em>
            </div>
          ))}
        </div>
        <table className="db-table">
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="mono">{o.id}</td>
                <td>{o.customer}</td>
                <td className="db-item">{o.item}</td>
                <td><span className={`pill pill-${o.status.toLowerCase()}`}>{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="ph-stage">
      <div className="ph">
        <div className="ph-notch" />
        <div className="ph-toast">
          <b>New order</b>
          <span>Sri Vel Textiles, 40 bales</span>
        </div>
        <div className="ph-title">Orders</div>
        <ul className="ph-list">
          {orders.map((o) => (
            <li key={o.id}>
              <span>
                <b>{o.customer}</b>
                {o.item}
              </span>
              <span className={`pill pill-${o.status.toLowerCase()}`}>{o.status}</span>
            </li>
          ))}
        </ul>
        <div className="ph-tabs" aria-hidden="true">
          <span className="is-on" /><span /><span />
        </div>
      </div>
      <div className="ph-side">
        <p className="ph-caption">Your field team updates orders from the road. The office sees it instantly.</p>
      </div>
    </div>
  );
}

const panes = { before: Notebook, dashboard: Dashboard, app: Phone };

export default function TransformHero() {
  const goToWork = useGoToWork();
  const [stage, setStageRaw] = useState(0);
  const [prev, setPrev] = useState(null);
  const setStage = (next) =>
    setStageRaw((cur) => {
      const n = typeof next === 'function' ? next(cur) : next;
      if (n !== cur) setPrev(cur);
      return n;
    });
  const [auto, setAuto] = useState(true);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false);
  }, []);

  useEffect(() => {
    if (!auto) return undefined;
    const t = setInterval(() => {
      if (!paused.current) setStage((s) => (s + 1) % stages.length);
    }, 4200);
    return () => clearInterval(t);
  }, [auto]);

  const choose = (i) => {
    setAuto(false);
    setStage(i);
  };

  return (
    <section className="hx">
      <div className="wrap">
        <div className="hx-copy">
          <h1>We turn notebooks, spreadsheets and WhatsApp chats into software.</h1>
          <div className="hx-side">
            <p>
              Ero Edge Technologies is a software, website and mobile app development company in Erode, Tamil Nadu. We
              build custom software, apps and AI tools for manufacturers, exporters and growing businesses.
            </p>
            <div className="hx-actions">
              <a className="btn btn-mint" href={whatsappLink('Hi Ero Edge, I would like to start a project.')}>
                Start a project
              </a>
              <a className="btn btn-ghost-light" href="/" onClick={goToWork}>See our work</a>
            </div>
          </div>
        </div>

        <div
          className="win"
          onMouseEnter={() => { paused.current = true; }}
          onMouseLeave={() => { paused.current = false; }}
          onFocus={() => { paused.current = true; }}
          onBlur={() => { paused.current = false; }}
        >
          <div className="win-bar">
            <span className="win-dots" aria-hidden="true"><i /><i /><i /></span>
            <div className="win-tabs" role="tablist" aria-label="See the transformation">
              {stages.map((s, i) => (
                <button
                  key={s.id}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={stage === i}
                  aria-controls="win-view"
                  className={stage === i ? 'is-on' : ''}
                  onClick={() => choose(i)}
                >
                  <span className="tab-long">{s.label}</span>
                  <span className="tab-short">{s.short}</span>
                  {stage === i && auto && <span className="win-progress" key={stage} />}
                </button>
              ))}
            </div>
          </div>
          <div className="win-view" id="win-view" role="tabpanel" aria-labelledby={`tab-${stages[stage].id}`}>
            {stages.map((s, i) => {
              const Pane = panes[s.id];
              return (
                <div
                  key={s.id}
                  className={`win-pane win-${s.id}${i === stage ? ' is-on' : ''}${i === prev ? ' is-prev' : ''}`}
                  aria-hidden={i !== stage}
                >
                  <Pane />
                </div>
              );
            })}
            {prev !== null && <span className="win-scan" key={`scan-${stage}`} aria-hidden="true" />}
          </div>
        </div>
        <p className="hx-note">Sample data, shown for illustration.</p>
      </div>
    </section>
  );
}

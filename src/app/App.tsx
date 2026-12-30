import { useState } from 'react';
import { AudioLines, Camera, CircleHelp, Hand, Music2, SlidersHorizontal } from 'lucide-react';

type Instrument = 'Piano' | 'Violin' | 'Cello' | 'Synth' | 'Ambient';
const instruments: Instrument[] = ['Piano', 'Violin', 'Cello', 'Synth', 'Ambient'];

export default function App() {
  const [instrument, setInstrument] = useState<Instrument>('Piano');
  const [cameraRequested, setCameraRequested] = useState(false);

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark"><AudioLines size={21} /></span><span>Air<span className="brand-light">Symphony</span></span></a>
        <div className="top-status"><span className="status-dot" /> LOCAL SESSION <span className="version">EARLY ACCESS</span></div>
      </header>
      <section className="intro">
        <div className="eyebrow"><span /> SPATIAL MUSIC INSTRUMENT</div>
        <h1>Make music<br /><em>out of thin air.</em></h1>
        <p>Two hands. Infinite expression. Move naturally and turn space into your instrument.</p>
      </section>
      <section className="workspace">
        <div className="stage panel">
          <div className="panel-heading"><div><Camera size={16} /><span>LIVE HAND TRACKING</span></div><span className="pill">{cameraRequested ? 'SETUP NEXT' : 'CAMERA OFF'}</span></div>
          <div className="camera-stage">
            <div className="orb orb-one" /><div className="orb orb-two" />
            <div className="hand-placeholder left-hand"><Hand size={42} strokeWidth={1} /><span>LEFT HAND</span></div>
            <div className="hand-placeholder right-hand"><Hand size={42} strokeWidth={1} /><span>RIGHT HAND</span></div>
            <div className="stage-center"><AudioLines size={34} /><span>YOUR PERFORMANCE SPACE</span><small>Camera tracking will appear here</small></div>
            <div className="stage-corners"><span>X 0.00</span><span>Y 0.00</span><span>Z 0.00</span></div>
          </div>
          <div className="stage-footer"><span><i className="mini-dot" /> LEFT HAND <b>—</b> HARMONY</span><span><i className="mini-dot violet" /> RIGHT HAND <b>—</b> MELODY</span></div>
          <button className="primary-button" onClick={() => setCameraRequested(true)}><Camera size={17} /> {cameraRequested ? 'Camera integration coming next' : 'Enable camera'}</button>
          <p className="privacy-note">Your camera feed is designed to stay on this device. Nothing is uploaded.</p>
        </div>
        <aside className="side-column">
          <div className="panel instrument-panel">
            <div className="panel-heading"><div><Music2 size={16} /><span>INSTRUMENT</span></div><span className="tiny-label">SELECT SOUND</span></div>
            <div className="instrument-list">{instruments.map((item, index) => <button key={item} className={`instrument-option ${instrument === item ? 'selected' : ''}`} onClick={() => setInstrument(item)}><span className="instrument-icon">{['♬', '♩', '♫', '∿', '✳'][index]}</span><span>{item}</span><span className="select-indicator">{instrument === item ? '●' : '○'}</span></button>)}</div>
            <div className="instrument-footnote">Instrument samples are being added in upcoming milestones.</div>
          </div>
          <div className="panel mapping-panel">
            <div className="panel-heading"><div><SlidersHorizontal size={16} /><span>LIVE MAPPING</span></div><span className="tiny-label">DEFAULT PROFILE</span></div>
            <div className="mapping-row"><span>Left hand</span><strong>Harmony &amp; scale</strong></div>
            <div className="mapping-row"><span>Right hand</span><strong>Melody &amp; expression</strong></div>
            <div className="mapping-row"><span>Hand distance</span><strong>Modulation</strong></div>
            <div className="mapping-hint"><CircleHelp size={14} /> All mappings will be customizable.</div>
          </div>
        </aside>
      </section>
      <footer><span>AIRSYMPHONY <b>·</b> BUILT FOR EXPRESSION</span><span>VISION + AUDIO RUN LOCALLY</span></footer>
    </main>
  );
}

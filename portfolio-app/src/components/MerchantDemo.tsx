"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Play, Store } from "lucide-react";

const walkthrough = [
  ["Home", "Dinner under the evergreens", "Welcome to Alder & Pine Bistro."],
  ["Menu", "From our kitchen", "Wild mushroom toast · Roasted squash · Apple crumble"],
  ["Order", "Dinner to go", "Choose a dish and pick a time that works for you."],
];

const setupSteps = ["Review business info", "Connect an existing domain", "Review launch settings"];

export default function MerchantDemo({ stage }: { stage: number }) {
  const [goal, setGoal] = useState("Online orders");
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [headline, setHeadline] = useState(walkthrough[0][1]);
  const [theme, setTheme] = useState("Forest");
  const [plan, setPlan] = useState("Website");
  const [purchase, setPurchase] = useState(false);
  const [tasks, setTasks] = useState<string[]>([]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      if (step === walkthrough.length - 1) setPlaying(false);
      else setStep(step + 1);
    }, 1800);
    return () => window.clearTimeout(id);
  }, [playing, step]);

  function playTour() {
    if (playing) {
      setPlaying(false);
      return;
    }
    setStep(0);
    setPlaying(true);
  }

  return (
    <div className="demo merchant-demo">
      <div className="demo-bar"><span aria-hidden="true"><i /><i /><i /></span> Fictional merchant demo</div>
      <div className="demo-body" key={stage}>
        <div className="demo-brand"><Store size={15} aria-hidden="true" /> Alder &amp; Pine Bistro</div>
        {stage === 0 && <>
          <label className="demo-label" htmlFor="merchant-goal">What’s your goal?</label>
          <select id="merchant-goal" value={goal} onChange={(event) => setGoal(event.target.value)}>
            <option>Online orders</option><option>Repeat visits</option><option>Table bookings</option>
          </select>
          <p className="demo-result" role="status"><strong>Suggested starting point</strong>
            <span>{goal === "Online orders" ? "Branded website and direct ordering" : goal === "Repeat visits" ? "Loyalty program and guest profiles" : "Online reservations and guest management"}</span>
          </p>
        </>}
        {stage === 1 && <>
          <div className="demo-controls" aria-label="Walkthrough chapters" role="group">
            {walkthrough.map(([label], index) => <button key={label} type="button" aria-pressed={index === step} onClick={() => { setPlaying(false); setStep(index); }}>{label}</button>)}
          </div>
          <div className="bistro-preview" aria-live={playing ? "off" : "polite"}>
            <strong>{walkthrough[step][1]}</strong><p>{walkthrough[step][2]}</p>
          </div>
          <div className="demo-controls">
            <button type="button" onClick={playTour}><Play size={14} aria-hidden="true" />{playing ? "Pause tour" : "Play tour"}</button>
            <button type="button" onClick={() => { setPlaying(false); setStep((step + 1) % walkthrough.length); }}>Next chapter <ArrowRight size={14} aria-hidden="true" /></button>
          </div>
        </>}
        {stage === 2 && <>
          <div className="bistro-preview" data-style={theme}>
            <label htmlFor="bistro-headline">Click the headline to edit</label>
            <input id="bistro-headline" maxLength={46} value={headline} onChange={(event) => setHeadline(event.target.value)} />
          </div>
          <div className="demo-controls" role="group" aria-label="Website theme">
            {["Forest", "Clay", "Midnight"].map((style) => <button type="button" key={style} aria-pressed={theme === style} onClick={() => setTheme(style)}>{style}</button>)}
          </div>
        </>}
        {stage === 3 && <>
          <label className="demo-label" htmlFor="merchant-plan">Choose a sample plan</label>
          <select id="merchant-plan" value={plan} onChange={(event) => { setPlan(event.target.value); setPurchase(false); }}>
            <option>Website</option><option>Website + app</option>
          </select>
          <div className="demo-controls"><button type="button" onClick={() => setPurchase(true)}>Confirm demo purchase <ArrowRight size={14} aria-hidden="true" /></button></div>
          <p className="demo-note" role="status">{purchase ? `${plan} selected. You’re ready to start setup.` : "No payment or account required."}</p>
        </>}
        {stage === 4 && <>
          <fieldset className="demo-checklist">
            <legend>Launch checklist</legend>
            {setupSteps.map((item) => <label key={item}><input type="checkbox" checked={tasks.includes(item)} onChange={(event) => {
              const checked = event.target.checked;
              setTasks((items) => checked ? [...items, item] : items.filter((task) => task !== item));
            }} />{item}</label>)}
          </fieldset>
          <p className="demo-note" role="status">{tasks.length === setupSteps.length ? <><Check size={14} aria-hidden="true" /> Ready to launch your example site.</> : `${tasks.length} of ${setupSteps.length} steps complete`}</p>
        </>}
      </div>
    </div>
  );
}

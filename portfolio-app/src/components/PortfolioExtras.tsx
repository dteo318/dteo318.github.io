"use client";

import { ArrowLeft, ArrowRight, Check, Clipboard, RotateCcw } from "lucide-react";
import { useState } from "react";

const places = [
  { city: "Shanghai", region: "China", message: "Shanghai is where I grew up.", mark: "上海" },
  { city: "Singapore", region: "Singapore", message: "I went to high school and served in the military in Singapore.", mark: "SG" },
  { city: "Irvine", region: "California", message: "Irvine was my first home in California and where I spent my first summer at Amazon.", mark: "OC" },
  { city: "Los Angeles", region: "California", message: "I studied computer science at UCLA and worked on BruinRent in Los Angeles.", mark: "LA" },
  { city: "Seattle", region: "Washington", message: "These days I’m in Seattle with Miso. I work at DoorDash and snowboard when I get the chance.", mark: "WA" },
];

export function Postcards() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const place = places[index];

  function move(offset: number) {
    setIndex((index + offset + places.length) % places.length);
    setFlipped(false);
  }

  return (
    <section id="about" className="portfolio-section">
      <h2>Places I’ve called home</h2>
      <div className="postcards" onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}>
        <button className="postcard" type="button" aria-expanded={flipped} onClick={() => setFlipped(!flipped)}>
          <span className="postmark" aria-hidden="true">{place.mark}</span>
          <span className="eyebrow">{place.region}</span>
          <strong>{place.city}</strong>
          <span>{flipped ? place.message : "Flip postcard ↗"}</span>
        </button>
        <div className="postcard-controls">
          <button type="button" aria-label="Previous city" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
          <p role="status">{place.city} · {index + 1} of {places.length}</p>
          <button type="button" aria-label="Next city" onClick={() => move(1)}><ArrowRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}

const ingredients = [
  { label: "Patty", color: "#875038", offset: 40 },
  { label: "Cheddar", color: "#ffc952", offset: 61 },
  { label: "Tomato", color: "#d86549", offset: 32 },
  { label: "Lettuce", color: "#83ae61", offset: 71 },
  { label: "Top bun", color: "#efab59", offset: 24 },
];

export function BurgerGame() {
  const [position, setPosition] = useState(50);
  const [stack, setStack] = useState<number[]>([]);
  const [missed, setMissed] = useState(false);
  const done = stack.length === ingredients.length;
  const next = ingredients[stack.length];
  const target = stack.at(-1) ?? 50;

  function reset() {
    setPosition(50);
    setStack([]);
    setMissed(false);
  }

  function drop() {
    if (done || missed) {
      reset();
    } else if (Math.abs(position - target) <= 10) {
      setStack([...stack, position]);
      setPosition(ingredients[stack.length + 1]?.offset ?? position);
    } else {
      setMissed(true);
    }
  }

  return (
    <div className="burger-game">
      <div>
        <h3>Burger Towers</h3>
        <p>Line up each ingredient over the stack and drop it. The original project is a 3D WebGL game.</p>
        <a href="https://github.com/dteo318/burger-towers">View the original game’s code ↗</a>
        <p className="burger-status" role="status">{done ? "Order up! Your burger is complete." : missed ? "That layer missed the stack. Try again!" : `Next up: ${next.label} · ${stack.length} of ${ingredients.length} stacked`}</p>
      </div>
      <div>
        <div className="burger-board" aria-hidden="true">
          <span className="burger-layer bottom-bun" />
          {stack.map((x, index) => <span key={index} className="burger-layer" style={{ left: `${x}%`, bottom: 29 + index * 13, backgroundColor: ingredients[index].color }} />)}
          {!done && !missed && <span className="burger-layer burger-next" style={{ left: `${position}%`, backgroundColor: next.color }} />}
        </div>
        <label className="burger-slider">Ingredient position
          <input type="range" min={20} max={80} value={position} disabled={done || missed} onChange={(event) => setPosition(Number(event.target.value))} aria-valuetext={`${position}. Stack is at ${target}.`} />
        </label>
        <div className="game-controls">
          <button type="button" className="work-link" onClick={drop}>{done || missed ? "Play again" : "Drop layer"}</button>
          <button type="button" className="small-control" aria-label="Reset burger" onClick={reset}><RotateCcw size={17} /></button>
        </div>
      </div>
    </div>
  );
}

export function CopyEmail() {
  const [message, setMessage] = useState("");
  const copied = message === "Email copied";
  return (
    <>
      <button type="button" className="copy-email" onClick={async () => {
        try {
          await navigator.clipboard.writeText("danieltatloongteo@outlook.com");
          setMessage("Email copied");
        } catch {
          setMessage("danieltatloongteo@outlook.com");
        }
      }}>{copied ? <Check size={15} aria-hidden="true" /> : <Clipboard size={15} aria-hidden="true" />} Copy email</button>
      <span role="status" className="copy-result">{message}</span>
    </>
  );
}

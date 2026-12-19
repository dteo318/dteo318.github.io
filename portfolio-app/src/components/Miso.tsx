"use client";

import Image from "next/image";
import { Snowflake } from "lucide-react";
import { useEffect, useState } from "react";

const greetings = ["Awoo!", "Ruff!", "One more pet?"];

export default function Miso() {
  const [greetingsCount, setGreetingsCount] = useState(0);
  const [winter, setWinter] = useState(false);
  const [sleeping, setSleeping] = useState(false);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-snow", winter);
    return () => document.documentElement.removeAttribute("data-snow");
  }, [winter]);

  useEffect(() => {
    if (winter) return;
    const timeout = window.setTimeout(() => setSleeping(true), 45000);
    return () => window.clearTimeout(timeout);
  }, [greetingsCount, winter]);

  return (
    <figure className="miso">
      <button type="button" className="miso-button" aria-label="Say hi to Miso" onClick={() => {
        setSleeping(false);
        setGreetingsCount((count) => count + 1);
      }}>
        <span className="miso-image" key={greetingsCount} data-greeted={greetingsCount > 0} data-winter={winter}>
          {winter
            ? <Image src="/miso-winter.webp" width={460} height={460} unoptimized alt="Miso wearing purple snow boots" />
            : <Image src="/miso-style-study.webp" width={750} height={750} unoptimized alt="" />}
        </span>
        {sleeping && <span className="miso-sleep" aria-hidden="true">z z z</span>}
      </button>
      <figcaption aria-live="polite">
        {sleeping ? "Miso is dozing" : greetingsCount ? greetings[(greetingsCount - 1) % greetings.length] : "Say hi to Miso"}
      </figcaption>
      <button type="button" className="snow-toggle" aria-label="Snow mode" aria-pressed={winter} onClick={() => {
        setSleeping(false);
        setWinter(!winter);
      }}><Snowflake size={14} aria-hidden="true" /><span>Snow mode</span></button>
    </figure>
  );
}

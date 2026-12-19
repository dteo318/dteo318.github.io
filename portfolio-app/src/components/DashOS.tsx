"use client";

import { CirclePlay, Globe, PencilLine, ShoppingBag, Sparkles } from "lucide-react";
import { useState } from "react";
import MerchantDemo from "./MerchantDemo";

const stages = [
  {
    label: "Discover", icon: Sparkles, title: "Find the right starting point",
    description: "I built personalized landing pages that showed merchants a recommended plan alongside their own branding.",
    engineering: "I designed a shared recommendation service for eligibility checks, product selection, and content. Multiple upsell surfaces could use the same logic without repeating checks and service calls.",
  },
  {
    label: "Evaluate", icon: CirclePlay, title: "See what your website could look like",
    description: "I replaced static marketing previews with animated walkthroughs of the AI-generated website for each restaurant.",
    engineering: "A scripted Playwright session visits key parts of the site. A background worker records the walkthrough separately so it doesn’t slow down site generation.",
  },
  {
    label: "Customize", icon: PencilLine, title: "Make the site feel like yours",
    description: "I built the editing layer that lets merchants change copy, images, and themes directly on their AI-generated site before they buy.",
    engineering: "Inline controls make changes where they appear on the page. I added observability to spot drift in generated output as the models evolved.",
  },
  {
    label: "Purchase", icon: ShoppingBag, title: "Buy without a sales call",
    description: "I built DoorDash’s first self-serve SaaS purchase flow so merchants could sign up and buy on their own.",
    engineering: "The purchase flow moves a previously sales-led step into the merchant experience, giving owners a direct path from evaluating a plan to signing up.",
  },
  {
    label: "Onboard", icon: Globe, title: "Get set up at your own pace",
    description: "I own a self-serve onboarding platform that replaces manual setup calls with reusable workflows. I also helped merchants connect domains they already owned.",
    engineering: "Engineers extend onboarding through configuration. For custom domains, I worked with the gateway team on an authentication layer that other third-party integrations now use.",
  },
];

export default function DashOS() {
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];

  return (
    <section id="work" className="portfolio-section">
      <p className="eyebrow work-label">Selected work</p>
      <div className="work-intro">
        <div>
          <p className="eyebrow">DoorDash / DashOS</p>
          <h2>Getting restaurants started with DashOS</h2>
        </div>
        <p>DashOS connects restaurants’ own websites and apps with tools for ordering, loyalty, reservations, and guest management. My team focuses on merchant acquisition and onboarding.</p>
      </div>
      <div className="journey">
        <div className="stage-buttons" role="group" aria-label="Merchant journey">
          {stages.map(({ label, icon: Icon }, index) => (
            <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <Icon size={17} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
        <div className="stage-panel">
          <div className="stage-copy">
            <div role="status">
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
            <details key={stage.label}>
              <summary>Under the hood</summary>
              <p>{stage.engineering}</p>
            </details>
          </div>
          <MerchantDemo key={selected} stage={selected} />
        </div>
      </div>
    </section>
  );
}

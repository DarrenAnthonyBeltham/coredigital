"use client";

import { useState } from "react";
import {
  FaArrowRight,
  FaChartLine,
  FaCheck,
  FaLayerGroup,
  FaShieldAlt,
  FaSyncAlt,
  FaWhatsapp,
} from "@/components/ui/Icons";
import type { FeatureStory } from "@/data/serviceStories";
import type { ServiceVisualKind } from "../three/ServiceHero3D";
import { FeatureMockupVisual } from "./ServiceStoryVisuals";
import styles from "./ServiceFeatureTour.module.css";

const ICONS = [FaLayerGroup, FaSyncAlt, FaShieldAlt, FaChartLine];

export default function ServiceFeatureTour({
  kind,
  features,
  deliverables,
  waHref,
}: {
  kind: ServiceVisualKind;
  features: FeatureStory[];
  deliverables: string[];
  waHref: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = features[activeIdx];

  return (
    <div className={styles.wrap}>
      <div className={styles.list} role="tablist" aria-label="Key features and modules">
        {features.map((f, i) => {
          const Icon = ICONS[i % ICONS.length];
          const isOpen = i === activeIdx;
          return (
            <button
              key={f.title}
              type="button"
              role="tab"
              aria-selected={isOpen}
              className={`${styles.item} ${isOpen ? styles.itemActive : ""}`.trim()}
              onClick={() => setActiveIdx(i)}
            >
              <div className={styles.itemHead}>
                <span className={`${styles.itemIcon} ${isOpen ? styles.itemIconActive : ""}`.trim()}>
                  <Icon size={16} aria-hidden="true" />
                </span>
                <span className={styles.itemNum}>{i + 1}</span>
                <strong className={styles.itemTitle}>{f.title}</strong>
              </div>

              <div
                className={`${styles.itemBodyCollapse} ${isOpen ? styles.itemBodyOpen : ""}`.trim()}
                aria-hidden={!isOpen}
              >
                <div className={styles.itemBodyInner}>
                  <div className={styles.itemBodyWrap}>
                    <p className={styles.itemBody}>{f.benefit}</p>
                  </div>
                </div>
              </div>
            </button>
          );
        })}

        <a href={waHref} target="_blank" rel="noreferrer" className={styles.waBar}>
          <FaWhatsapp size={16} aria-hidden="true" />
          <span>Discuss modules for your workflow</span>
          <FaArrowRight size={14} aria-hidden="true" />
        </a>
      </div>

      <div className={styles.stageShell}>
        <div className={styles.stageTop}>
          <span className={styles.stageLabel}>
            Module {activeIdx + 1} · {active.title}
          </span>
          <span className={styles.previewTag}>Preview</span>
        </div>

        <div className={styles.stageCanvas}>
          <div key={`${kind}-${activeIdx}`} className={`${styles.previewWrap} panelEnter`}>
            <FeatureMockupVisual kind={kind} index={activeIdx} />
          </div>
        </div>

        <div className={styles.stageFoot}>
          <span className={styles.footTag}>Included deliverables</span>
          <div className={styles.footChips}>
            {deliverables.map((d) => (
              <span key={d}>
                <FaCheck size={12} aria-hidden="true" />
                <span>{d}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

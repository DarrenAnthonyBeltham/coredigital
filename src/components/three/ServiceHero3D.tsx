"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  FaArrowRight,
  FaCheck,
  FaFilePdf,
  FaLock,
  FaSearch,
  FaShoppingBag,
  FaWhatsapp,
} from "@/components/ui/Icons";
import { useLocale } from "@/components/LocaleProvider";
import styles from "./ServiceHero3D.module.css";

export type ServiceVisualKind = "web" | "automation" | "commerce";

export function getServiceVisualKind(slug: string): ServiceVisualKind {
  if (slug === "ai-automation" || slug === "process-automation") return "automation";
  if (
    slug === "ecommerce-conversion" ||
    slug === "dashboards-ui" ||
    slug === "full-stack-apps" ||
    slug === "backend-apis"
  ) {
    return "commerce";
  }
  return "web";
}

function formatIdr(amount: number) {
  return `Rp ${Math.round(amount).toLocaleString("id-ID")}`;
}

/** Shared dark-slate interactive cockpit frame with subtle pointer-driven 3D tilt */
function InteractiveCockpit({
  label,
  badge,
  badgeTone = "live",
  ariaLabel,
  children,
}: {
  label: string;
  badge: string;
  badgeTone?: "live" | "accent" | "ok";
  ariaLabel: string;
  children: React.ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
  };

  const onPointerLeave = () => {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      className={styles.perspectiveStage}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-label={ariaLabel}
    >
      <div
        ref={frameRef}
        className={styles.cockpit}
        style={{ "--rx": "0deg", "--ry": "0deg" } as CSSProperties}
      >
        <div className={styles.cockpitBar}>
          <div className={styles.cockpitDots} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className={styles.cockpitTitle}>{label}</span>
          <span
            className={`${styles.cockpitBadge} ${
              badgeTone === "ok"
                ? styles.badgeOk
                : badgeTone === "accent"
                  ? styles.badgeAccent
                  : styles.badgeLive
            }`.trim()}
          >
            <span className={styles.badgeDot} aria-hidden="true" />
            {badge}
          </span>
        </div>
        <div className={styles.cockpitBody}>{children}</div>
      </div>
    </div>
  );
}

const SAMPLE_INVOICES = [
  {
    id: "inv-1",
    vendor: "PT Sinar Logistik",
    number: "INV-2027-084",
    po: "PO #4492",
    subtotal: 16621622,
    vat: 1828378,
    total: 18450000,
    terms: "Net 30",
  },
  {
    id: "inv-2",
    vendor: "PT Bina Karya",
    number: "INV-2027-119",
    po: "PO #4510",
    subtotal: 38558559,
    vat: 4241441,
    total: 42800000,
    terms: "Net 14",
  },
];

function AutomationWorkbench() {
  const { isId } = useLocale();
  const [invIdx, setInvIdx] = useState(0);
  const [step, setStep] = useState(0); // 0 = scan, 1 = match, 2 = paid
  const [userTouched, setUserTouched] = useState(false);

  const inv = SAMPLE_INVOICES[invIdx];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || userTouched) return;
    const timer = window.setInterval(() => {
      setStep((s) => (s + 1) % 3);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [userTouched, invIdx]);

  const selectInvoice = (idx: number) => {
    setInvIdx(idx);
    setStep(0);
    setUserTouched(false);
  };

  const selectStep = (s: number) => {
    setStep(s);
    setUserTouched(true);
  };

  const steps = isId
    ? ["Scan PDF", "Cocokkan PO", "Siap bayar"]
    : ["Scan PDF", "Match PO", "Approve & Pay"];

  return (
    <InteractiveCockpit
      label={isId ? "Demo Interaktif · AI OCR" : "Interactive Demo · AI OCR"}
      badge={step === 2 ? (isId ? "Disetujui" : "Paid ready") : isId ? "Otomatis" : "Live"}
      badgeTone={step === 2 ? "ok" : "live"}
      ariaLabel="Interactive AI invoice OCR workbench"
    >
      {/* Switchable Sample PDF Bills */}
      <div className={styles.invSwitchRow} role="tablist" aria-label="Sample supplier invoices">
        {SAMPLE_INVOICES.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={invIdx === idx}
            onClick={() => selectInvoice(idx)}
            className={`${styles.invTab} ${invIdx === idx ? styles.invTabActive : ""}`.trim()}
          >
            <FaFilePdf size={13} aria-hidden="true" />
            <span>{item.vendor}</span>
          </button>
        ))}
      </div>

      <div className={styles.autoSplit}>
        {/* Left: Crisp PDF Invoice with live laser sweep */}
        <div className={styles.pdfSheet}>
          <div
            className={`${styles.laserSweep} ${step === 0 ? styles.laserOn : styles.laserOff}`.trim()}
            aria-hidden="true"
          />
          <div className={styles.pdfHead}>
            <strong>{inv.vendor}</strong>
            <span>{inv.number}</span>
          </div>
          <div className={styles.pdfRows}>
            <div className={`${styles.pdfRow} ${step >= 0 ? styles.pdfBoxOn : ""}`.trim()}>
              <span>Ref</span>
              <b>{inv.po}</b>
            </div>
            <div className={`${styles.pdfRow} ${step >= 1 ? styles.pdfBoxOk : styles.pdfBoxOn}`.trim()}>
              <span>Subtotal</span>
              <b>{formatIdr(inv.subtotal)}</b>
            </div>
            <div className={`${styles.pdfRow} ${step >= 1 ? styles.pdfBoxOk : styles.pdfBoxOn}`.trim()}>
              <span>{isId ? "PPN 11%" : "VAT 11%"}</span>
              <b>{formatIdr(inv.vat)}</b>
            </div>
            <div className={`${styles.pdfRow} ${styles.pdfRowTotal} ${step >= 1 ? styles.pdfBoxOk : ""}`.trim()}>
              <span>Total</span>
              <b>{formatIdr(inv.total)}</b>
            </div>
          </div>
        </div>

        {/* Right: Structured Output + Interactive Approve Action */}
        <div className={styles.parsedSide}>
          <div className={styles.parsedHeader}>
            <span>{isId ? "Data siap bayar" : "Extracted ledger"}</span>
            <span className={`${styles.matchBadge} ${step >= 1 ? styles.matchBadgeOk : ""}`.trim()}>
              {step >= 1 ? (
                <>
                  <FaCheck size={11} aria-hidden="true" /> {isId ? "Cocok PO" : "Rp 0 diff"}
                </>
              ) : isId ? (
                "Membaca…"
              ) : (
                "Scanning…"
              )}
            </span>
          </div>

          <div className={styles.kpiTileRow}>
            <div className={styles.kpiMini}>
              <small>{isId ? "Total tagihan" : "Total due"}</small>
              <strong>{formatIdr(inv.total)}</strong>
            </div>
            <div className={styles.kpiMini}>
              <small>{isId ? "Jatuh tempo" : "Terms"}</small>
              <strong>{inv.terms}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={() => selectStep(step === 2 ? 0 : 2)}
            className={`${styles.actionBtn} ${step === 2 ? styles.actionBtnOk : ""}`.trim()}
          >
            {step === 2 ? (
              <>
                <FaCheck size={14} aria-hidden="true" />
                <span>{isId ? "Masuk antrean bayar · Ulang" : "Queued for payout · Replay"}</span>
              </>
            ) : (
              <>
                <span>{isId ? "Setujui & kirim ke Finance" : "Approve & queue payout"}</span>
                <FaArrowRight size={13} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Bottom Interactive Step Rail */}
      <div className={styles.railFooter}>
        <div className={styles.progressTrack} aria-hidden="true">
          <div
            className={styles.progressFill}
            style={{ transform: `scaleX(${(step + 1) / 3})` }}
          />
        </div>
        <div className={styles.stepRow}>
          {steps.map((label, i) => {
            const done = i < step;
            const act = i === step;
            return (
              <button
                key={label}
                type="button"
                onClick={() => selectStep(i)}
                className={`${styles.stepChip} ${act ? styles.stepChipAct : ""} ${done ? styles.stepChipDone : ""}`.trim()}
              >
                <span className={styles.stepNum}>
                  {done ? <FaCheck size={10} aria-hidden="true" /> : i + 1}
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </InteractiveCockpit>
  );
}

const CATALOG = [
  { id: "pack-a", name: "Wholesale Pack A", retail: 900000, agent: 680000 },
  { id: "case-b", name: "Distributor Case B", retail: 1450000, agent: 1120000 },
];

function CommerceWorkbench() {
  const { isId } = useLocale();
  const [tier, setTier] = useState<"retail" | "agent">("agent");
  const [qty, setQty] = useState<Record<string, number>>({ "pack-a": 2, "case-b": 1 });
  const [paid, setPaid] = useState(false);

  const subtotal = CATALOG.reduce(
    (sum, item) => sum + (tier === "agent" ? item.agent : item.retail) * (qty[item.id] ?? 0),
    0
  );
  const totalQty = CATALOG.reduce((sum, item) => sum + (qty[item.id] ?? 0), 0);

  const updateQty = (id: string, delta: number) => {
    setPaid(false);
    setQty((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(9, (prev[id] ?? 0) + delta)),
    }));
  };

  return (
    <InteractiveCockpit
      label={isId ? "Demo Interaktif · Order B2B" : "Interactive Demo · B2B Checkout"}
      badge={paid ? (isId ? "Lunas QRIS" : "PAID · QRIS") : isId ? "Coba ubah qty" : "Try me"}
      badgeTone={paid ? "ok" : "accent"}
      ariaLabel="Interactive B2B commerce and checkout preview"
    >
      {/* Live Retail vs Agent Price Switch */}
      <div className={styles.tierSwitch} role="tablist" aria-label="Customer pricing tier">
        <button
          type="button"
          role="tab"
          aria-selected={tier === "retail"}
          onClick={() => {
            setTier("retail");
            setPaid(false);
          }}
          className={`${styles.tierBtn} ${tier === "retail" ? styles.tierBtnAct : ""}`.trim()}
        >
          {isId ? "Pembeli Retail" : "Retail Buyer"}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tier === "agent"}
          onClick={() => {
            setTier("agent");
            setPaid(false);
          }}
          className={`${styles.tierBtn} ${tier === "agent" ? styles.tierBtnAct : ""}`.trim()}
        >
          {isId ? "Reseller / Grosir (-24%)" : "Agent / Wholesale (-24%)"}
        </button>
      </div>

      {/* Interactive SKU Cart */}
      <div className={styles.skuList}>
        {CATALOG.map((item) => {
          const price = tier === "agent" ? item.agent : item.retail;
          const count = qty[item.id] ?? 0;
          return (
            <div key={item.id} className={styles.skuRow}>
              <div className={styles.skuInfo}>
                <strong>{item.name}</strong>
                <span>{formatIdr(price)} / unit</span>
              </div>
              <div className={styles.qtyControl}>
                <button
                  type="button"
                  aria-label={`Decrease ${item.name}`}
                  onClick={() => updateQty(item.id, -1)}
                >
                  −
                </button>
                <b>{count}</b>
                <button
                  type="button"
                  aria-label={`Increase ${item.name}`}
                  onClick={() => updateQty(item.id, 1)}
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Total & Checkout Action */}
      <div className={styles.checkoutBar}>
        <div>
          <small>
            {totalQty} {isId ? "item dipilih" : "items in cart"}
          </small>
          <strong>{formatIdr(subtotal)}</strong>
        </div>
        <button
          type="button"
          disabled={totalQty === 0}
          onClick={() => setPaid((p) => !p)}
          className={`${styles.payBtn} ${paid ? styles.payBtnOk : ""}`.trim()}
        >
          {paid ? (
            <>
              <FaCheck size={14} aria-hidden="true" />
              <span>{isId ? "Terkonfirmasi" : "Order Paid"}</span>
            </>
          ) : (
            <>
              <FaShoppingBag size={13} aria-hidden="true" />
              <span>{isId ? "Bayar QRIS" : "Pay with QRIS"}</span>
            </>
          )}
        </button>
      </div>

      {/* Animated Confirmation Toast */}
      <div className={`${styles.toastStrip} ${paid ? styles.toastOn : ""}`.trim()}>
        <FaWhatsapp size={14} aria-hidden="true" />
        <span>
          {isId
            ? `Notifikasi order (${formatIdr(subtotal)}) terkirim ke tim sales & stok dikunci.`
            : `Order alert (${formatIdr(subtotal)}) sent to WhatsApp & stock reserved.`}
        </span>
      </div>
    </InteractiveCockpit>
  );
}

function WebWorkbench() {
  const { isId } = useLocale();
  const [tab, setTab] = useState<"speed" | "editor" | "google">("speed");
  const [raceTick, setRaceTick] = useState(0);
  const [headline, setHeadline] = useState(
    isId ? "Solusi Logistik Terpercaya" : "Your Company Name"
  );

  return (
    <InteractiveCockpit
      label={isId ? "Demo Interaktif · Website & SEO" : "Interactive Demo · Web & SEO"}
      badge={tab === "speed" ? "< 1s load" : tab === "editor" ? "Editable" : "Google ready"}
      badgeTone={tab === "speed" ? "ok" : "accent"}
      ariaLabel="Interactive web performance, editor, and Google preview"
    >
      <div className={styles.invSwitchRow} role="tablist" aria-label="Web demo modes">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "speed"}
          onClick={() => {
            setTab("speed");
            setRaceTick((t) => t + 1);
          }}
          className={`${styles.invTab} ${tab === "speed" ? styles.invTabActive : ""}`.trim()}
        >
          <span>{isId ? "1 · Kecepatan" : "1 · Speed race"}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "editor"}
          onClick={() => setTab("editor")}
          className={`${styles.invTab} ${tab === "editor" ? styles.invTabActive : ""}`.trim()}
        >
          <span>{isId ? "2 · Coba edit" : "2 · Try editing"}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "google"}
          onClick={() => setTab("google")}
          className={`${styles.invTab} ${tab === "google" ? styles.invTabActive : ""}`.trim()}
        >
          <span>{isId ? "3 · Google & WA" : "3 · Google & WA"}</span>
        </button>
      </div>

      {tab === "speed" && (
        <div key={`race-${raceTick}`} className={`${styles.webPanel} panelEnter`}>
          <div className={styles.phoneRaceGrid}>
            <div className={styles.miniPhone}>
              <div className={styles.phoneHead}>
                <strong>CoreDigital</strong>
                <span className={styles.fastTag}>0.8s</span>
              </div>
              <div className={styles.phoneBarTrack}>
                <span className={styles.phoneBarFast} />
              </div>
              <div className={styles.phoneBodyFast}>
                <div className={styles.mockHeroTitle} />
                <div className={styles.mockHeroSub} />
                <span className={styles.mockReadyPill}>
                  <FaCheck size={10} aria-hidden="true" /> Ready to read
                </span>
              </div>
            </div>

            <div className={styles.miniPhone}>
              <div className={styles.phoneHead}>
                <span>Old template</span>
                <span className={styles.slowTag}>4.2s</span>
              </div>
              <div className={styles.phoneBarTrack}>
                <span className={styles.phoneBarSlow} />
              </div>
              <div className={styles.phoneBodySlow}>
                <div className={styles.skeletonBar} />
                <div className={styles.skeletonBarShort} />
                <span className={styles.mockWaitPill}>Still loading…</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setRaceTick((t) => t + 1)}
            className={styles.rerunBtn}
          >
            <span>{isId ? "Ulang tes kecepatan" : "Replay speed race"}</span>
            <FaArrowRight size={13} aria-hidden="true" />
          </button>
        </div>
      )}

      {tab === "editor" && (
        <div key="editor" className={`${styles.webPanel} panelEnter`}>
          <label className={styles.editorInputBox}>
            <span>{isId ? "Ketik judul website Anda di sini:" : "Type your own headline below:"}</span>
            <input
              type="text"
              value={headline}
              maxLength={42}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="Your Company Name"
            />
          </label>

          <div className={styles.liveBrowserCard}>
            <div className={styles.browserUrl}>
              <FaLock size={11} aria-hidden="true" />
              <span>yourcompany.com</span>
              <span className={styles.liveGreenPill}>Live</span>
            </div>
            <strong className={styles.liveTypedTitle}>
              {headline.trim() || "Your Company Name"}
            </strong>
            <span className={styles.liveTypedSub}>
              {isId
                ? "Langsung berubah di desktop & HP — tanpa developer."
                : "Updates immediately on desktop & mobile — zero developer tickets."}
            </span>
          </div>
        </div>
      )}

      {tab === "google" && (
        <div key="google" className={`${styles.webPanel} panelEnter`}>
          <div className={styles.googleCard}>
            <div className={styles.googleSource}>
              <FaSearch size={12} aria-hidden="true" />
              <span>yourcompany.com › Services</span>
            </div>
            <strong>{headline.trim() || "Your Company Name"} — Official Site</strong>
            <p>
              {isId
                ? "Ditemukan di Google dengan struktur bersih, cepat di HP, dan tombol WhatsApp langsung."
                : "Indexed cleanly on Google with fast mobile pages and direct WhatsApp lead capture."}
            </p>
          </div>

          <div className={styles.waToastCard}>
            <FaWhatsapp size={15} aria-hidden="true" />
            <div>
              <small>{isId ? "Masuk ke WhatsApp sales Anda:" : "Arrives in your sales WhatsApp:"}</small>
              <strong>
                &ldquo;Hi, I found {headline.trim() || "your site"} on Google and want a quote.&rdquo;
              </strong>
            </div>
          </div>
        </div>
      )}
    </InteractiveCockpit>
  );
}

export default function ServiceHero3D({ kind = "web" }: { kind?: ServiceVisualKind }) {
  if (kind === "automation") return <AutomationWorkbench />;
  if (kind === "commerce") return <CommerceWorkbench />;
  return <WebWorkbench />;
}

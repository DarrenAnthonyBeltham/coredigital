import {
  FaArrowRight,
  FaChartLine,
  FaCheck,
  FaFilePdf,
  FaGlobe,
  FaSearch,
  FaShieldAlt,
  FaShoppingBag,
  FaWhatsapp,
} from "@/components/ui/Icons";
import type { ServiceVisualKind } from "../three/ServiceHero3D";
import styles from "./ServiceStoryVisuals.module.css";

export function FeatureMockupVisual({
  kind,
  index,
}: {
  kind: ServiceVisualKind;
  index: number;
}) {
  if (kind === "automation") {
    if (index === 0) {
      return (
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Reads supplier PDFs — no manual typing</span>
            <span className={styles.tagOk}>Auto-filled</span>
          </div>
          <div className={styles.ocrGrid}>
            <div className={styles.ocrDoc}>
              <div className={styles.ocrLaser} aria-hidden="true" />
              <FaFilePdf size={20} aria-hidden="true" />
              <span className={styles.docName}>Supplier bill.pdf</span>
              <span className={styles.docSub}>Matches PO #4492</span>
            </div>
            <div className={styles.flowArrowWrap} aria-hidden="true">
              <FaArrowRight size={14} className={styles.midArrow} />
            </div>
            <dl className={styles.kvList}>
              {[
                { k: "Supplier", v: "PT Sinar Logistik", accent: false },
                { k: "Bill number", v: "INV-2027-084", accent: false },
                { k: "Total amount", v: "Rp 18.450.000", accent: true },
                { k: "Due date", v: "30 days", accent: false },
              ].map((row, idx) => (
                <div key={row.k} className={styles.ocrRowPulse} style={{ animationDelay: `${idx * 0.4}s` }}>
                  <dt>{row.k}</dt>
                  <dd className={row.accent ? styles.accentVal : undefined}>{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      );
    }
    if (index === 1) {
      return (
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Approvals without chasing group chats</span>
            <span className={styles.tagNeutral}>3-step sign-off</span>
          </div>
          <div className={styles.chain}>
            {[
              { lvl: "Step 1", role: "Operations manager", note: "Checks delivery & PO", cls: styles.chainLoop1 },
              { lvl: "Step 2", role: "Finance head", note: "Verifies tax & budget", cls: styles.chainLoop2 },
              { lvl: "Step 3", role: "Director", note: "Final release to pay", cls: styles.chainLoop3 },
            ].map((s) => (
              <div key={s.lvl} className={`${styles.chainRow} ${s.cls}`.trim()}>
                <span className={styles.chainLvl}>{s.lvl}</span>
                <div className={styles.chainMeta}>
                  <strong>{s.role}</strong>
                  <small>{s.note}</small>
                </div>
                <span className={styles.chainStatusPill}>
                  <FaCheck size={11} aria-hidden="true" />
                  <span>Approved</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (index === 2) {
      return (
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Pay approved bills in one click</span>
            <span className={styles.tagOk}>Ready to send</span>
          </div>
          <div className={styles.splitDemo}>
            <div className={styles.demoPane}>
              <span className={styles.miniPaneLabel}>1 · Finance approves batch</span>
              <div className={styles.miniWhiteBox}>
                <span className={styles.miniMuted}>3 verified bills</span>
                <strong className={styles.miniBigNum}>Rp 64.200.000</strong>
                <span className={styles.tapBtnCobalt}>
                  <span className={styles.tapTxtIdle}>Send payments</span>
                  <span className={styles.tapTxtDone}>
                    <FaCheck size={11} aria-hidden="true" /> Sent to bank
                  </span>
                </span>
              </div>
            </div>
            <div className={styles.flowArrowWrap} aria-hidden="true">
              <FaArrowRight size={14} className={styles.midArrow} />
            </div>
            <div className={styles.demoPane}>
              <span className={styles.miniPaneLabel}>2 · Vendors paid &amp; logged</span>
              <div className={styles.paidList}>
                {[
                  { name: "PT Sinar Logistik", amt: "Rp 18.450.000" },
                  { name: "PT Bina Karya", amt: "Rp 31.200.000" },
                  { name: "CV Mandiri Jaya", amt: "Rp 14.550.000" },
                ].map((v, idx) => (
                  <div key={v.name} className={styles.paidItem} style={{ animationDelay: `${idx * 0.2}s` }}>
                    <span>{v.name}</span>
                    <strong>{v.amt}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className={styles.card}>
        <div className={styles.bar}>
          <span className={styles.barTitle}>Every approval saved for your records</span>
          <FaShieldAlt size={16} className={styles.barIcon} aria-hidden="true" />
        </div>
        <div className={styles.auditList}>
          {[
            { t: "09:14", m: "Supplier bill uploaded & read automatically", u: "Admin" },
            { t: "09:18", m: "Price matched with PO #4492", u: "Operations" },
            { t: "09:42", m: "Payment scheduled — full log saved", u: "Finance" },
          ].map((row, idx) => (
            <div key={row.t} className={styles.auditPulseRow} style={{ animationDelay: `${idx * 1.1}s` }}>
              <strong>{row.t}</strong>
              <span>{row.m}</span>
              <span>{row.u}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (kind === "web") {
    if (index === 0) {
      return (
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Opens fast on any phone</span>
            <span className={styles.tagOk}>Mobile speed test</span>
          </div>

          <div className={styles.raceBox}>
            <div className={styles.raceRow}>
              <div className={styles.raceMeta}>
                <strong>Your new website</strong>
                <span className={styles.raceFastVal}>Under 1 sec · Opens right away</span>
              </div>
              <div className={styles.raceTrack}>
                <span className={styles.raceBarFast} />
              </div>
            </div>

            <div className={styles.raceRow}>
              <div className={styles.raceMeta}>
                <span>Slow template website</span>
                <span className={styles.raceSlowVal}>4+ sec · Visitors leave</span>
              </div>
              <div className={styles.raceTrack}>
                <span className={styles.raceBarSlow} />
              </div>
            </div>
          </div>

          <dl className={styles.scoreGrid}>
            {[
              { label: "Page load", val: "< 1s" },
              { label: "Phone friendly", val: "Yes" },
              { label: "Google ready", val: "Yes" },
              { label: "You own it", val: "100%" },
            ].map((m, idx) => (
              <div
                key={m.label}
                className={`${styles.scoreCell} ${styles.staggerRow}`.trim()}
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <dd>{m.val}</dd>
                <dt>{m.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      );
    }
    if (index === 1) {
      return (
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Update your site — no developer needed</span>
            <span className={styles.tagOk}>Live in seconds</span>
          </div>

          <div className={styles.editorDemo}>
            <div className={styles.editorPane}>
              <span className={styles.miniPaneLabel}>Your team edits</span>
              <div className={styles.fakeInput}>
                <span className={styles.fakeInputLabel}>Headline</span>
                <span className={styles.typedSwap}>
                  <span className={styles.typedOld}>2025 Company Profile</span>
                  <span className={styles.typedNew}>New 2027 B2B Catalog</span>
                </span>
              </div>
              <div className={styles.fakePublishBtn}>
                <span className={styles.pubIdle}>Publish change</span>
                <span className={styles.pubDone}>
                  <FaCheck size={11} aria-hidden="true" /> Published
                </span>
              </div>
            </div>

            <div className={styles.flowArrowWrap} aria-hidden="true">
              <FaArrowRight size={14} className={styles.midArrow} />
            </div>

            <div className={styles.liveSitePane}>
              <span className={styles.miniPaneLabel}>Your live website</span>
              <div className={styles.liveBrowser}>
                <div className={styles.liveUrlBar}>yourcompany.com</div>
                <strong className={styles.liveHeadlineSwap}>
                  <span className={styles.typedOld}>2025 Company Profile</span>
                  <span className={styles.typedNew}>New 2027 B2B Catalog</span>
                </strong>
                <span className={styles.liveStatusLine}>
                  <FaCheck size={11} aria-hidden="true" /> Updated on desktop &amp; phone
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    if (index === 2) {
      return (
        <div className={styles.card}>
          <div className={styles.bar}>
            <span className={styles.barTitle}>Ready to be found on Google</span>
            <FaGlobe size={16} className={styles.barIcon} aria-hidden="true" />
          </div>
          <div className={styles.splitDemo}>
            <div className={styles.demoPane}>
              <span className={styles.miniPaneLabel}>1 · Built into every page</span>
              <ul className={styles.seoCheckStack}>
                {["Clear page titles", "Service descriptions", "Common buyer Q&A", "Fast phone layout"].map((t, i) => (
                  <li key={t} className={styles.seoCheckItem} style={{ animationDelay: `${i * 0.45}s` }}>
                    <FaCheck size={11} aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.flowArrowWrap} aria-hidden="true">
              <FaArrowRight size={14} className={styles.midArrow} />
            </div>
            <div className={styles.demoPane}>
              <span className={styles.miniPaneLabel}>2 · What buyers see on Google</span>
              <div className={styles.serpPreview}>
                <span className={styles.serpUrl}>yourcompany.com › Services</span>
                <strong>Fast B2B Websites &amp; Automation</strong>
                <p>Help buyers find your company, see what you do, and message your team on WhatsApp.</p>
                <div className={styles.serpSubLinks}>
                  <span>Pricing</span>
                  <span>FAQ</span>
                  <span>Contact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className={styles.card}>
        <div className={styles.bar}>
          <span className={styles.barTitle}>Know which page brings WhatsApp leads</span>
          <FaWhatsapp size={16} className={styles.barIcon} aria-hidden="true" />
        </div>

        <div className={styles.waLeadDemo}>
          <div className={styles.waSitePane}>
            <span className={styles.miniPaneLabel}>1 · Buyer visits your page</span>
            <div className={styles.waMiniPage}>
              <span className={styles.waSearchRef}>From Google search</span>
              <strong>Website &amp; SEO Services</strong>
              <span className={styles.waMiniBtn}>
                <FaWhatsapp size={12} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </span>
            </div>
          </div>

          <div className={styles.flowArrowWrap} aria-hidden="true">
            <FaArrowRight size={14} className={styles.midArrow} />
          </div>

          <div className={styles.waInboxPane}>
            <span className={styles.miniPaneLabel}>2 · Opens in your sales WhatsApp</span>
            <div className={styles.waPhoneBubble}>
              <p>
                &ldquo;Hi, I saw your <strong>Website &amp; SEO</strong> page on Google and want to ask for a quote.&rdquo;
              </p>
              <span className={styles.waSourceTag}>
                <FaCheck size={11} aria-hidden="true" /> Source saved automatically
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Commerce mockups (ALL 4 upgraded to rich moving mini-demos)
  if (index === 0) {
    return (
      <div className={styles.card}>
        <div className={styles.bar}>
          <span className={styles.barTitle}>Customers find products in seconds</span>
          <FaSearch size={16} className={styles.barIcon} aria-hidden="true" />
        </div>
        <div className={styles.filterRow}>
          <span className={styles.filterCycle1}>All products</span>
          <span className={styles.filterCycle2}>In stock</span>
          <span className={styles.filterCycle3}>Wholesale</span>
        </div>
        <div className={styles.productMiniGrid}>
          {[
            { name: "Wholesale Pack A", price: "Rp 900.000", stock: "Ready · 42 left", tag: "Wholesale", cls: styles.skuMatchA },
            { name: "Distributor Case B", price: "Rp 2.450.000", stock: "Ready · 18 left", tag: "Wholesale", cls: styles.skuMatchB },
            { name: "Spare Parts Kit", price: "Rp 680.000", stock: "In stock · 14 left", tag: "Retail", cls: styles.skuMatchC },
          ].map((item) => (
            <div key={item.name} className={`${styles.productMiniCard} ${item.cls}`.trim()}>
              <div className={styles.skuTop}>
                <strong>{item.name}</strong>
                <span className={styles.skuTag}>{item.tag}</span>
              </div>
              <div className={styles.skuBot}>
                <b>{item.price}</b>
                <span>{item.stock}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={styles.card}>
        <div className={styles.bar}>
          <span className={styles.barTitle}>One store, 3 views for your buyers &amp; team</span>
          <span className={styles.tagNeutral}>Auto-switches</span>
        </div>
        <div className={styles.roleTabsDemo}>
          <span className={styles.roleTab1}>Walk-in buyer</span>
          <span className={styles.roleTab2}>Reseller / Agent</span>
          <span className={styles.roleTab3}>Your staff</span>
        </div>
        <div className={styles.roleWindow}>
          <div className={`${styles.roleFace} ${styles.roleFace1}`.trim()}>
            <div className={styles.roleHead}>
              <strong>Wholesale Pack A</strong>
              <span className={styles.roleBadge}>Retail view</span>
            </div>
            <div className={styles.rolePriceRow}>
              <span>Standard price</span>
              <b>Rp 900.000</b>
            </div>
            <span className={styles.roleFoot}>Quick mobile checkout with QRIS or bank transfer</span>
          </div>
          <div className={`${styles.roleFace} ${styles.roleFace2}`.trim()}>
            <div className={styles.roleHead}>
              <strong>Wholesale Pack A</strong>
              <span className={styles.roleBadge}>Agent view</span>
            </div>
            <div className={styles.rolePriceRow}>
              <span>Tiered wholesale price</span>
              <b>Rp 680.000</b>
            </div>
            <span className={styles.roleFoot}>Minimum 10 units · Repeat bulk order in one click</span>
          </div>
          <div className={`${styles.roleFace} ${styles.roleFace3}`.trim()}>
            <div className={styles.roleHead}>
              <strong>Wholesale Pack A</strong>
              <span className={styles.roleBadgeOk}>Staff view</span>
            </div>
            <div className={styles.rolePriceRow}>
              <span>Stock on hand</span>
              <b>42 units</b>
            </div>
            <span className={styles.roleFoot}>3 orders awaiting packing · Live payout status</span>
          </div>
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className={styles.card}>
        <div className={styles.bar}>
          <span className={styles.barTitle}>Simple checkout on any phone</span>
          <FaShoppingBag size={16} className={styles.barIcon} aria-hidden="true" />
        </div>
        <div className={styles.splitDemo}>
          <div className={styles.demoPane}>
            <span className={styles.miniPaneLabel}>1 · Buyer pays on phone</span>
            <div className={styles.miniWhiteBox}>
              <span className={styles.miniMuted}>Wholesale Pack A × 4</span>
              <strong className={styles.miniBigNum}>Rp 3.720.000</strong>
              <span className={styles.tapBtnCobalt}>
                <span className={styles.tapTxtIdle}>Pay with QRIS</span>
                <span className={styles.tapTxtDone}>
                  <FaCheck size={11} aria-hidden="true" /> Paid
                </span>
              </span>
            </div>
          </div>
          <div className={styles.flowArrowWrap} aria-hidden="true">
            <FaArrowRight size={14} className={styles.midArrow} />
          </div>
          <div className={styles.demoPane}>
            <span className={styles.miniPaneLabel}>2 · Confirmed &amp; alerted</span>
            <div className={styles.paidReceiptCard}>
              <div className={styles.paidReceiptHead}>
                <strong>Order #9041</strong>
                <span className={styles.paidPill}>PAID</span>
              </div>
              <span className={styles.paidReceiptLine}>
                <FaCheck size={11} aria-hidden="true" /> 4 units reserved in stock
              </span>
              <span className={styles.paidReceiptLine}>
                <FaCheck size={11} aria-hidden="true" /> Sent to sales WhatsApp
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.card}>
      <div className={styles.bar}>
        <span className={styles.barTitle}>See where orders finish or drop off</span>
        <span className={styles.tagNeutral}>
          <FaChartLine size={12} aria-hidden="true" /> Sample view
        </span>
      </div>

      {/* Rich KPI + Animated Funnel Dashboard */}
      <div className={styles.kpiMiniGrid}>
        <div className={styles.kpiMiniCard}>
          <span>Store visits</span>
          <strong>4,820</strong>
        </div>
        <div className={styles.kpiMiniCard}>
          <span>Order rate</span>
          <strong className={styles.accentTxt}>10.1%</strong>
        </div>
        <div className={styles.kpiMiniCard}>
          <span>Paid orders</span>
          <strong>486</strong>
        </div>
      </div>

      <div className={styles.funnelBars}>
        {[
          { step: "Viewed products", count: "4,820", pct: "100%", w: 1, cls: styles.funnelPulse1 },
          { step: "Started checkout", count: "1,190", pct: "24.7%", w: 0.56, cls: styles.funnelPulse2 },
          { step: "Completed orders", count: "486", pct: "10.1%", w: 0.34, cls: styles.funnelPulse3 },
        ].map((row) => (
          <div key={row.step} className={styles.funnelBarRow}>
            <div className={styles.funnelBarHead}>
              <span>{row.step}</span>
              <strong>
                {row.count} <small>{row.pct}</small>
              </strong>
            </div>
            <div className={styles.funnelBarTrack}>
              <span
                className={`${styles.funnelBarFill} ${row.cls}`.trim()}
                style={{ ["--bar-target" as string]: row.w }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.insightBar}>
        <FaCheck size={12} aria-hidden="true" />
        <span>Google search drives 62% of completed orders</span>
      </div>
    </div>
  );
}

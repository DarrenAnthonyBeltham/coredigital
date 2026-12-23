import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE_URL = process.env.TEST_BASE_URL || "http://127.0.0.1:3097";

test("next.config.ts defines required legacy redirects and security headers", () => {
  const configSource = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
  const expectedRedirects = [
    ["/work", "/works"],
    ["/en", "/"],
    ["/en/:path*", "/:path*"],
    ["/id", "/"],
    ["/id/:path*", "/:path*"],
    ["/jasa-pembuatan-website-jakarta", "/web-development-jakarta"],
    ["/jasa-pembuatan-aplikasi-web", "/web-app-development"],
    ["/jasa-otomasi-ai-bisnis", "/ai-automation-services"],
    [
      "/insights/otomasi-input-invoice-approval-ai-ocr",
      "/insights/invoice-ocr-approval-automation",
    ],
  ];

  for (const [source, destination] of expectedRedirects) {
    assert.ok(
      configSource.includes(`source: "${source}"`) &&
        configSource.includes(`destination: "${destination}"`),
      `Missing redirect rule ${source} -> ${destination}`
    );
  }

  for (const header of [
    "Content-Security-Policy",
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Permissions-Policy",
  ]) {
    assert.ok(configSource.includes(header), `Missing security header ${header}`);
  }
});

test("honeypot fields are present in Contact, ScopeBuilder, and AuditCTA", () => {
  for (const file of [
    "src/components/Contact.tsx",
    "src/components/ScopeBuilder.tsx",
    "src/components/AuditCTA.tsx",
  ]) {
    const source = fs.readFileSync(path.join(ROOT, file), "utf8");
    assert.ok(source.includes('name="website_hp"'), `${file} is missing website_hp input`);
    assert.ok(source.includes("website_hp:"), `${file} does not submit website_hp field`);
  }
});

test("public/logo-512.png exists and is non-empty PNG", () => {
  const logoPath = path.join(ROOT, "public", "logo-512.png");
  const buf = fs.readFileSync(logoPath);
  assert.ok(buf.length > 1000, "logo-512.png looks too small");
  assert.deepEqual(
    [...buf.subarray(0, 8)],
    [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
    "logo-512.png is not a valid PNG"
  );
});

const liveTestsEnabled = process.env.RUN_LIVE_TESTS === "1";

test(
  "live /api/lead validation, origin check, honeypot, and success response",
  { skip: !liveTestsEnabled },
  async () => {
    // Reject wrong content type
    const wrongType = await fetch(`${BASE_URL}/api/lead`, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: "hello",
    });
    assert.equal(wrongType.status, 415);

    // Reject cross-origin requests
    const badOrigin = await fetch(`${BASE_URL}/api/lead`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://evil.example",
      },
      body: JSON.stringify({ name: "Test", email: "test@example.com" }),
    });
    assert.equal(badOrigin.status, 403);

    // Reject invalid email
    const badEmail = await fetch(`${BASE_URL}/api/lead`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Test", email: "not-an-email" }),
    });
    assert.equal(badEmail.status, 400);

    // Silently accept honeypot hit
    const hp = await fetch(`${BASE_URL}/api/lead`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Bot",
        email: "bot@example.com",
        website_hp: "http://spam.example",
      }),
    });
    assert.equal(hp.status, 200);
    const hpJson = await hp.json();
    assert.equal(hpJson.ok, true);

    // Accept valid lead
    const okRes = await fetch(`${BASE_URL}/api/lead`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "contact_form",
        name: "Smoke Test",
        email: "smoke@example.com",
        service: "Web Platform",
        message: "Testing lead endpoint.",
      }),
    });
    assert.equal(okRes.status, 200);
    const okJson = await okRes.json();
    assert.equal(okJson.ok, true);
    assert.ok(String(okJson.whatsappUrl || "").startsWith("https://wa.me/"));
  }
);

test(
  "live redirects return permanent redirect status codes",
  { skip: !liveTestsEnabled },
  async () => {
    const cases = [
      ["/work", "/works"],
      ["/id", "/"],
      ["/en/services", "/services"],
      ["/jasa-pembuatan-website-jakarta", "/web-development-jakarta"],
    ];

    for (const [from, to] of cases) {
      const res = await fetch(`${BASE_URL}${from}`, { redirect: "manual" });
      assert.ok(
        res.status === 301 || res.status === 308,
        `${from} expected 301/308, got ${res.status}`
      );
      const location = res.headers.get("location") || "";
      assert.ok(
        location === to || location.endsWith(to),
        `${from} expected Location ending in ${to}, got ${location}`
      );
    }
  }
);

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import projects from "../src/data/projectsData.js";
import {
  professionalExperience,
  communityContributions,
} from "../src/data/experienceData.js";
import { patentApplication } from "../src/data/researchData.js";
import {
  featuredAwards,
  leadershipMemberships,
  communityAndPublications,
  hackathonParticipations,
  certifications,
} from "../src/data/achievementData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

test("all 8 projects are present in priority order with SecureTrail first", () => {
  assert.equal(projects.length, 8);
  assert.deepEqual(
    projects.map((p) => p.slug),
    [
      "securetrail",
      "kareem-bhai-veetu-biryani",
      "oceanai",
      "zyra-academy",
      "mazhai-thuli",
      "avis-saloon",
      "ur-salon",
      "affordshop",
    ]
  );

  const afford = projects.find((p) => p.slug === "affordshop");
  assert.notEqual(afford.badge, "Production Ready");
  assert.equal(afford.live, "");
});

test("no founder, CEO, or exposed personal phone/email strings remain in source or public assets", () => {
  const files = walkFiles(rootDir).filter((f) =>
    /\.(js|jsx|html|css|md|json|xml|txt)$/i.test(f) && !f.endsWith("portfolio.test.js") && !f.endsWith("package-lock.json")
  );

  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    assert.equal(
      /\b(founder|co-founder|ceo)\b/i.test(content),
      false,
      `Found prohibited founder/CEO term in ${file}`
    );
    assert.equal(
      /91767|deepakv30082006@gmail\.com/i.test(content),
      false,
      `Found prohibited personal phone/email in ${file}`
    );
  }
});

test("Zyra Academy role is Technical Lead (2025 – Present)", () => {
  const zyraExp = professionalExperience.find((e) => e.organization === "Zyra Academy");
  assert.ok(zyraExp);
  assert.equal(zyraExp.role, "Technical Lead");
  assert.equal(zyraExp.duration, "2025 – Present");

  const zyraProj = projects.find((p) => p.slug === "zyra-academy");
  assert.ok(zyraProj);
  assert.equal(zyraProj.badge, "Technical Lead");
  assert.ok(communityContributions.length >= 3);
});

test("patent research metadata matches verified publication record", () => {
  assert.equal(patentApplication.role, "Co-Inventor");
  assert.equal(patentApplication.applicationNumber, "202641077732");
  assert.equal(patentApplication.publicationNumber, "28/2026");
  assert.equal(patentApplication.filingDate, "24 June 2026");
  assert.equal(patentApplication.publicationDate, "10 July 2026");
  assert.equal(patentApplication.applicant, "Sri Sai Ram Engineering College (Autonomous)");
  assert.equal(patentApplication.status, "Published Patent Application — Awaiting Examination");
  assert.equal(patentApplication.verificationUrl, "https://iprsearch.ipindia.gov.in/");
  assert.deepEqual(patentApplication.ipcClassifications, [
    "G06Q 10/06",
    "G06Q 10/00",
    "G06Q 10/10",
    "G16H 40/20",
    "G06N 5/04",
  ]);
});

test("all achievements, memberships, hackathons, and certifications are preserved", () => {
  assert.ok(featuredAwards.length >= 4);
  assert.ok(leadershipMemberships.length >= 3);
  assert.ok(communityAndPublications.length >= 4);
  assert.equal(hackathonParticipations.length, 4);
  assert.ok(certifications.length >= 4);
});

test("all referenced public images and SEO assets exist", () => {
  const requiredPublicFiles = [
    "profile.webp",
    "favicon.svg",
    "apple-touch-icon.png",
    "og-image.png",
    "robots.txt",
    "sitemap.xml",
  ];
  for (const rel of requiredPublicFiles) {
    assert.equal(
      fs.existsSync(path.join(rootDir, "public", rel)),
      true,
      `Missing public/${rel}`
    );
  }

  for (const p of projects) {
    if (p.image) {
      const cleanRel = p.image.replace(/^\//, "");
      assert.equal(
        fs.existsSync(path.join(rootDir, "public", cleanRel)),
        true,
        `Missing project image public/${cleanRel}`
      );
    }
    for (const key of ["github", "npm", "live"]) {
      if (p[key]) {
        assert.match(p[key], /^https:\/\//);
      }
    }
  }
});

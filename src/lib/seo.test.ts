import assert from "node:assert/strict";
import { test } from "node:test";
import { contactContent } from "@/data/contact";
import { getProjectBySlug, getVisibleProjectsBySection } from "@/data/projects";
import { siteMeta } from "@/data/site";
import {
  aboutProfileJsonLd,
  articleJsonLd,
  breadcrumbJsonLd,
  personJsonLd,
  projectCreativeWorkJsonLd,
  projectMetadataDescription,
  websiteJsonLd
} from "./seo";

test("person and website JSON-LD entities use stable linked identifiers", () => {
  const person = personJsonLd();
  const website = websiteJsonLd();

  assert.equal(person["@id"], `${siteMeta.url}/#person`);
  assert.equal(website["@id"], `${siteMeta.url}/#website`);
  assert.deepEqual(website.publisher, { "@id": person["@id"] });
  assert.deepEqual(person.mainEntityOfPage, { "@id": website["@id"] });
  assert.equal(person.email, contactContent.primaryCta.href.replace(/^mailto:/, ""));
  assert.equal(person["@type"], "Person");
  assert.equal(website["@type"], "WebSite");
});

test("About profile links both public names and the official portrait to the same Person", () => {
  const person = personJsonLd();
  const profile = aboutProfileJsonLd("About the portfolio owner.");

  assert.equal(profile["@type"], "ProfilePage");
  assert.equal(profile.url, `${siteMeta.url}/about`);
  assert.equal(profile.mainEntity["@id"], person["@id"]);
  assert.equal(profile.mainEntity.name, "Arindam Shiva Tripathi");
  assert.equal(profile.mainEntity.alternateName, "Arindam Tripathi");
  assert.equal(profile.mainEntity.image, `${siteMeta.url}/images/about/capitol-main-portrait.jpg`);
  assert.deepEqual(profile.mainEntity.sameAs, siteMeta.sameAs);
});

test("breadcrumb lists and entries receive page-stable identifiers", () => {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: "Piano Pal", path: "/work/piano-pal" }
  ]);

  assert.equal(breadcrumb["@id"], `${siteMeta.url}/work/piano-pal#breadcrumb`);
  assert.deepEqual(
    breadcrumb.itemListElement.map((item) => item["@id"]),
    [
      `${siteMeta.url}/work/piano-pal#breadcrumb-item-1`,
      `${siteMeta.url}/work/piano-pal#breadcrumb-item-2`,
      `${siteMeta.url}/work/piano-pal#breadcrumb-item-3`
    ]
  );
  assert.equal(breadcrumb.itemListElement[2].item, `${siteMeta.url}/work/piano-pal`);
});

test("project CreativeWork schema links Ari and includes published team and event details", () => {
  const pianoPal = getProjectBySlug("piano-pal");
  assert.ok(pianoPal);
  const schema = projectCreativeWorkJsonLd(pianoPal);
  const contributors = schema.contributor as { "@id"?: string; name?: string }[];

  assert.equal(schema["@type"], "CreativeWork");
  assert.equal(schema["@id"], `${siteMeta.url}/work/piano-pal#creative-work`);
  assert.equal(schema.url, `${siteMeta.url}/work/piano-pal`);
  assert.equal(schema.name, pianoPal.title);
  assert.equal(schema.description, "An AR piano teacher on XREAL Aura glasses that turns a real keyboard into the lesson.");
  assert.equal(schema.temporalCoverage, pianoPal.meta.dateRange);
  assert.ok(contributors.some((contributor) => contributor["@id"] === `${siteMeta.url}/#person`));
  assert.ok(contributors.some((contributor) => contributor.name === "Jordan Muniz"));
  assert.ok(contributors.some((contributor) => contributor.name === "Canady Mitchem"));
  assert.ok(contributors.some((contributor) => contributor.name === "Nehemiah Oginni"));
  assert.equal(contributors.some((contributor) => contributor.name === "Arindam Tripathi"), false);
  assert.deepEqual(schema.about, {
    "@type": "Event",
    "@id": `${siteMeta.url}/work/piano-pal#event`,
    name: "Immerse the Bay 2026, Stanford",
    startDate: "2026-11-13",
    endDate: "2026-11-15",
    location: { "@type": "Place", "@id": `${siteMeta.url}/work/piano-pal#event-location`, name: "Stanford, CA" }
  });
  assert.equal("award" in schema, false);
});

test("non-event project schema omits event and retains the linked contributor", () => {
  const daybook = getProjectBySlug("daybook");
  assert.ok(daybook);
  const schema = projectCreativeWorkJsonLd(daybook);

  assert.equal(schema["@id"], `${siteMeta.url}/work/daybook#creative-work`);
  assert.equal(schema.temporalCoverage, daybook.meta.dateRange);
  assert.deepEqual(schema.contributor, [{ "@id": `${siteMeta.url}/#person` }]);
  assert.equal("about" in schema, false);
});

test("public case study descriptions use concise copy from the project registry", () => {
  for (const project of [...getVisibleProjectsBySection("work"), ...getVisibleProjectsBySection("experiments")]) {
    const description = projectMetadataDescription(project);
    assert.ok(description.length > 0 && description.length <= 155, project.slug);
    assert.equal(projectCreativeWorkJsonLd(project).description, description);
    if (project.summary.length <= 155) {
      assert.equal(description, project.summary);
    } else if (project.oneLiner.length <= 155) {
      assert.equal(description, project.oneLiner);
    } else {
      assert.ok(project.oneLiner.startsWith(description.slice(0, -1)), project.slug);
    }
  }
});

test("article schema uses the published month and linked author and website", () => {
  const article = articleJsonLd({
    title: "Two Days at Android Dev Summit 2026",
    description: "A write-up of the summit.",
    path: "/writing/android-dev-summit-2026",
    publishedDate: "2026-11"
  });

  assert.equal(article["@type"], "Article");
  assert.equal(article["@id"], `${siteMeta.url}/writing/android-dev-summit-2026#article`);
  assert.equal(article.datePublished, "2026-11");
  assert.deepEqual(article.author, { "@id": `${siteMeta.url}/#person` });
  assert.deepEqual(article.publisher, { "@id": `${siteMeta.url}/#person` });
  assert.deepEqual(article.isPartOf, { "@id": `${siteMeta.url}/#website` });
});

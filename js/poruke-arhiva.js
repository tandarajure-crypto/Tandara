(()=>{"use strict";const root=document.querySelector("[data-message-archive]");if(!root)return;const lang=document.documentElement.lang;const t=JSON.parse(document.getElementById("message-labels").textContent);const pick=v=>typeof v==="string"?v:v?.[lang]||v?.hr||"";const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e};function card(x,level="h3"){const birthday=x.category==="birthday";
const a=el(birthday?"details":"article");
a.className="message-entry";
a.append(el(birthday?"summary":level,pick(x.title)));if(x.publishedAt){const d=el("time",new Intl.DateTimeFormat(lang,{dateStyle:"long",timeZone:"Europe/Zagreb"}).format(new Date(x.publishedAt)));d.dateTime=x.publishedAt;a.append(d)}if(x.permanent)a.append(el("p",t.permanent));const src=pick(x.image);if(src){const u=new URL(src,location.href);if(u.protocol==="https:"&&u.hostname==="tandarajure-crypto.github.io"){const link=el("a");link.href=u.href;link.target="_blank";link.rel="noopener";const img=el("img");img.src=u.href;img.alt=pick(x.imageAlt)||pick(x.title);img.loading="lazy";link.append(img);a.append(link)}}if(pick(x.message)){const body=el("p",pick(x.message));body.style.whiteSpace="pre-line";a.append(body)}if(x.author)a.append(el("p",x.author));return a}
fetch("poruke-arhiva.json", {cache: "no-store"})
  .then(response => {
    if (!response.ok) throw Error();
    return response.json();
  })
  .then(data => {
    const now = Date.now();
    const current = document.getElementById("current-messages");
    const archive = document.getElementById("past-messages");
    const upcoming = document.getElementById("upcoming-messages");
    const birthdayList = document.querySelector("#section-category-birthday > details");
    if (birthdayList) {
      birthdayList.addEventListener("toggle", () => {
        if (!birthdayList.open) {
          birthdayList.querySelectorAll("details[open]").forEach(card => { card.open = false; });
        }
      });
      const link = document.querySelector('a[href="#section-category-birthday"]');
      if (link) link.addEventListener("click", () => { birthdayList.open = true; });
    }
    const holidays = [];
    const sections = new Map();
    for (const category of ["national", "birthday"]) {
      const section = document.getElementById("category-" + category);
      if (section) {
        section.replaceChildren();
        sections.set(category, section);
      }
    }
    current.replaceChildren();
    archive.replaceChildren();
    const years = new Map();
    const yearFormat = new Intl.DateTimeFormat("en", {year: "numeric", timeZone: "Europe/Zagreb"});
    const entries = data.entries.slice().sort((a, b) =>
      Number(!!b.permanent) - Number(!!a.permanent) ||
      (b.publishedAt || "").localeCompare(a.publishedAt || "")
    );
    for (const entry of entries) {
      if (entry.publishedAt && Date.parse(entry.publishedAt) > now) {
        if (entry.category === "religious") holidays.push(entry);
        continue;
      }
      if (entry.permanent || !entry.validUntil || Date.parse(entry.validUntil) > now) {
        (sections.get(entry.category) || current).append(card(entry));
        continue;
      }
      const year = entry.publishedAt ? yearFormat.format(new Date(entry.publishedAt)) : t.unknown;
      if (!years.has(year)) years.set(year, new Map());
      const categories = years.get(year);
      const category = entry.category || "announcement";
      if (!categories.has(category)) categories.set(category, []);
      categories.get(category).push(entry);
    }
    if (upcoming) {
      upcoming.replaceChildren();
      holidays.sort((a, b) => Date.parse(a.publishedAt) - Date.parse(b.publishedAt));
      for (const holiday of holidays) upcoming.append(card(holiday));
      for (const id of ["section-upcoming", "upcoming-link"]) {
        const element = document.getElementById(id);
        element.hidden = !holidays.length;
        if (element.hidden) element.style.display = "none";
        else element.style.removeProperty("display");
      }
    }
    for (const section of sections.values()) {
      if (!section.childElementCount) section.append(el("p", t.empty));
    }
    if (!current.childElementCount) current.append(el("p", t.empty));
    if (!years.size) archive.append(el("p", t.empty));
    for (const [year, categories] of years) {
      const group = el("details");
      group.append(el("summary", year));
      for (const [category, items] of categories) {
        const heading = t.categories[category];
        if (heading) group.append(el("h3", heading));
        for (const item of items) group.append(card(item, heading ? "h4" : "h3"));
      }
      archive.append(group);
    }
  })
  .catch(() => {
    root.querySelectorAll("[data-message-list]").forEach(e => e.textContent = t.error);
  });
})();

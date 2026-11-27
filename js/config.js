/* ==========================================================================
   JUJUTSU KAISEN VERSE: configuration
   Everything the shared engine needs to know about this universe. Records
   live in js/data/*.js. Spoiler line: the anime (Season 1, Jujutsu Kaisen 0
   and Season 2, ending with the Shibuya Incident, manga ch. 136). Anything
   later is marked sp:"m" (whole record) or with an "M" field (bioM,
   statusM, parentsM...) and stays sealed until the reader turns on manga
   spoilers.
   ========================================================================== */
window.V = window.V || {};
window.V.data = window.V.data || {};
window.V.config = (() => {
  const V = () => window.V;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (a) => (a || []).map(esc).join(" · ");

  return {
    site: {
      name: "Jujutsu Kaisen Verse", brand: "Jujutsu Kaisen", short: "JJK", storage: "jjkv",
      searchEmpty: "Try a name, grade, technique or group.",
      pagesDir: "html/",   /* every page except index.html lives in html/ (see V.href) */
      searchHint: "Search sorcerers, curses, techniques, domains…",
      mark: `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="bm" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff2e63"/><stop offset="1" stop-color="#5b1fa8"/></radialGradient></defs>
        <circle cx="20" cy="20" r="17" fill="none" stroke="url(#bm)" stroke-width="2.4"/><path d="M20 7c-4 6-9 8-9 14a9 9 0 0 0 18 0c0-6-5-8-9-14z" fill="url(#bm)" opacity=".9"/><circle cx="20" cy="22" r="3.4" fill="#0b0810"/></svg>`
    },
    spoiler: {
      full: "Manga", safe: "Anime", badge: "Manga spoiler", locked: "Manga spoiler", lockedName: "Sealed record",
      coverage: "Season 1, Jujutsu Kaisen 0 and Season 2, up to the end of the Shibuya Incident",
      toggle: "Manga spoilers",
      tip: "Off: only what the anime has shown (through the Shibuya Incident). On: everything up to the manga's final chapter.",
      onText: "Manga records and details after the Shibuya Incident are now visible.",
      offText: "Only anime events (through the Shibuya Incident) are shown."
    },
    fx: { kind: "wisps", colors: ["#ff2e63", "#8f5bff", "#5b1fa8", "#c2185b"] },
    sigil: { base: "#08060d" },

    types: {
      character: { data: "characters", label: "Character", plural: "Characters", color: "#a98bff", folders: ["characters"], emblem: "person" },
      spirit: { data: "spirits", label: "Cursed Spirit", plural: "Cursed Spirits", color: "#ff2e63", folders: ["spirits", "characters"], emblem: "curse" },
      technique: { data: "techniques", label: "Cursed Technique", plural: "Techniques", color: "#8f5bff", folders: ["techniques"], emblem: "technique" },
      domain: { data: "domains", label: "Domain Expansion", plural: "Domains", color: "#d81b60", folders: ["techniques", "backgrounds"], emblem: "domain" },
      object: { data: "objects", label: "Cursed Object", plural: "Cursed Objects", color: "#ff7043", folders: ["weapons"], emblem: "object" },
      tool: { data: "tools", label: "Cursed Tool", plural: "Cursed Tools", color: "#90a4ae", folders: ["weapons"], emblem: "tool" },
      org: { data: "orgs", label: "Organization", plural: "Clans & Organizations", color: "#d4a24a", folders: ["backgrounds"], emblem: "org" }
    },
    typeLabel: (e) => e.kind || null,
    subtitle: {
      technique: (e) => e.kind,
      domain: (e) => { const u = V().refs(e, "users").map((id) => V().get(id)).filter((x) => x && V().visible(x)); return u.length ? "Domain of " + u.map((x) => V().show.name(x)).join(", ") : "Domain Expansion"; }
    },

    /* Sorcerers, curses and cursed objects share one grading scale. */
    ranks: [
      { id: "special", label: "Special Grade", short: "SP", n: 7, color: "#ff2e63", note: "Beyond the grading scale. A handful of sorcerers, the strongest curses and objects such as Sukuna's fingers." },
      { id: "g1", label: "Grade 1", short: "1", n: 6, color: "#b04dff", note: "Elite sorcerers trusted with the most dangerous missions." },
      { id: "sg1", label: "Semi-Grade 1", short: "S1", n: 5, color: "#7e57ff", note: "Recommended for Grade 1, on probation." },
      { id: "g2", label: "Grade 2", short: "2", n: 4, color: "#4f7dff", note: "" },
      { id: "g3", label: "Grade 3", short: "3", n: 3, color: "#2fb5c8", note: "" },
      { id: "g4", label: "Grade 4", short: "4", n: 2, color: "#5fae6d", note: "The lowest grade." }
    ],

    relations: {
      family: { label: "Family", color: "#ffb74d" },
      spouse: { label: "Spouse", group: "Family", color: "#ffb74d", layer: false },
      vessel: { label: "Vessel", group: "Vessels & bodies", color: "#ff2e63" },
      mentor: { label: "Mentor", group: "Teachers & students", color: "#4dd0e1" },
      bond: { label: "Bond", group: "Friends & classmates", color: "#f48fb1" },
      ally: { label: "Ally", group: "Allies", color: "#66bb6a" },
      rival: { label: "Rival", group: "Rivals", color: "#ffa726" },
      enemy: { label: "Enemy", group: "Enemies & fatal clashes", color: "#ef5350" },
      member: { label: "Member", group: "Affiliations", color: "#7e8cff" },
      technique: { label: "Technique", group: "Techniques", color: "#a98bff" },
      domain: { label: "Domain", group: "Domain Expansions", color: "#d81b60" },
      tool: { label: "Tool", group: "Tools & cursed objects", color: "#90a4ae" }
    },
    /* Reference fields: records of `type` point at others through `field`.
       power:true lists them on the other record's Abilities tab. */
    refs: [
      { type: "technique", field: "users", t: "technique", here: "User", there: "Cursed technique", power: true, powerLabel: "Cursed techniques" },
      { type: "domain", field: "users", t: "domain", here: "User", there: "Domain Expansion", power: true, powerLabel: "Domain Expansion" },
      { type: "domain", field: "technique", t: "technique", here: "Built on", there: "Domain built on it" },
      { type: "tool", field: "users", t: "tool", here: "Wielder", there: "Cursed tool", power: true, powerLabel: "Cursed tools" },
      { type: "object", field: "users", t: "tool", here: "Bound to", there: "Cursed object", power: true, powerLabel: "Cursed objects" }
    ],
    labels: { window: "Jujutsu record", powers: "Techniques", forms: "Evolution", abilities: "Abilities & skills", effect: "Sure-hit effect", rankSort: "Grade (high first)" },

    /* Profile rows per type: [label, (record, helpers) => html]. */
    fields: {
      character: [
        ["Grade", (e, h) => h.rank(e)],
        ["Category", (e) => esc(e.kind)],
        ["Role", (e) => esc(e.role)],
        ["Affiliation", (e, h) => h.orgs(e)],
        ["Technique", (e, h) => h.users("technique", e.id)],
        ["Domain", (e, h) => h.users("domain", e.id)]
      ],
      spirit: [
        ["Grade", (e, h) => h.rank(e)],
        ["Born from", (e) => esc(e.origin)],
        ["Allegiance", (e, h) => h.orgs(e)],
        ["Technique", (e, h) => h.users("technique", e.id)],
        ["Domain", (e, h) => h.users("domain", e.id)]
      ],
      technique: [
        ["Category", (e) => esc(e.kind)],
        ["Users", (e, h) => h.refs(e, "users")],
        ["Known moves", (e) => list(e.moves)],
        ["Domain", (e, h) => h.users("domain", e.id, "technique")]
      ],
      domain: [
        ["User", (e, h) => h.refs(e, "users")],
        ["Built on", (e, h) => h.refs(e, "technique")],
        ["Barrier", (e) => esc(e.barrier)]
      ],
      object: [["Grade", (e, h) => h.rank(e)], ["Bound to", (e, h) => h.refs(e, "users")]],
      tool: [["Grade", (e, h) => h.rank(e)], ["Form", (e) => esc(e.form)], ["Wielders", (e, h) => h.refs(e, "users")]],
      org: [["Kind", (e) => esc(e.kind)], ["Based in", (e) => esc(e.base)], ["Led by", (e, h) => h.refs(e, "lead")], ["Known for", (e) => esc(e.known)]]
    },
    cardTags: (e) => {
      const out = [];
      if (e._type === "character" || e._type === "spirit") {
        const o = V().refs(e, "orgs").map((id) => V().get(id)).find((x) => x && V().visible(x));
        if (o) out.push([o.short || o.name, o.color]);
      }
      if (e._type === "technique" && e.moves) out.push([`${e.moves.length} moves`]);
      if (e._type === "domain" && e.barrier) out.push([e.barrier]);
      return out;
    },

    facets: {
      kind: { label: "Category", kind: "chips", get: (e) => e.kind },
      grade: { label: "Grade", kind: "chips", get: (e) => V().rankOf(e).id || "none",
        options: (list) => [...V().config.ranks.filter((r) => list.some((e) => V().visible(e) && V().rankOf(e).id === r.id)).map((r) => [r.id, r.label]),
          ...(list.some((e) => V().visible(e) && !V().rankOf(e).id) ? [["none", "Ungraded"]] : [])] },
      org: { label: "Affiliation", kind: "select", get: (e) => V().refs(e, "orgs"), label_of: (id) => V().show.name(V().get(id)),
        options: (list) => { const s = new Set(); list.filter((e) => V().visible(e)).forEach((e) => V().refs(e, "orgs").forEach((o) => V().visible(V().get(o)) && s.add(o))); return [...s].map((id) => [id, V().show.name(V().get(id))]).sort((a, b) => a[1].localeCompare(b[1])); } },
      status: { label: "Status", kind: "chips", get: (e) => V().show.status(e) },
      origin: { label: "Born from", kind: "select", get: (e) => e.origin },
      barrier: { label: "Barrier", kind: "chips", get: (e) => e.barrier }
    },

    archive: {
      tabs: {
        characters: { type: ["character", "spirit"], label: "All characters", title: "Character Archive", kicker: "Archive", unit: "characters",
          sub: "Every sorcerer, curse user, cursed womb and named curse. Click any card for the full profile.", facets: ["kind", "grade", "org", "status"], sorts: ["order", "name", "rank", "links"] },
        sorcerers: { type: "character", filter: (e) => e.kind === "Jujutsu Sorcerer", label: "Sorcerers", title: "Jujutsu Sorcerers", kicker: "The jujutsu world", unit: "sorcerers",
          sub: "Registered sorcerers of Tokyo and Kyoto Jujutsu High, the clans and the freelancers.", facets: ["grade", "org", "status"], sorts: ["rank", "order", "name", "links"] },
        curses: { type: "spirit", label: "Cursed Spirits", title: "Cursed Spirit Database", kicker: "Curses", unit: "cursed spirits",
          sub: "Curses are born from human negative emotion. The Disaster Curses embody fears of the earth, forests, sea and humanity itself.", facets: ["grade", "origin", "status"], sorts: ["rank", "order", "name"] },
        objects: { type: "object", label: "Cursed Objects", title: "Cursed Objects", kicker: "Sealed archive", unit: "cursed objects",
          sub: "Objects so steeped in cursed energy that they are graded like curses: Sukuna's fingers, the Prison Realm, the Death Painting Wombs.", facets: ["grade"], sorts: ["order", "name", "rank"] },
        tools: { type: "tool", label: "Cursed Tools", title: "Cursed Tools & Weapons", kicker: "Armoury", unit: "cursed tools",
          sub: "Weapons that hold cursed energy, letting even people without a technique hurt curses.", facets: ["grade"], sorts: ["order", "name", "rank"] },
        orgs: { type: "org", label: "Clans & Orgs", title: "Clans and Organizations", kicker: "Factions", unit: "groups",
          sub: "The schools, the three great families, the higher-ups and the factions working against them.", facets: ["kind"], sorts: ["order", "name", "links"] }
      }
    },

    roster: {
      type: ["character", "spirit", "object"],
      filter: (e) => !!e.rank,
      searchHint: "Name, school, technique…",
      spotlight: { ids: () => V().all.filter((e) => V().visible(e) && V().rankOf(e).id === "special").map((e) => e.id) },
      filters: [["cat", "Record type", (e) => V().config.types[e._type].label], ["org", "Affiliation", (e) => V().refs(e, "orgs")]],
      columns: [
        ["name", "Name", (e) => V().show.name(e)],
        ["rank", "Grade", (e, h) => { const r = V().rankOf(e); return `<span class="rank inline" style="--c:${r.color}">${esc(r.short)}</span> ${esc(r.label)}`; }, (e) => V().rankOf(e).n],
        ["kind", "Category", (e) => esc(e.kind || V().config.types[e._type].label), (e) => e.kind || ""],
        ["org", "Affiliation", (e, h) => h.orgs(e) || '<span class="soft">None</span>', (e) => V().refs(e, "orgs").join()],
        ["tech", "Technique", (e, h) => h.users("technique", e.id) || '<span class="soft">Not stated</span>', (e) => ""],
        ["status", "Status", (e) => esc(V().show.status(e)), (e) => V().show.status(e)]
      ],
      groups: () => V().ofType("org").filter((g) => g.kind === "School" || g.kind === "Curse faction")
    },

    explorer: {
      techniques: {
        type: "technique",
        facet: ["kind", "Category", (e) => e.kind],
        facetOrder: ["Innate technique", "Inherited technique", "Cursed energy technique", "Barrier technique", "Phenomenon"],
        tag: (e) => e.kind,
        pickTitle: "Pick a technique",
        detail: (e, h) => `<p>${esc(e.bio)}</p>
          ${e.moves && e.moves.length ? `<h4>Known moves</h4><div class="ability-list">${e.moves.map((m) => `<div class="ability"><b>${esc(m)}</b></div>`).join("")}</div>` : ""}
          <h4>Users</h4><div class="chip-row">${h.refs(e, "users") || '<span class="soft">No visible user</span>'}</div>
          ${h.users("domain", e.id, "technique") ? `<h4>Domain built on it</h4><div class="chip-row">${h.users("domain", e.id, "technique")}</div>` : ""}`,
        intro: () => `<p class="lead">A cursed technique is a formula carved into a sorcerer's body at birth. Cursed energy runs through it to produce the effect. Inherited techniques pass down the great clans, while cursed energy techniques and barrier techniques can be learned.</p>`
      },
      domains: {
        type: "domain",
        facet: ["barrier", "Barrier", (e) => e.barrier],
        tag: (e) => e.barrier ? `${e.barrier} domain` : "Domain Expansion",
        pickTitle: "Pick a domain",
        detail: (e, h) => `<h4>Sure-hit effect</h4><p>${esc(e.effect)}</p><p>${esc(e.bio)}</p>
          <div class="stat-table"><div class="k">User</div><div>${h.refs(e, "users")}</div><div class="k">Built on</div><div>${h.refs(e, "technique") || "Not stated"}</div><div class="k">First shown</div><div>${esc(e.first || "")}</div></div>`,
        intro: () => `<p class="lead">Domain Expansion builds the user's innate domain as a barrier around the target and grants every attack a sure hit. It is the pinnacle of jujutsu. Only another domain or a technique such as Simple Domain can resist one.</p>`
      }
    },

    tree: {
      groups: [
        { id: "zenin", name: "Zen'in clan", color: "#d4a24a", note: "One of the three great families. Toji left the clan and took the name Fushiguro, which his son Megumi carries.", members: ["naobito", "naoya", "toji", "megumi", "maki", "mai"] },
        { id: "itadori", name: "Itadori family", color: "#ff7043", note: "Yuji was raised by his grandfather Wasuke. What the anime leaves open about his parents is told in the manga.", members: ["wasuke", "jin", "yuji"], membersM: ["kaori", "pseudo-geto"] },
        { id: "wombs", name: "Death Painting brothers", color: "#e53950", note: "The Death Painting Wombs were born from a woman, curses and the experiments of Noritoshi Kamo, a name now known to belong to the sorcerer in Geto's body.", members: ["pseudo-geto", "choso", "eso", "kechizu"] }
      ]
    },

    network: { types: ["character", "spirit", "org"], start: "yuji" },

    timelineKinds: {
      event: { label: "Turning point", color: "#a98bff" },
      battle: { label: "Battle", color: "#ff7043" },
      death: { label: "Death", color: "#ef5350" },
      reveal: { label: "Revelation", color: "#4dd0e1" }
    },

    nav: [
      ["home", "index.html", "Home"],
      ["archive", "archive.html", "Archive"],
      ["roster", "grades.html", "Grades"],
      ["techniques", "techniques.html", "Techniques"],
      ["domains", "domains.html", "Domains"],
      ["tree", "clans.html", "Clans"],
      ["network", "network.html", "Relationships"],
      ["timeline", "timeline.html", "Timeline"]
    ],
    quick: [
      ["archive.html#characters", "Character Archive", "Every sorcerer, curse and curse user"],
      ["archive.html#sorcerers", "Jujutsu Sorcerers", "Tokyo, Kyoto and the clans"],
      ["archive.html#curses", "Cursed Spirits", "The Disaster Curses and more"],
      ["grades.html", "Special Grade Database", "Grade classification, tiers and table"],
      ["techniques.html", "Cursed Technique explorer", "Innate, inherited and learned techniques"],
      ["domains.html", "Domain Expansion gallery", "Every domain and its sure-hit effect"],
      ["archive.html#objects", "Cursed Objects", "Sukuna's fingers, the Prison Realm…"],
      ["archive.html#tools", "Cursed Tools", "The Inverted Spear of Heaven and more"],
      ["clans.html", "Clan genealogy", "Zen'in, Itadori and the Death Paintings"],
      ["network.html", "Relationship map", "Every bond and rivalry"],
      ["timeline.html", "Story timeline", "From the Heian era to Shibuya"]
    ],

    home: {
      stats: [
        ["Characters", () => V().all.filter((e) => (e._type === "character" || e._type === "spirit") && V().visible(e)).length, "archive.html#characters"],
        ["Special Grades", () => V().all.filter((e) => V().visible(e) && V().rankOf(e).id === "special").length, "grades.html"],
        ["Techniques", () => V().ofType("technique").filter((e) => V().visible(e)).length, "techniques.html"],
        ["Domains", () => V().ofType("domain").filter((e) => V().visible(e)).length, "domains.html"],
        ["Relationships", () => V().data.links.filter((l) => V().linkVisible(l)).length, "network.html"],
        ["Timeline events", () => V().data.timeline.filter((t) => t.sp !== "m" || V().spoilers.on).length, "timeline.html"]
      ],
      featuredTypes: ["character", "spirit"],
      featuredLimit: 8,
      sections: [
        { title: "Character Archive", text: "Search, filter and sort every character.", href: "archive.html#characters", icon: "人", color: "#a98bff", count: () => `${V().all.filter((e) => (e._type === "character" || e._type === "spirit") && V().visible(e)).length} records` },
        { title: "Jujutsu Sorcerers", text: "Students, teachers and clan sorcerers.", href: "archive.html#sorcerers", icon: "術", color: "#7e57ff" },
        { title: "Cursed Spirits", text: "Disaster Curses, vengeful spirits and the King of Curses.", href: "archive.html#curses", icon: "呪", color: "#ff2e63" },
        { title: "Special Grade Database", text: "Grade classification with tiers and a sortable table.", href: "grades.html", icon: "特", color: "#ff2e63" },
        { title: "Cursed Techniques", text: "Explore innate, inherited and learned techniques.", href: "techniques.html", icon: "式", color: "#8f5bff" },
        { title: "Domain Expansions", text: "A gallery of every domain and its sure-hit effect.", href: "domains.html", icon: "領", color: "#d81b60" },
        { title: "Cursed Objects", text: "Sukuna's fingers, the Prison Realm, the Death Paintings.", href: "archive.html#objects", icon: "器", color: "#ff7043" },
        { title: "Cursed Tools", text: "Weapons that can cut curses.", href: "archive.html#tools", icon: "刀", color: "#90a4ae" },
        { title: "Clans & Organizations", text: "Schools, great families and factions, with family trees.", href: "clans.html", icon: "家", color: "#d4a24a" },
        { title: "Relationship map", text: "An interactive graph of every bond.", href: "network.html", icon: "縁", color: "#f48fb1" },
        { title: "Story Timeline", text: "From the Heian era to Halloween in Shibuya.", href: "timeline.html", icon: "暦", color: "#4dd0e1" }
      ],
      spotlight: {
        kicker: "Special Grade", title: "Beyond the scale", cta: "Open the grade database", href: "grades.html",
        text: "Only a few sorcerers, curses and objects are graded Special. Each one alone could tip the balance of the jujutsu world.",
        ids: () => ["gojo", "sukuna", "yuta", "geto", "mahito", "jogo"]
      }
    },

    /* Generated sigil emblems (300×400 canvas, centre 150,200). */
    emblems: {
      person: '<path d="M150 128a30 30 0 1 1 0 60a30 30 0 1 1 0-60z" fill-opacity=".85"/><path d="M92 286c6-48 30-74 58-74s52 26 58 74z" fill-opacity=".55"/><path d="M118 158h64" stroke-width="5" fill="none"/>',
      curse: '<path d="M150 120c34 30 62 58 62 92a62 62 0 0 1-124 0c0-34 28-62 62-92z" fill-opacity=".35"/><ellipse cx="150" cy="214" rx="34" ry="20" fill="#08060d" stroke-width="4"/><circle cx="150" cy="214" r="11"/><path d="M118 262l-8 34M150 272v36M182 262l8 34" stroke-width="5" fill="none" stroke-linecap="round"/>',
      technique: '<circle cx="150" cy="200" r="52" fill="none" stroke-width="5"/><path d="M150 148a26 26 0 0 1 0 52a26 26 0 0 0 0 52" fill="none" stroke-width="6"/><circle cx="150" cy="174" r="8"/><circle cx="150" cy="226" r="8" fill="#08060d" stroke-width="4"/>',
      domain: '<path d="M80 150h140M92 166h116" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M112 166v108M188 166v108" stroke-width="9" fill="none"/><circle cx="150" cy="226" r="28" fill-opacity=".4"/><circle cx="150" cy="226" r="9"/>',
      object: '<path d="M134 132c0-10 32-10 32 0l4 120c2 26-42 26-40 0z" fill-opacity=".55"/><path d="M136 176h28M137 214h26" stroke="#08060d" stroke-width="4"/><path d="M110 120l80 160M190 120l-80 160" stroke-width="3" fill="none" stroke-opacity=".5"/>',
      tool: '<path d="M150 112l14 120h-28z" fill-opacity=".8"/><path d="M118 236h64" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M150 240v50" stroke-width="10" stroke-linecap="round"/><circle cx="150" cy="298" r="8"/>',
      org: '<path d="M150 118l70 40v84l-70 40-70-40v-84z" fill-opacity=".25" stroke-width="5"/><path d="M150 150l38 22v46l-38 22-38-22v-46z" fill-opacity=".7"/>',
      default: '<circle cx="150" cy="200" r="40"/>'
    }
  };
})();

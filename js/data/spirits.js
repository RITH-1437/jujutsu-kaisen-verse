/* Cursed spirits. origin = the fear or emotion that gave birth to them. */
window.V.data.spirits = [
  {
    id: "sukuna", name: "Ryomen Sukuna", jp: "両面宿儺", kind: "King of Curses", role: "Living in Yuji's body",
    rank: "special", origin: "A human sorcerer of the Heian era", status: "Active", statusM: "Defeated", arc: "pre", first: "Season 1", featured: true, color: "#ff2e63",
    titles: ["King of Curses"],
    bio: "A sorcerer of the Heian era, more than a thousand years ago, so powerful that the sorcerers of his time could not kill him. His twenty fingers survived as indestructible Special Grade cursed objects. Since Yuji ate one he lives inside Yuji's body, surfacing when Yuji lets him or loses consciousness. In Shibuya, at fifteen fingers, he kills Jogo, destroys Mahoraga and levels the district with Malevolent Shrine.",
    bioM: "He moves into Megumi's body during the Culling Game and regains his four-armed true form. He kills Gojo in Shinjuku and is finally defeated there by Yuji and the sorcerers who stand with him. The full name of his technique is Shrine.",
    abilities: [
      { n: "Reverse cursed technique", d: "Heals any wound, and once restarted Yuji's heart." },
      { n: "Fire arrow", d: "'Open': a flame arrow he looses against Jogo." }
    ],
    forms: [
      { name: "Within Yuji", desc: "Shares Yuji's body, with a second pair of eyes and a mouth that can open on Yuji's skin." },
      { name: "Fifteen fingers", desc: "His strength in Shibuya, when Jogo calls him 'the King of Curses' and loses to him." },
      { name: "Megumi's body", desc: "Moves into Megumi through a binding vow with Yuji.", m: true },
      { name: "True form", desc: "His Heian-era body: four arms and a second face.", m: true }
    ]
  },
  {
    id: "mahito", name: "Mahito", jp: "真人", kind: "Disaster Curse", role: "Curse born from human hatred",
    rank: "special", origin: "Humans' hatred and fear of each other", orgs: ["g-disaster-curses"], status: "Absorbed", arc: "mahito", first: "Season 1", featured: true, color: "#8ec5d6",
    bio: "A curse born from the hatred humans feel for one another, who can touch and reshape the soul. He enjoys toying with humans: he kills Junpei and Nanami and gravely wounds Nobara in front of Yuji. Yuji and Todo defeat him in Shibuya, and Kenjaku absorbs him with Cursed Spirit Manipulation.",
    abilities: [{ n: "Black Flash", d: "Lands Black Flash against Yuji in Shibuya." }],
    forms: [
      { name: "Patchwork curse", desc: "His base form, scarred with stitches." },
      { name: "Instant Spirit Body of Distorted Killing", desc: "His true form after landing Black Flash in Shibuya." }
    ]
  },
  {
    id: "jogo", name: "Jogo", jp: "漏瑚", kind: "Disaster Curse", role: "Curse of volcanoes",
    rank: "special", origin: "Fear of the earth and volcanoes", orgs: ["g-disaster-curses"], status: "Exorcised", arc: "mahito", first: "Season 1", color: "#ff7043",
    bio: "A Special Grade curse born from fear of the earth. He believes curses are the true humans. Gojo humiliates him with Unlimited Void. In Shibuya he burns Nanami, Maki and Naobito, then challenges Sukuna and is killed by him."
  },
  {
    id: "hanami", name: "Hanami", jp: "花御", kind: "Disaster Curse", role: "Curse of the forest",
    rank: "special", origin: "Fear of the forests and nature", orgs: ["g-disaster-curses"], status: "Exorcised", arc: "kyoto", first: "Season 1", color: "#7fbf5a",
    bio: "A Special Grade curse born from fear of the forests, who wants to save the planet from humanity. It attacks the Kyoto Goodwill Event, where Yuji and Todo fight it, and is exorcised by Gojo in Shibuya."
  },
  {
    id: "dagon", name: "Dagon", jp: "陀艮", kind: "Disaster Curse", role: "Curse of the sea",
    rank: "special", origin: "Fear of the ocean", orgs: ["g-disaster-curses"], status: "Exorcised", arc: "shibuya", first: "Season 1", color: "#3fa7c9",
    bio: "A curse of the sea that waited as a cursed womb until Shibuya, where it matures and fights Naobito, Maki and Nanami. Megumi opens a gap in its domain and the revived Toji kills it."
  },
  {
    id: "rika", name: "Rika Orimoto", jp: "祈本 里香", kind: "Vengeful Spirit", role: "Queen of Curses",
    rank: "special", origin: "A girl who died in front of Yuta", status: "Released", arc: "jjk0", first: "Jujutsu Kaisen 0", featured: true, color: "#e8e0ff",
    titles: ["Queen of Curses"],
    bio: "Yuta's childhood friend, killed in a traffic accident when they were children. She became a Special Grade curse that protects Yuta with endless cursed energy. After the Night Parade, Yuta learns he cursed her himself, refusing to let her go, and frees her."
  },
  {
    id: "finger-bearer", name: "Finger Bearer", kind: "Cursed Spirit", role: "Eishu Juvenile Detention Center",
    rank: "special", origin: "A cursed womb that swallowed one of Sukuna's fingers", status: "Exorcised", arc: "intro", first: "Season 1",
    bio: "A Special Grade curse that matures inside the Eishu Juvenile Detention Center. It overwhelms the first-years, and Sukuna kills it after taking over Yuji's body."
  },
  {
    id: "inventory-curse", name: "Inventory Curse", kind: "Cursed Spirit", role: "Toji's weapon store",
    origin: "Not stated", status: "Unknown", arc: "hidden", first: "Season 2",
    bio: "A worm-like curse that Toji wraps around his body. It swallows his weapons and lets him carry them unseen, even into barriers."
  }
];

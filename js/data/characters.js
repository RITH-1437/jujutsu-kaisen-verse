/* Characters: sorcerers, curse users, cursed wombs and non-sorcerers.
   Anime-safe by default; sp:"m" = manga-only record; *M fields = manga-only
   details on an anime-visible record. status uses one word (Active,
   Deceased, Sealed, Unknown) and the bio carries the detail. */
window.V.data.characters = [
  {
    id: "yuji", name: "Yuji Itadori", jp: "虎杖 悠仁", kind: "Jujutsu Sorcerer", role: "First-year · Sukuna's vessel",
    orgs: ["g-tokyo-high"], parentsM: ["jin", "pseudo-geto"], status: "Active", arc: "intro", first: "Season 1", featured: true, color: "#ff5a5f",
    titles: ["Vessel of Ryomen Sukuna"],
    bio: "A high schooler with superhuman physical strength who swallowed one of Sukuna's fingers to save Megumi and became the King of Curses' vessel. Sentenced to death, he is granted a stay of execution until he has eaten every finger, and enrols at Tokyo Jujutsu High under Gojo. He learns Divergent Fist, lands his first Black Flash against Hanami, and in Shibuya loses control to Sukuna before defeating Mahito with Todo.",
    bioM: "Kenjaku is revealed to have borne him in the body of his mother, Kaori. After Shibuya he fights through the Culling Game, and in the final battle against Sukuna he uses Blood Manipulation, Sukuna's own slashing technique and a Domain Expansion of his own to free Megumi.",
    abilities: [
      { n: "Superhuman physique", d: "Strength and speed far beyond a normal human, even before jujutsu." },
      { n: "Divergent Fist", d: "His cursed energy lags behind his punches and strikes a second time." },
      { n: "Black Flash", d: "First lands it against Hanami at the Goodwill Event, and again against Mahito in Shibuya." },
      { n: "Sukuna's vessel", d: "Can hold Sukuna back and survive eating his fingers." }
    ],
    forms: [
      { name: "The vessel", desc: "Eats Sukuna's first finger at Sugisawa High." },
      { name: "Black Flash", desc: "Lands Black Flash against Hanami with Todo at the Goodwill Event." },
      { name: "Shibuya", desc: "Fed more fingers while unconscious, he loses control and Sukuna devastates Shibuya. He wakes and defeats Mahito with Todo." },
      { name: "Final battle", desc: "Fights Sukuna in Shinjuku with Blood Manipulation, Sukuna's slashing technique and his own domain.", m: true }
    ]
  },
  {
    id: "megumi", name: "Megumi Fushiguro", jp: "伏黒 恵", kind: "Jujutsu Sorcerer", role: "First-year · Ten Shadows user",
    rank: "g2", orgs: ["g-tokyo-high"], parents: ["toji"], status: "Active", arc: "intro", first: "Season 1", featured: true, color: "#4f7dff",
    titlesM: ["Head of the Zen'in clan (named in Naobito's will)"],
    bio: "A Grade 2 first-year who uses the Zen'in clan's Ten Shadows Technique. Gojo took him under his wing as a child after his father Toji arranged to sell him to the Zen'in clan. He argues for sparing Yuji, pushes his technique to an incomplete Domain Expansion at Yasohachi Bridge and, in Shibuya, summons Mahoraga as a last resort before Sukuna takes over the fight.",
    bioM: "Sukuna moves into Megumi's body during the Culling Game and uses it, with the Ten Shadows, until the final battle in Shinjuku, where Yuji frees him.",
    abilities: [
      { n: "Shikigami summoning", d: "Divine Dogs, Nue, Toad, Great Serpent, Max Elephant, Rabbit Escape." },
      { n: "Shadow storage", d: "Keeps weapons and tools inside his shadow." },
      { n: "Mahoraga (last resort)", d: "An untamed shikigami: summoning it is a ritual that can kill the summoner." }
    ],
    forms: [
      { name: "Ten Shadows", desc: "Fights with the Divine Dogs and Nue." },
      { name: "Chimera Shadow Garden", desc: "First incomplete Domain Expansion, at Yasohachi Bridge." },
      { name: "Mahoraga", desc: "Summons the Eight-Handled Sword Divergent Sila Divine General Mahoraga in Shibuya." },
      { name: "Sukuna's vessel", desc: "Possessed by Sukuna from the Culling Game onward.", m: true }
    ]
  },
  {
    id: "nobara", name: "Nobara Kugisaki", jp: "釘崎 野薔薇", kind: "Jujutsu Sorcerer", role: "First-year · Straw Doll user",
    rank: "g3", orgs: ["g-tokyo-high"], status: "Unknown", statusM: "Active", arc: "intro", first: "Season 1", featured: true, color: "#ff7aa2",
    bio: "A Grade 3 first-year from the countryside who fights with a hammer, nails and a straw doll. She kills Eso and Kechizu with Yuji using Resonance and fights beside him in Shibuya, until Mahito's Idle Transfiguration strikes her face. The anime leaves her fate unknown.",
    bioM: "She survives. She returns in the final battle against Sukuna and lands a decisive Resonance on him.",
    abilities: [
      { n: "Hairpin", d: "Nails driven into a target explode with cursed energy." },
      { n: "Resonance", d: "Nails a straw doll holding part of the target to strike them from afar." }
    ]
  },
  {
    id: "gojo", name: "Satoru Gojo", jp: "五条 悟", kind: "Jujutsu Sorcerer", role: "Teacher, Tokyo Jujutsu High",
    rank: "special", orgs: ["g-tokyo-high", "g-gojo-clan"], status: "Sealed", statusM: "Deceased", arc: "hidden", first: "Season 1", featured: true, color: "#6fd6ff",
    titles: ["The Strongest"],
    bio: "The strongest sorcerer alive, born with both the Limitless and the Six Eyes. As a student he escorted Riko Amanai with Suguru Geto, was nearly killed by Toji Fushiguro and awoke to the reverse cursed technique and Hollow Purple. Now a teacher, he shields his students from the higher-ups. In Shibuya, the sorcerer wearing Geto's body seals him in the Prison Realm.",
    bioM: "Unsealed during the Culling Game, he fights Sukuna in the Shinjuku Showdown and is killed.",
    abilities: [
      { n: "Six Eyes", d: "Perceives cursed energy in fine detail and lets him use the Limitless with almost no waste." },
      { n: "Infinity", d: "An infinite space between Gojo and anything approaching him." },
      { n: "Reverse cursed technique", d: "Heals himself and powers Reversal: Red." }
    ],
    forms: [
      { name: "Student", desc: "One of the two strongest with Geto, escorting the Star Plasma Vessel." },
      { name: "The Honored One", desc: "Nearly killed by Toji, he awakens the reverse cursed technique and kills Toji with Hollow Purple." },
      { name: "Teacher", desc: "Leads Tokyo Jujutsu High's first-years and second-years." },
      { name: "Sealed", desc: "Sealed in the Prison Realm in Shibuya." },
      { name: "Shinjuku", desc: "Unsealed, he fights Sukuna and dies.", m: true }
    ]
  },
  {
    id: "yuta", name: "Yuta Okkotsu", jp: "乙骨 憂太", kind: "Jujutsu Sorcerer", role: "Second-year · Rika's partner",
    rank: "special", rankNote: "A Special Grade sorcerer by the end of Jujutsu Kaisen 0.", orgs: ["g-tokyo-high"], status: "Active", arc: "jjk0", first: "Jujutsu Kaisen 0", featured: true, color: "#c0c7d6",
    bio: "Haunted by Rika Orimoto, the childhood friend who died in front of him and became a Special Grade curse. Gojo enrols him at Tokyo Jujutsu High, where he learns to fight beside Maki, Inumaki and Panda. He defeats Suguru Geto in the Night Parade of a Hundred Demons and frees Rika when he learns that he was the one who cursed her. He is a distant relative of Gojo through Sugawara no Michizane. During the anime's present day he is overseas.",
    bioM: "He returns after Shibuya, is ordered to execute Yuji and fakes Yuji's death instead. He fights in the Culling Game, opens his Domain Expansion and, in the final battle, uses Kenjaku's technique to move into Gojo's body to fight Sukuna.",
    abilities: [
      { n: "Rika", d: "A vast reserve of cursed energy and a Special Grade curse at his side." },
      { n: "Swordsmanship", d: "Fights with a katana in its case." },
      { n: "Reverse cursed technique", d: "Can heal others, a rare skill." }
    ],
    forms: [
      { name: "Cursed by Rika", desc: "A boy who wants to die, haunted by a curse he cannot control." },
      { name: "Night Parade", desc: "Fully manifests Rika and defeats Geto." },
      { name: "Return", desc: "Comes back from abroad after Shibuya.", m: true }
    ]
  },
  {
    id: "maki", name: "Maki Zen'in", jp: "禪院 真希", kind: "Jujutsu Sorcerer", role: "Second-year · weapons expert",
    rank: "g4", rankNote: "Kept at Grade 4 by her clan.", orgs: ["g-tokyo-high", "g-zenin"], status: "Active", arc: "jjk0", first: "Jujutsu Kaisen 0", featured: true, color: "#7fcf6f",
    bio: "A Zen'in born with almost no cursed energy. Her Heavenly Restriction gives her strength in exchange, and she needs special glasses to see curses. She fights with cursed tools and plans to become clan head to spite the Zen'in. Her twin sister is Mai. She is badly burned by Jogo in Shibuya.",
    bioM: "After Mai dies giving her a final weapon, Maki's restriction is complete. She becomes like Toji and wipes out the Zen'in clan, then fights in the Culling Game and against Sukuna.",
    abilities: [
      { n: "Heavenly Restriction", d: "Superhuman body in exchange for almost no cursed energy." },
      { n: "Cursed tools", d: "Spears, staffs and blades." }
    ],
    forms: [
      { name: "Partial restriction", desc: "Needs glasses to see curses." },
      { name: "Complete restriction", desc: "With Mai's death she loses her last cursed energy and gains Toji's level of strength.", m: true }
    ]
  },
  {
    id: "toge", name: "Toge Inumaki", jp: "狗巻 棘", kind: "Jujutsu Sorcerer", role: "Second-year · Cursed Speech",
    rank: "sg1", orgs: ["g-tokyo-high"], status: "Active", arc: "jjk0", first: "Jujutsu Kaisen 0",
    bio: "Heir of the Inumaki clan's Cursed Speech. His words become commands, so he only speaks in rice-ball ingredients. A Semi-Grade 1 sorcerer, he is part of the group that defends Jujutsu High in the Night Parade and the Kyoto Goodwill Event."
  },
  {
    id: "panda", name: "Panda", kind: "Cursed Corpse", role: "Second-year",
    rank: "g2", orgs: ["g-tokyo-high"], status: "Active", arc: "jjk0", first: "Jujutsu Kaisen 0",
    bio: "An Abrupt Mutated Cursed Corpse made by principal Masamichi Yaga, with a will of its own and three cores. Panda's 'Gorilla' core trades defence for blows that bypass armour. A loyal classmate of Maki, Inumaki and Yuta.",
    abilities: [{ n: "Three cores", d: "Each core is a separate soul. Panda switches between them in a fight." }, { n: "Gorilla core", d: "Trades defence for Drumming Beat, a shock that passes through armour. First used against Mechamaru." },
      { n: "Sister core", d: "The third core, revealed after Shibuya.", m: true }]
  },
  {
    id: "geto", name: "Suguru Geto", jp: "夏油 傑", kind: "Curse User", role: "Former sorcerer · cult leader",
    rank: "special", orgs: ["g-geto-faction"], status: "Deceased", arc: "hidden", first: "Jujutsu Kaisen 0", featured: true, color: "#9a5bff",
    bio: "Gojo's best friend at Jujutsu High and one of 'the strongest'. He swallows curses to control them. After Riko's death and a mission among villagers abusing two sorcerer children, he massacres the village, takes the girls in and becomes a curse user who wants a world of sorcerers only. He leads the Night Parade of a Hundred Demons, loses to Yuta and is killed by Gojo. A year later his corpse is walking again, worn by someone else.",
    abilities: [{ n: "Cursed Spirit Manipulation", d: "Absorbs defeated curses and commands them." }, { n: "Maximum: Uzumaki", d: "Compresses his curses into one blast." }]
  },
  {
    id: "toji", name: "Toji Fushiguro", jp: "伏黒 甚爾", alt: ["Toji Zen'in"], kind: "Non-sorcerer", role: "The Sorcerer Killer",
    status: "Deceased", arc: "hidden", first: "Season 2", featured: true, color: "#6d8f7a",
    bio: "Born into the Zen'in clan with no cursed energy at all. His complete Heavenly Restriction makes him a body beyond physical limits that even the Six Eyes cannot track. Hired by the Time Vessel Association, he kills Riko Amanai and nearly kills Gojo, who rises and kills him. Megumi's father. In Shibuya his body is revived by Possession, kills Dagon and fights Megumi, then he kills himself on learning that Megumi still carries the name Fushiguro.",
    abilities: [{ n: "Complete Heavenly Restriction", d: "No cursed energy at all, but invisible to barriers and senses that track it." }, { n: "Inventory Curse", d: "Carries his weapons inside a curse he wraps around his body." }]
  },
  {
    id: "nanami", name: "Kento Nanami", jp: "七海 建人", kind: "Jujutsu Sorcerer", role: "Grade 1 sorcerer · ex-salaryman",
    rank: "g1", status: "Deceased", arc: "mahito", first: "Season 1", featured: true, color: "#e8c35a",
    bio: "A Grade 1 sorcerer who left jujutsu after his friend Haibara's death, worked as a salaryman, then returned. He takes Yuji under his wing against Mahito and works strict hours. Holds the record of four consecutive Black Flashes. In Shibuya, after fighting Jogo's flames and a horde of transfigured humans, he is killed by Mahito in front of Yuji.",
    abilities: [{ n: "Ratio Technique", d: "Creates a weak point at the 7:3 point of anything he sees." }, { n: "Overtime", d: "A binding vow: past his working hours, his cursed energy grows." }]
  },
  {
    id: "choso", name: "Choso", jp: "脹相", kind: "Cursed Womb", role: "Death Painting Womb No. 1",
    rank: "special", rankNote: "Death Painting Wombs 1 to 3 are Special Grade cursed objects.", orgs: ["g-disaster-curses"], parents: ["pseudo-geto"], status: "Active", statusM: "Deceased", arc: "death", first: "Season 1", featured: true, color: "#c0392b",
    bio: "The eldest of the Death Painting brothers, half-human and half-curse, created by Noritoshi Kamo. He joins Mahito's side to avenge Eso and Kechizu, whom Yuji and Nobara killed. In Shibuya, mid-fight, he realises that Yuji is also his brother, and turns on the man in Geto's body who created them all.",
    bioM: "He fights beside Yuji through the Culling Game and dies in Shinjuku shielding him from Sukuna.",
    abilities: [{ n: "Blood Manipulation", d: "The Kamo clan's inherited technique, without the risk of anaemia: his blood is part curse." }, { n: "Piercing Blood", d: "A compressed beam of blood." }, { n: "Supernova", d: "Blood orbs that burst into a hail of needles." }]
  },
  {
    id: "eso", name: "Eso", jp: "壊相", kind: "Cursed Womb", role: "Death Painting Womb No. 2",
    rank: "special", orgs: ["g-disaster-curses"], parents: ["pseudo-geto"], status: "Deceased", arc: "death", first: "Season 1",
    bio: "The second Death Painting brother. He and Kechizu fight Yuji and Nobara, who kill them with Black Flash and Resonance.",
    abilities: [{ n: "Wing King", d: "Blood that rots whoever it touches." }]
  },
  {
    id: "kechizu", name: "Kechizu", jp: "血塗", kind: "Cursed Womb", role: "Death Painting Womb No. 3",
    rank: "special", orgs: ["g-disaster-curses"], parents: ["pseudo-geto"], status: "Deceased", arc: "death", first: "Season 1",
    bio: "The third Death Painting brother. He fights with Eso and dies by Nobara's Resonance and Yuji's punch."
  },
  {
    /* The name "Kenjaku" is first given in the manga (ch. 145, after
       Shibuya), so the anime-safe name is the fandom's "Pseudo-Geto" and
       the id avoids the real name too. */
    id: "pseudo-geto", name: "Kenjaku", nameA: "Pseudo-Geto", alt: ["Noritoshi Kamo (150 years ago)"], kind: "Curse User", role: "Ancient sorcerer in Geto's body",
    orgs: ["g-disaster-curses"], status: "Active", statusM: "Deceased", arc: "kyoto", first: "Season 1", featured: true, color: "#7a3fb5",
    titles: ["Architect of the Shibuya Incident"], titlesM: ["Kenjaku (羂索)"],
    bio: "An ancient sorcerer who survives by moving his brain from body to body. He wears Suguru Geto's corpse, stitched across the forehead, and with it Geto's Cursed Spirit Manipulation. About 150 years ago he was Noritoshi Kamo, 'the most evil sorcerer in history', and fathered the Death Painting Wombs. He plans the Shibuya Incident, seals Gojo in the Prison Realm, absorbs Mahito and uses Maximum: Uzumaki to trigger Idle Transfiguration across Japan.",
    bioM: "Tengen names him: Kenjaku. He bore Yuji in the body of Yuji's mother, Kaori. He starts the Culling Game, kills Yuki Tsukumo, absorbs Tengen and is killed by Yuta in Shinjuku.",
    abilities: [{ n: "Body transplant", d: "Moves his brain into a corpse and gains its technique." }, { n: "Cursed Spirit Manipulation", d: "Geto's technique." }, { n: "Idle Transfiguration (Uzumaki)", d: "Releases Mahito's technique through Maximum: Uzumaki." }]
  },
  {
    id: "todo", name: "Aoi Todo", jp: "東堂 葵", kind: "Jujutsu Sorcerer", role: "Third-year, Kyoto Jujutsu High",
    rank: "g1", orgs: ["g-kyoto-high"], status: "Active", arc: "kyoto", first: "Season 1", featured: true, color: "#e07b39",
    bio: "A Grade 1 third-year and Yuki Tsukumo's student, obsessed with 'what type of woman' a fighter likes. He decides Yuji is his best friend and brother, teaches him Black Flash against Hanami and, in Shibuya, loses his left hand protecting Yuji from Mahito.",
    bioM: "He returns for the final battle against Sukuna with a prosthetic hand that lets him clap again.",
    abilities: [{ n: "Boogie Woogie", d: "Swaps the positions of things with cursed energy when he claps." }, { n: "Black Flash", d: "Lands it against Hanami and in Shibuya." }]
  },
  {
    id: "mei-mei", name: "Mei Mei", kind: "Jujutsu Sorcerer", role: "Freelance Grade 1 sorcerer",
    rank: "g1", status: "Active", arc: "kyoto", first: "Season 1",
    bio: "A freelance Grade 1 sorcerer who works for money and controls crows. She watches the Goodwill Event through her birds and fights in Shibuya with her younger brother Ui Ui.",
    abilities: [{ n: "Black Bird Manipulation", d: "Sees through crows and sends them on Bird Strike." }]
  },
  {
    id: "yaga", name: "Masamichi Yaga", jp: "夜蛾 正道", kind: "Jujutsu Sorcerer", role: "Principal, Tokyo Jujutsu High",
    orgs: ["g-tokyo-high"], status: "Active", statusM: "Deceased", arc: "intro", first: "Season 1",
    bio: "Tokyo Jujutsu High's principal. His technique makes cursed corpses, which he sews as stuffed dolls, and Panda is his finest creation.",
    bioM: "After Shibuya, the higher-ups hold him responsible and he is executed by Gakuganji."
  },
  {
    id: "shoko", name: "Shoko Ieiri", jp: "家入 硝子", kind: "Jujutsu Sorcerer", role: "Doctor, Tokyo Jujutsu High",
    orgs: ["g-tokyo-high"], status: "Active", arc: "hidden", first: "Season 1",
    bio: "Gojo and Geto's classmate and the school's doctor, one of the very few who can use reverse cursed technique on others."
  },
  {
    id: "ijichi", name: "Kiyotaka Ijichi", jp: "伊地知 潔高", kind: "Jujutsu Sorcerer", role: "Assistant manager",
    orgs: ["g-tokyo-high"], status: "Active", arc: "intro", first: "Season 1",
    bio: "An assistant manager who drives sorcerers to missions and raises curtains. Badly wounded in Shibuya."
  },
  {
    id: "kusakabe", name: "Atsuya Kusakabe", jp: "日下部 篤也", kind: "Jujutsu Sorcerer", role: "Teacher, Tokyo Jujutsu High",
    rank: "g1", orgs: ["g-tokyo-high", "g-new-shadow"], status: "Active", arc: "shibuya", first: "Season 2",
    bio: "A Grade 1 teacher with no cursed technique, who fights only with swordsmanship and Simple Domain of the New Shadow Style."
  },
  {
    id: "ino", name: "Takuma Ino", jp: "猪野 琢真", kind: "Jujutsu Sorcerer", role: "Sorcerer, Nanami's junior",
    status: "Active", arc: "shibuya", first: "Season 2",
    bio: "A sorcerer who admires Nanami. He calls on the four Auspicious Beasts by covering his eyes with a hat, and is badly injured in Shibuya."
  },
  {
    id: "utahime", name: "Utahime Iori", jp: "庵 歌姫", kind: "Jujutsu Sorcerer", role: "Teacher, Kyoto Jujutsu High",
    rank: "sg1", orgs: ["g-kyoto-high"], status: "Active", arc: "kyoto", first: "Season 1",
    bio: "A Semi-Grade 1 teacher at Kyoto and one of Gojo's seniors, whose teasing she cannot stand."
  },
  {
    id: "gakuganji", name: "Yoshinobu Gakuganji", jp: "楽巌寺 嘉伸", kind: "Jujutsu Sorcerer", role: "Principal, Kyoto Jujutsu High",
    orgs: ["g-kyoto-high", "g-higher-ups"], status: "Active", arc: "kyoto", first: "Season 1",
    bio: "Kyoto's principal, a conservative who orders his students to kill Yuji during the Goodwill Event. He plays his guitar to amplify his cursed energy."
  },
  {
    id: "mai", name: "Mai Zen'in", jp: "禪院 真依", kind: "Jujutsu Sorcerer", role: "Second-year, Kyoto",
    orgs: ["g-kyoto-high", "g-zenin"], status: "Active", statusM: "Deceased", arc: "kyoto", first: "Season 1",
    bio: "Maki's twin sister. She fights with a revolver and resents Maki for leaving her behind in the Zen'in clan. Her Construction technique can create a single bullet at great cost.",
    bioM: "She dies after the Zen'in clan turns on the twins, spending her life to construct a weapon for Maki and completing Maki's Heavenly Restriction."
  },
  {
    id: "miwa", name: "Kasumi Miwa", jp: "三輪 霞", kind: "Jujutsu Sorcerer", role: "Second-year, Kyoto",
    rank: "g3", orgs: ["g-kyoto-high", "g-new-shadow"], status: "Active", arc: "kyoto", first: "Season 1",
    bio: "A Grade 3 Kyoto student who fights with a katana and Simple Domain to support her poor family. A self-declared fan of Gojo."
  },
  {
    id: "noritoshi", name: "Noritoshi Kamo", jp: "加茂 憲紀", kind: "Jujutsu Sorcerer", role: "Third-year, Kyoto · Kamo heir",
    orgs: ["g-kyoto-high", "g-kamo"], status: "Active", arc: "kyoto", first: "Season 1",
    bio: "Heir of the Kamo clan and a Blood Manipulation user who carries his blood in pouches. He shares his name with the infamous ancestor of 150 years ago."
  },
  {
    id: "momo", name: "Momo Nishimiya", jp: "西宮 桃", kind: "Jujutsu Sorcerer", role: "Third-year, Kyoto",
    orgs: ["g-kyoto-high"], status: "Active", arc: "kyoto", first: "Season 1",
    bio: "A Kyoto third-year who flies on her broom and scouts from the air."
  },
  {
    id: "mechamaru", name: "Kokichi Muta", jp: "与 幸吉", alt: ["Mechamaru"], kind: "Jujutsu Sorcerer", role: "Second-year, Kyoto",
    orgs: ["g-kyoto-high"], status: "Deceased", arc: "kyoto", first: "Season 1",
    bio: "Bound by a Heavenly Restriction that left his body broken in exchange for vast cursed energy and range, he fights through the puppet Mechamaru. He spies for Mahito in return for a healthy body, then turns on him in Ultimate Mechamaru and is killed. He leaves a message that helps Yuji's side in Shibuya."
  },
  {
    id: "naobito", name: "Naobito Zen'in", jp: "禪院 直毘人", kind: "Jujutsu Sorcerer", role: "Head of the Zen'in clan",
    rank: "g1", orgs: ["g-zenin"], status: "Active", statusM: "Deceased", arc: "shibuya", first: "Season 2",
    bio: "The 26th head of the Zen'in clan, the fastest sorcerer in jujutsu at 24 frames per second. He fights Dagon and Jogo in Shibuya and is badly burned.",
    bioM: "He dies of his Shibuya injuries. His will names Megumi as the next clan head.",
    abilities: [{ n: "Projection Sorcery", d: "Divides a second into 24 frames and makes his body follow a pre-planned motion." }]
  },
  {
    id: "yuki", name: "Yuki Tsukumo", jp: "九十九 由基", kind: "Jujutsu Sorcerer", role: "Special Grade, freelance",
    rank: "special", status: "Active", statusM: "Deceased", arc: "shibuya", first: "Season 2", color: "#f1c40f",
    bio: "One of the few Special Grade sorcerers, who rarely takes missions and travels to find a way to wipe out curses for good. Todo's teacher. She appears at the very end of the Shibuya Incident beside Choso to face the man in Geto's body.",
    bioM: "Her technique, Star Rage, gives her attacks virtual mass. She dies fighting Kenjaku, turning her own body into a black hole.",
  },
  {
    id: "junpei", name: "Junpei Yoshino", jp: "吉野 順平", kind: "Non-sorcerer", role: "High school student",
    status: "Deceased", arc: "mahito", first: "Season 1",
    bio: "A bullied high schooler who can see curses. Mahito gives him a jellyfish shikigami and turns him against his school. Yuji wins him over, but Mahito kills him in front of Yuji with Idle Transfiguration."
  },
  {
    id: "riko", name: "Riko Amanai", jp: "天内 理子", kind: "Non-sorcerer", role: "Star Plasma Vessel",
    status: "Deceased", arc: "hidden", first: "Season 2",
    bio: "A schoolgirl chosen to merge with Master Tengen. Gojo and Geto escort her, but Toji Fushiguro shoots her just as she chooses to live."
  },
  {
    id: "haibara", name: "Yu Haibara", jp: "灰原 雄", kind: "Jujutsu Sorcerer", role: "Student, Nanami's classmate",
    orgs: ["g-tokyo-high"], status: "Deceased", arc: "hidden", first: "Season 2",
    bio: "Nanami's cheerful classmate, killed on a mission rated too low for the curse they faced."
  },
  {
    id: "tsumiki", name: "Tsumiki Fushiguro", jp: "伏黒 津美紀", kind: "Non-sorcerer", role: "Megumi's step-sister",
    status: "Unknown", statusM: "Deceased", arc: "intro", first: "Season 1",
    bio: "Megumi's kind-hearted step-sister. She fell into a coma after being cursed, and her fate is one reason Megumi fights.",
    bioM: "Kenjaku marked her as a Culling Game player and the ancient sorcerer Yorozu occupies her body. Sukuna, in Megumi's body, kills her."
  },
  {
    id: "wasuke", name: "Wasuke Itadori", jp: "虎杖 倭助", kind: "Non-sorcerer", role: "Yuji's grandfather",
    status: "Deceased", arc: "intro", first: "Season 1",
    bio: "The grandfather who raised Yuji. On his deathbed he tells Yuji to help people and to die surrounded by others."
  },
  {
    id: "uraume", name: "Uraume", jp: "裏梅", kind: "Curse User", role: "Ally of the man in Geto's body",
    status: "Active", arc: "shibuya", first: "Season 2",
    bio: "A curse user who uses ice. Seen at the side of the man in Geto's body at the end of the Shibuya Incident.",
    bioM: "A servant of Sukuna since the Heian era, Uraume helps him regain his true form."
  },
  {
    id: "tengen", name: "Tengen", jp: "天元", alt: ["Master Tengen"], kind: "Jujutsu Sorcerer", role: "Keeper of Jujutsu High's barriers",
    status: "Active", statusM: "Absorbed", arc: "hidden", first: "Season 2", color: "#d8c9a3",
    bio: "An immortal sorcerer whose barriers protect Jujutsu High and much of the jujutsu world. Immortality is not the same as not ageing: every 500 years Tengen must merge with a Star Plasma Vessel, or evolve into something no longer human. In 2006 that vessel is Riko Amanai.",
    bioM: "Tengen meets Yuji's group after Shibuya, names the sorcerer in Geto's body as Kenjaku and explains his plan. Kenjaku later absorbs Tengen with Cursed Spirit Manipulation."
  },
  {
    id: "kuroi", name: "Misato Kuroi", jp: "黒井 美里", kind: "Non-sorcerer", role: "Riko's caretaker",
    status: "Active", arc: "hidden", first: "Season 2",
    bio: "The maid who raised Riko Amanai and is the closest thing she has to family. She is kidnapped while Gojo and Geto escort Riko, and rescued in Okinawa."
  },
  {
    id: "shiu", name: "Shiu Kong", jp: "孔 時雨", kind: "Non-sorcerer", role: "Broker",
    status: "Active", arc: "hidden", first: "Season 2",
    bio: "A broker who passes jobs to Toji Fushiguro, including the Time Vessel Association's bounty on Riko Amanai."
  },
  {
    id: "nanako", name: "Nanako Hasaba", jp: "枷場 菜々子", kind: "Curse User", role: "Geto's adopted daughter", canon: "check",
    orgs: ["g-geto-faction"], status: "Active", arc: "hidden", first: "Season 2",
    bio: "One of the two sorcerer girls Geto found caged by villagers who called them monsters. He kills the villagers and raises the girls himself. By the Night Parade they fight for him and adore him. In Shibuya, a year after his death, the sisters feed the unconscious Yuji ten of Sukuna's fingers."
  },
  {
    id: "mimiko", name: "Mimiko Hasaba", jp: "枷場 美々子", kind: "Curse User", role: "Geto's adopted daughter", canon: "check",
    orgs: ["g-geto-faction"], status: "Active", arc: "hidden", first: "Season 2",
    bio: "Nanako's sister, rescued from the same village by Geto. She follows him into the Night Parade of a Hundred Demons and, in Shibuya, helps Nanako feed Yuji ten of Sukuna's fingers."
  },
  {
    id: "miguel", name: "Miguel", kind: "Curse User", role: "Geto's ally",
    orgs: ["g-geto-faction"], status: "Active", arc: "jjk0", first: "Jujutsu Kaisen 0",
    bio: "A sorcerer from overseas who sides with Geto. In the Night Parade of a Hundred Demons he holds Gojo off in Shinjuku with the Black Rope, buying Geto time to attack Jujutsu High.",
    abilities: [{ n: "Black Rope", d: "A cursed tool that unravels techniques, so even Gojo's Infinity has to deal with it." }]
  },
  {
    id: "akari", name: "Akari Nitta", jp: "新田 明", kind: "Jujutsu Sorcerer", role: "Assistant manager",
    orgs: ["g-tokyo-high"], status: "Active", arc: "death", first: "Season 1",
    bio: "An assistant manager who supports Yuji and Nobara on their missions, including the Yasohachi Bridge case. Arata Nitta's elder sister."
  },
  {
    id: "arata", name: "Arata Nitta", jp: "新田 新", kind: "Jujutsu Sorcerer", role: "First-year, Kyoto",
    orgs: ["g-kyoto-high"], status: "Active", arc: "kyoto", first: "Season 1",
    bio: "A Kyoto first-year whose technique keeps injuries from getting any worse. In Shibuya he stabilises the wounded, Nobara among them.",
    abilities: [{ n: "Wound stasis", d: "Stops a wound from worsening. It does not heal it." }]
  },
  {
    id: "ui-ui", name: "Ui Ui", jp: "憂憂", kind: "Jujutsu Sorcerer", role: "Mei Mei's younger brother",
    status: "Active", arc: "shibuya", first: "Season 2",
    bio: "Mei Mei's devoted younger brother. In Shibuya he fights at her side and uses his technique to teleport them out of danger.",
    abilities: [{ n: "Teleportation", d: "Moves himself and those with him to another place." }]
  },
  {
    id: "ogami", name: "Granny Ogami", kind: "Curse User", role: "Curse user, Shibuya",
    status: "Deceased", arc: "shibuya", first: "Season 2",
    bio: "A curse user working for the Shibuya plotters. Her séance technique brings back a dead person's body and abilities in a living vessel, her grandson. She uses it on Toji Fushiguro, whose revived body breaks free of her control and kills her."
  },
  {
    id: "nagi", name: "Nagi Yoshino", jp: "吉野 凪", kind: "Non-sorcerer", role: "Junpei's mother",
    status: "Deceased", arc: "mahito", first: "Season 1",
    bio: "Junpei's warm, easy-going mother. A curse drawn to a Sukuna finger planted in their home kills her, and Mahito uses her death to turn Junpei against his school."
  },
  /* ---------------------------------------------------------- manga only */
  {
    id: "hakari", name: "Kinji Hakari", jp: "秤 金次", kind: "Jujutsu Sorcerer", role: "Suspended third-year", sp: "m",
    orgs: ["g-tokyo-high"], status: "Active", arc: "prep", first: "Manga",
    bio: "A suspended Tokyo third-year whom Gojo saw as a sorcerer who could one day surpass him. He runs an underground fight club, joins the Culling Game to help Yuji and defeats the players Charles Bernard and Hajime Kashimo."
  },
  {
    id: "kashimo", name: "Hajime Kashimo", jp: "鹿紫雲 一", kind: "Jujutsu Sorcerer", role: "Reincarnated sorcerer", sp: "m",
    status: "Deceased", arc: "culling", first: "Manga",
    bio: "A sorcerer from 400 years ago, reincarnated by Kenjaku for the Culling Game. He wants a worthy opponent and gets Sukuna, who kills him in Shinjuku.",
    abilities: [{ n: "Electric cursed energy", d: "His cursed energy has the properties of electricity." }]
  },
  {
    id: "higuruma", name: "Hiromi Higuruma", jp: "日車 寛見", kind: "Jujutsu Sorcerer", role: "Lawyer turned player", sp: "m",
    status: "Deceased", arc: "culling", first: "Manga",
    bio: "A defence lawyer who awakens as a sorcerer in the Culling Game and puts Yuji on trial in his domain. He later sides with Yuji and falls in the battle against Sukuna."
  },
  {
    id: "naoya", name: "Naoya Zen'in", jp: "禪院 直哉", kind: "Jujutsu Sorcerer", role: "Naobito's son", sp: "m",
    orgs: ["g-zenin"], parents: ["naobito"], status: "Deceased", arc: "prep", first: "Manga",
    bio: "Naobito's arrogant son and a Projection Sorcery user who expected to become clan head. Maki's mother stabs him during the massacre, he returns as a cursed spirit and Maki exorcises him in the Culling Game."
  },
  {
    id: "jin", name: "Jin Itadori", jp: "虎杖 仁", kind: "Non-sorcerer", role: "Yuji's father", sp: "m",
    parents: ["wasuke"], status: "Unknown", arc: "prep", first: "Manga",
    bio: "Wasuke's son and Yuji's father. His wife Kaori died, and her body came back with stitches across the forehead: Kenjaku."
  },
  {
    id: "kaori", name: "Kaori Itadori", jp: "虎杖 香織", kind: "Non-sorcerer", role: "Jin's wife", sp: "m",
    status: "Deceased", arc: "prep", first: "Manga",
    bio: "Jin's wife. After she died, Kenjaku took over her body, and in it bore Yuji."
  },
  {
    id: "yorozu", name: "Yorozu", jp: "万", kind: "Jujutsu Sorcerer", role: "Heian-era sorcerer", sp: "m",
    status: "Deceased", arc: "culling", first: "Manga",
    bio: "A sorcerer of the Heian era, reincarnated in Tsumiki Fushiguro's body for the Culling Game. Obsessed with Sukuna, she uses Construction to build insects, armour and a perfect sphere. Sukuna, in Megumi's body, kills her, and Tsumiki with her."
  },
  {
    id: "hana", name: "Hana Kurusu", jp: "来栖 華", alt: ["Angel"], kind: "Jujutsu Sorcerer", role: "Culling Game player", sp: "m", canon: "check",
    status: "Active", arc: "culling", first: "Manga",
    bio: "A girl who shares her body with Angel, a Heian-era sorcerer. Angel's technique extinguishes other cursed techniques, which makes her vital to the plan to free Gojo from the Prison Realm. She is drawn to Megumi and fights for him against Sukuna."
  },
  {
    id: "takaba", name: "Fumihiko Takaba", jp: "高羽 史彦", kind: "Jujutsu Sorcerer", role: "Comedian", sp: "m",
    status: "Active", arc: "culling", first: "Manga",
    bio: "A struggling comedian who awakens in the Culling Game. His technique, Comedian, makes whatever he believes is funny come true. He holds Kenjaku in a long comedy duel during the final battle."
  }
];

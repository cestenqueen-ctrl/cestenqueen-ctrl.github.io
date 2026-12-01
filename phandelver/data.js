// Level 1 -> 2 content for the party. 2014 Player's Handbook rules only.
// Page numbers are from the 2014 PHB printing; check against the physical book.
window.LEVELUP = {
  campaign: "Lost Mine of Phandelver",
  players: [
    {
      id: "queef",
      name: "Queef",
      race: "Gnome",
      cls: "Druid",
      hitDie: "d8",
      fixedHp: 5,
      hitDice: "2d8",
      summary: "Wild Shape, pick a Druid Circle, one more spell slot and one more prepared spell.",
      dmOrder: 5,
      dmTime: "Longest. Two real choices: Circle, and which beasts they've seen.",
      steps: [
        {
          title: "Wild Shape",
          ref: "PHB p.66",
          body: `<p>As an action, turn into a beast you have <strong>seen before</strong>. You can do it <strong>twice</strong>, and you get both uses back after a short or long rest.</p>
<ul>
<li>At level 2: challenge rating <strong>1/4 or lower</strong>, and <strong>no flying or swimming speed</strong>.</li>
<li>Lasts up to <strong>1 hour</strong>. Bonus action to change back early.</li>
<li>You take the beast's HP. If the beast drops to 0, you pop back to your own HP; extra damage carries over.</li>
<li>No spellcasting while transformed. A spell you're already concentrating on keeps going.</li>
<li>You keep your Int, Wis and Cha, your skill and save proficiencies, and your class and race features.</li>
</ul>`,
          table: {
            caption: "Good level 2 shapes",
            head: ["Beast", "AC", "HP", "Speed", "Why"],
            rows: [
              ["Wolf", "13", "11", "40 ft", "Pack Tactics; bite can knock prone"],
              ["Panther", "12", "13", "50 ft, climb 40", "Fast, climbs, Pounce"],
              ["Giant wolf spider", "13", "11", "40 ft, climb 40", "Darkvision 60 ft, spider climb"],
              ["Giant badger", "10", "13", "30 ft, burrow 10", "Darkvision 30 ft, burrows"],
              ["Boar", "11", "11", "40 ft", "Charge; Relentless (drops to 1 HP once)"]
            ]
          },
          tip: `<strong>Gnome tip:</strong> Gnome Cunning (advantage on Int, Wis and Cha saves against magic) still works in beast form. Your darkvision doesn't, unless the beast has its own. The spider and badger do.`
        },
        {
          title: "Choose your Druid Circle",
          ref: "PHB p.67–69",
          body: `<p>Pick one. It's permanent and gives you more features at levels 6, 10 and 14.</p>`,
          choices: [
            {
              name: "Circle of the Land",
              ref: "PHB p.68",
              text: `<p>A spellcaster who stays in elf-shape and casts more.</p>
<ul>
<li><strong>Bonus Cantrip:</strong> learn one extra druid cantrip.</li>
<li><strong>Natural Recovery:</strong> once per day, during a short rest, get back one expended 1st-level spell slot.</li>
<li>At level 3 you pick a land (arctic, coast, desert, forest, grassland, mountain, swamp or Underdark) and get free always-prepared spells.</li>
</ul>`
            },
            {
              name: "Circle of the Moon",
              ref: "PHB p.69",
              text: `<p>A shapeshifter who fights in beast form.</p>
<ul>
<li><strong>Combat Wild Shape:</strong> Wild Shape as a <em>bonus action</em> instead of an action. While transformed, spend a spell slot as a bonus action to heal 1d8 HP per slot level.</li>
<li><strong>Circle Forms:</strong> beasts up to <strong>CR 1</strong> (still no flying or swimming), e.g. dire wolf (AC 14, 37 HP), brown bear (AC 11, 34 HP), giant spider (AC 14, 26 HP).</li>
</ul>`
            }
          ]
        },
        {
          title: "Spells",
          ref: "PHB p.65 (Druid table)",
          body: `<ul>
<li>1st-level spell slots: <strong>2 → 3</strong>.</li>
<li>Prepared spells each day = Wisdom modifier + druid level, so <strong>one more</strong> than before.</li>
<li>Cantrips stay at <strong>2</strong> (3 if you chose Circle of the Land).</li>
</ul>`
        }
      ],
      raceNote: "Gnomes get nothing new at level 2.",
      dmNotes: [
        "Wild Shape needs a beast they have <strong>seen</strong>. Count only beasts the party has actually met or seen on the road; the rest is your call.",
        "Circle of the Moon at level 2 is strong (37 HP dire wolf). Expect them to lean on it.",
        "Optional Tasha's feature in the files, <em>Wild Companion</em>, is <strong>not</strong> in the 2014 PHB. Skip unless you allow it."
      ]
    },
    {
      id: "scurv",
      name: "Scurv",
      race: "Human",
      cls: "Ranger",
      hitDie: "d10",
      fixedHp: 6,
      hitDice: "2d10",
      summary: "Pick a Fighting Style and start casting spells: two spells known, two slots.",
      dmOrder: 2,
      dmTime: "Medium. One quick choice plus two spells.",
      steps: [
        {
          title: "Choose a Fighting Style",
          ref: "PHB p.91",
          body: `<p>Pick one. It's permanent.</p>`,
          choices: [
            { name: "Archery", ref: "", text: `<p><strong>+2 to attack rolls</strong> with ranged weapons. The usual pick if you use a longbow.</p>` },
            { name: "Defense", ref: "", text: `<p><strong>+1 AC</strong> while you wear armor.</p>` },
            { name: "Dueling", ref: "", text: `<p><strong>+2 damage</strong> with a melee weapon held in one hand when you hold no other weapon.</p>` },
            { name: "Two-Weapon Fighting", ref: "", text: `<p>Add your ability modifier to the damage of your <strong>off-hand attack</strong> too.</p>` }
          ]
        },
        {
          title: "Spellcasting starts",
          ref: "PHB p.91",
          body: `<ul>
<li>You get <strong>two 1st-level spell slots</strong>. They come back on a long rest.</li>
<li>You <strong>know 2 spells</strong> from the ranger list. Rangers get no cantrips.</li>
<li>Your spellcasting ability is <strong>Wisdom</strong>.</li>
<li><strong>Spell save DC</strong> = 8 + 2 + your Wisdom modifier</li>
<li><strong>Spell attack</strong> = +2 + your Wisdom modifier</li>
</ul>`,
          table: {
            caption: "Ranger 1st-level spells",
            head: ["Spell", "What it does"],
            rows: [
              ["Hunter's Mark", "Bonus action. +1d6 damage to one target every time you hit it. Concentration."],
              ["Cure Wounds", "Touch, heal 1d8 + Wis."],
              ["Goodberry", "10 berries, each heals 1 HP and feeds someone for a day."],
              ["Hail of Thorns", "Next ranged hit also bursts 1d10 on everything within 5 ft."],
              ["Ensnaring Strike", "Next hit can restrain the target."],
              ["Fog Cloud", "20-ft sphere of fog that blocks sight."],
              ["Speak with Animals", "Talk to beasts for 10 minutes."],
              ["Longstrider", "+10 ft speed for an hour."],
              ["Jump", "Triple jump distance."],
              ["Alarm", "Warns you when something enters an area."],
              ["Animal Friendship", "Charm a beast."],
              ["Detect Magic", "Sense magic within 30 ft."],
              ["Detect Poison and Disease", "Sense poisons and diseases within 30 ft."]
            ]
          },
          tip: `<strong>Common pair:</strong> Hunter's Mark plus Cure Wounds or Goodberry. Each time you level up you can swap one known ranger spell for another.`
        }
      ],
      raceNote: "Humans get nothing new at level 2.",
      dmNotes: [
        "2014 rangers have no spellcasting focus. They need a component pouch for material components (Goodberry needs a sprig of mistletoe). Check Scurv's gear.",
        "The files also list Tasha's styles (Blind Fighting, Druidic Warrior, Thrown Weapon). <strong>Not 2014 PHB.</strong> Only the four on the player page are core.",
        "Tasha's <em>Spellcasting Focus</em> option is also in the files. Skip unless you allow it."
      ]
    },
    {
      id: "loffymorphus",
      name: "Loffymorphus",
      race: "Drow",
      cls: "Bard",
      hitDie: "d8",
      fixedHp: 5,
      hitDice: "2d8",
      summary: "Jack of All Trades, Song of Rest, one new spell and one more slot.",
      dmOrder: 3,
      dmTime: "Quick. Do both bards together; the steps are the same.",
      steps: [
        {
          title: "Jack of All Trades",
          ref: "PHB p.54",
          body: `<p>Add <strong>+1</strong> (half your proficiency bonus) to any ability check you're <em>not</em> already proficient in.</p>
<p><strong>This includes initiative.</strong> Add +1 to your initiative on your sheet now.</p>`
        },
        {
          title: "Song of Rest",
          ref: "PHB p.54",
          body: `<p>During a short rest, you and every ally who can hear you get an extra <strong>1d6 HP</strong> if they spend any Hit Dice.</p>`
        },
        {
          title: "Spells",
          ref: "PHB p.53 (Bard table)",
          body: `<ul>
<li>1st-level spell slots: <strong>2 → 3</strong>.</li>
<li>Learn <strong>1 new 1st-level bard spell</strong> (5 known now).</li>
<li>You may also <strong>swap</strong> one spell you know for another bard spell.</li>
<li>Cantrips stay at 2.</li>
</ul>`,
          tip: `<strong>Drow tip:</strong> at level 3 your Drow Magic gives you <em>Faerie Fire</em> free, once per long rest. Don't spend this pick on it. Healing Word, Dissonant Whispers, Sleep or Tasha's Hideous Laughter are good choices.`
        }
      ],
      raceNote: "Drow get nothing new at level 2. Faerie Fire arrives at level 3.",
      dmNotes: [
        "Tasha's <em>Magical Inspiration</em> is listed in the files as optional. <strong>Not 2014 PHB.</strong>",
        "Make sure they actually add Jack of All Trades to initiative. Players often miss it."
      ]
    },
    {
      id: "puck",
      name: "Puck",
      race: "High elf",
      cls: "Bard",
      hitDie: "d8",
      fixedHp: 5,
      hitDice: "2d8",
      summary: "Jack of All Trades, Song of Rest, one new spell and one more slot.",
      dmOrder: 4,
      dmTime: "Quick. Same steps as Loffymorphus.",
      steps: [
        {
          title: "Jack of All Trades",
          ref: "PHB p.54",
          body: `<p>Add <strong>+1</strong> (half your proficiency bonus) to any ability check you're <em>not</em> already proficient in.</p>
<p><strong>This includes initiative.</strong> Add +1 to your initiative on your sheet now.</p>`
        },
        {
          title: "Song of Rest",
          ref: "PHB p.54",
          body: `<p>During a short rest, you and every ally who can hear you get an extra <strong>1d6 HP</strong> if they spend any Hit Dice.</p>`
        },
        {
          title: "Spells",
          ref: "PHB p.53 (Bard table)",
          body: `<ul>
<li>1st-level spell slots: <strong>2 → 3</strong>.</li>
<li>Learn <strong>1 new 1st-level bard spell</strong> (5 known now).</li>
<li>You may also <strong>swap</strong> one spell you know for another bard spell.</li>
<li>Cantrips stay at 2.</li>
</ul>`,
          tip: `<strong>Party tip:</strong> Loffymorphus gets Faerie Fire free at level 3, so pick something different. Healing Word is a bonus action and gets downed allies up from 60 ft away.`
        }
      ],
      raceNote: "High elves get nothing new at level 2. Your wizard cantrip stays the same.",
      dmNotes: [
        "Two bards: nudge them toward different spells so the party has variety.",
        "Tasha's <em>Magical Inspiration</em> is optional and not 2014 PHB."
      ]
    },
    {
      id: "ripley",
      name: "Lord Camon Ripley",
      race: "Half-elf",
      cls: "Rogue",
      hitDie: "d8",
      fixedHp: 5,
      hitDice: "2d8",
      summary: "Cunning Action: Dash, Disengage or Hide as a bonus action every turn.",
      dmOrder: 1,
      dmTime: "Fastest. Good one to start with.",
      steps: [
        {
          title: "Cunning Action",
          ref: "PHB p.96",
          body: `<p>On each of your turns in combat, you can take one of these as a <strong>bonus action</strong>:</p>
<ul>
<li><strong>Dash</strong>: move double.</li>
<li><strong>Disengage</strong>: leave melee without opportunity attacks.</li>
<li><strong>Hide</strong>: make a Stealth check to hide.</li>
</ul>`,
          tip: `<strong>How to use it:</strong> stab and Disengage away, or Hide, then attack from hiding with advantage to get your Sneak Attack.`
        },
        {
          title: "What doesn't change",
          ref: "PHB p.95 (Rogue table)",
          body: `<p>Sneak Attack stays at <strong>1d6</strong>; it goes up at level 3. Expertise and Thieves' Cant stay the same. No spells.</p>`
        }
      ],
      raceNote: "Half-elves get nothing new at level 2.",
      dmNotes: [
        "Remind them: Cunning Action is the whole level. Make sure they know Hide needs cover or being out of sight first."
      ]
    }
  ],
  everyone: [
    {
      title: "Level and XP",
      ref: "PHB p.15",
      body: `<p>Change your level to <strong>2</strong>. Level 2 starts at <strong>300 XP</strong>; level 3 is at 900 XP.</p>`
    },
    {
      title: "Hit points",
      ref: "PHB p.15",
      hp: true
    },
    {
      title: "Hit Dice",
      ref: "PHB p.15",
      hitDiceStep: true
    },
    {
      title: "Proficiency bonus",
      ref: "PHB p.15",
      body: `<p>Stays at <strong>+2</strong>. It goes up to +3 at level 5.</p>`
    }
  ],
  dmEveryone: [
    "<strong>Everyone rolls HP</strong>: their class Hit Die + Con modifier, minimum 1. Watch the rolls.",
    "<strong>House rule: the gain goes on current HP too</strong>, not just max HP. (RAW only raises the max.)",
    "<strong>Proficiency stays +2</strong>, so nobody's attack bonus, save DC or skills change.",
    "<strong>Nobody's race gives anything at level 2.</strong> Drow get Faerie Fire at 3.",
    "The rules files mix in Tasha's optional features. The player pages leave them out; each is flagged in your notes below."
  ]
};

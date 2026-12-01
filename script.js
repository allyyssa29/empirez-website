document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;

    const el = document.querySelector(id);

    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  })
);


// =====================================================
// SERVER TIPS
// =====================================================

const tipData = {

  getting: {
    title: "Getting Started",
    html: `
      <h4>Server Info</h4>

      <p>
        <b>EmpireZ : Star Wars : PVE</b><br>
        IP Address: 64.20.63.70:2502
      </p>

      <p>
        <b>EmpireZ : Star Wars : PVP Raid</b><br>
        IP Address: 64.20.63.70:2302
      </p>

      <h4>Update Mods</h4>

      <ul>
        <li>See announcements for what mods updated.</li>
        <li>Type in the mod name.</li>
        <li>Click the down arrow, then the 3 dots for that mod.</li>
        <li>Click repair.</li>
      </ul>

      <h4>Commands</h4>

      <p>
        <b>!tips</b> — Links to all server tips categories<br>
        <b>!clip</b> — Link to clipping software
      </p>

      <h4>Other Tips</h4>

      <ul>
        <li>Use a wrench to flip your speeder.</li>
        <li>Auto-Run feature available.</li>
        <li>No PvP in the PVE area — DMG OFF.</li>
        <li>No building in military areas or POIs.</li>
        <li>A buried stash lasts 14 days.</li>
        <li>Press M in game and use the info tab for more details.</li>
        <li>Storage/Tents/Walls/Crates last 7 days without a flag.</li>
      </ul>

      <p class="tip-note">
        Lost items: Admins cannot compensate lost items without proof.
        Take video clips.
      </p>
    `
  },


  factions: {
    title: "Factions & Territories",
    html: `
      <ul>
        <li>A flag kit must be placed and fully built within 7 days.</li>
        <li>Flags cover a 60m radius.</li>
        <li>1 flag per group.</li>
        <li>Maximum group size: 15 players.</li>
        <li>Sub groups are enabled.</li>
        <li>Bases may only be taken over after the flag has fully despawned.</li>
        <li>All door locks must also be despawned.</li>
        <li>If unsure whether a base is clear, ask an admin before acting.</li>
        <li>Flags automatically assign to your group when built.</li>
        <li>Storage/Tents/Walls/Crates last 7 days without a flag.</li>
        <li>A buried stash lasts 14 days.</li>
      </ul>
    `
  },


  traders: {
    title: "Traders",
    html: `
      <h4>Full Trader</h4>

      <ul>
        <li>Both EmpireZ servers feature a fully stocked trader.</li>
        <li>Buy and sell gear, weapons, building supplies, vehicles, and other survival essentials.</li>
      </ul>

      <h4>Important Notes</h4>

      <ul>
        <li>Do not leave ships at trader when logging off.</li>
        <li>Use one of the 3 garages at trader for proper ship storage.</li>
      </ul>
    `
  },


  events: {
    title: "World Events",
    html: `
      <ul>

        <li>
          <b>Jawa Crate — Tier 4:</b>
          Notification plays and a map marker appears.
        </li>

        <li>
          <b>Krennic & Mando Ships:</b>
          Random map spawns; more frequent in PvP zones; no announcement.
        </li>

        <li>
          <b>TIE Fighter Wrecks:</b>
          Any tier; increased frequency in PvP zones.
        </li>

        <li>
          <b>Mando Safes:</b>
          Tier 3–4 military.
        </li>

        <li>
          <b>Loot Droids (Black):</b>
          Tier 3–4 military.
        </li>

        <li>
          <b>Loot Droids (Color):</b>
          Any military tier.
        </li>

      </ul>
    `
  },


  force: {
    title: "Force Powers",
    html: `
      <p>
        <i>Must be purchased in this order.</i>
      </p>

      <ul>
        <li>Force Push — 10 Sith + 10 Jedi Medallions (F1)</li>
        <li>Force Heal — 25 Sith + 25 Jedi Medallions (F3)</li>
        <li>Force Shield — 35 Sith + 35 Jedi Medallions (F4)</li>
        <li>Force Invisibility — 65 Sith + 65 Jedi Medallions (F10)</li>
        <li>Force Jump — 75 Sith + 75 Jedi Medallions (F8)</li>
        <li>Force Speed — 100 Sith + 100 Jedi Medallions (F7)</li>
      </ul>

      <p>
        Collect medallions, give them to the droid, and keep the receipt.
        Force powers apply after a restart.
      </p>

      <p>
        A “True Sith” or “True Jedi” chat tag is added after all Force
        powers are acquired. Open a ticket with proof of the last power.
      </p>
    `
  },


  loot: {
    title: "Loot Tiers",
    html: `
      <h4>Tier 1–3</h4>

      <p>
        Armor: Rebels, Clones, Stormtroopers, Bounty Hunters, Mandos,
        Smugglers, Tusken Raiders.<br>
        Weapons: x1–x2.
      </p>

      <h4>Tier 3–4</h4>

      <p>
        Weapons x3, Loot Droids, Mando Safes.
      </p>

      <h4>Tier 4 — PvP Zones</h4>

      <p>
        Rare armor variants, ammo x4, NBC filters/clothing,
        DC-15a + mags, E-5 + mags, DLT mags, 30-round mags,
        AKM, Commando backpacks, suppressors & ACOGs,
        M79/ASVAL, Mando crates, Loot Droids, extra TIE wrecks,
        Jawa crate loot, gold/chrome Mando parts,
        exclusive Level 2 clothing sets.
      </p>

      <h4>Imperial Base</h4>

      <p>
        Weapons x4, ammo x4, Kyber Crystals, Empty Datacards,
        Star Maps, Bunker Charges, Clone Commanders.
      </p>

      <h4>Crash & Ship Loot</h4>

      <p>
        TIE Fighter Wrecks can contain everything from water bottles
        to artifacts, weapons and valuables.

        Krennic Ship & Razorcrest can contain Empty Chain Code or Datapad.
      </p>
    `
  },


  storage: {
    title: "Storage & Crafting",
    html: `
      <p>
        All custom storage containers hold <b>1,000 slots</b>.
        Exception: Wood Crate uses vanilla storage.
    </p>

    <h4>Crafting Recipes</h4>

    <ul>
      <li>Han Storage — Han Carbonite + Hammer</li>
      <li>Wood Crate — Planks + Nails</li>
      <li>Locker — 10× Sheet Metal + 70× Nails</li>
      <li>Gun Wall — 6× Sheet Metal + 70× Nails</li>
      <li>Gear Stand — 1× Log + 70× Nails</li>
      <li>All Other Storage — 2× Sheet Metal + Box of Nails</li>
    </ul>

    <img
      src="storagecrafting.jpg"
      alt="EmpireZ Storage Crafting Guide"
      class="artifact-guide"
    >
  `
},


  artifact: {
    title: "Artifact Crafting",
    html: `
      <h4>Grey Order Saber</h4>

      <ul>
        <li>
          Yellow Kyber Crystal + Sword → Grey Order Lightsaber
        </li>

        <li>
          Grey Order Lightsaber + Yellow Kyber Crystal →
          Overkill Grey Order Lightsaber
        </li>
      </ul>

      <h4>Swords</h4>

      <ul>
        <li>
          Black Kyber Crystal + Sword → Sith Warblade
        </li>

        <li>
          Crimson Kyber Crystal + Crimson Nightsister Sword
        </li>

        <li>
          Purple Kyber Crystal + Sword → Jedi Force Blade
        </li>
      </ul>

      <h4>Nightsister</h4>

      <p>
        Nightsister Force Crystal + Mime Mask → Darth Maul Mask
      </p>

      <h4>Vibroblades</h4>

      <p>
        Pink Kyber Crystal + Machete → Vibroblade<br>
        Orange Kyber Crystal + Machete → Vibroblade
      </p>

      <img
        src="artifactcrafting.jpg"
        alt="EmpireZ Artifact Crafting Guide"
        class="artifact-guide"
    >
    `
  },


  ships: {
    title: "Ships & Speeders",
    html: `
      <h4>Speeders</h4>

      <p>
        Mini Speeder Bike •
        Endor Speeder Bike •
        Endor Speeder Bike (Red/Green/Blue) •
        Hover Bike •
        Bloodfin Speeder •
        Rey's Speeder •
        Solo StarWars Speeder (2 seater)
      </p>

      <h4>Fighters & Small Ships</h4>

      <p>
        TIE Fighter •
        TIE Interceptor •
        TIE Silencer •
        Royal TIE Fighter •
        Snow Speeder •
        Recon Speeder •
        Trident Fighter •
        X-Wing T-70 (OG/Teal/Red) •
        Partisan X-Wing •
        Black One •
        The Pink One •
        Scimitar •
        Soulless
      </p>

      <h4>Transports</h4>

      <p>
        FreckTransport • Imperial Shuttle
      </p>

      <h4>LAAT Dropships</h4>

      <p>
        LAAT Dropship Blue •
        Green •
        Black N White Partisan •
        Shock Battalion •
        187th Infantry Battalion •
        Desert Camo
      </p>
    `
  },


  quests: {
    title: "Quests",
    html: `
      <ul>

        <li>Imperial Keycard → Opens Imperial Bunker</li>

        <li>
          Ion Charge → Opens Hoth Bunker + Mando Bunker
        </li>

        <li>
          Starmap (Red/Blue/Green) + Empty Data Card →
          Unlock Loot Droids
        </li>

        <li>
          Chain Codes + Datapad → Unlock Mando Safes
        </li>

        <li>
          Blue Kyber + Blue Kyber →
          Jedi Holocron → Jedi Hideout
        </li>

        <li>
          Red Kyber + Red Kyber →
          Sith Holocron → Sith Temple
        </li>

        <li>
          Green Kyber + Green Kyber →
          Nihilus Holocron → Mustafar Temple
        </li>

      </ul>
    `
  }

};


// =====================================================
// SERVER TIPS CLICKABLE CARDS
// =====================================================

const tipPanel = document.getElementById("tip-panel");

if (tipPanel) {

  document.querySelectorAll("#tips .tip-card").forEach(btn => {

    btn.addEventListener("click", () => {

      const d = tipData[btn.dataset.tip];

      if (!d) return;

      document.querySelectorAll("#tips .tip-card").forEach(b =>
        b.classList.remove("active")
      );

      btn.classList.add("active");

      document.getElementById("tip-title").textContent = d.title;
      document.getElementById("tip-content").innerHTML = d.html;

      tipPanel.hidden = false;

      tipPanel.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    });

  });


  const tipClose =
    document.querySelector("#tip-panel .tip-close");

  if (tipClose) {

    tipClose.addEventListener("click", () => {

      tipPanel.hidden = true;

      document.querySelectorAll("#tips .tip-card").forEach(b =>
        b.classList.remove("active")
      );

    });

  }

}


// =====================================================
// HC OUTPOST
// =====================================================

const outpostData = {

  bases: {
    title: "Custom Bases",
  html: `
    <h4>How to Purchase</h4>

    <p>
      To purchase a custom base, please make a ticket and we will come
      place it for you.
    </p>

    <p>
      If you decide to return a purchased custom base, you'll receive
      <b>50% of the original price back.</b>
    </p>

    <p>
      <b>One custom base per member in a group.</b>
    </p>

    <a
      class="button"
      href="https://discord.com/channels/1171005376196517918/1351331443363811418"
      target="_blank"
      rel="noopener noreferrer"
    >
      VIEW CUSTOM BASES
    </a>
  `
},


  store: {
    title: "Admin Store",
    html: `

      <h4>How to Make a Purchase</h4>

      <p>
        Open a ticket and tell us what you'd like to buy.
        Feel free to ask any questions!
      </p>

      <p>
        <i>
          If you see a static ship on the map you'd like to purchase,
          just ask — we have many more that aren't currently on display.
        </i>
      </p>

      <p>
        Have a suggestion for a new item? Let us know!
      </p>

      <p class="tip-note">
        ⚠️ Griefing or dismantling the shop = IMMEDIATE BAN<br>
        ⚠️ All items are non-refundable.
      </p>

      <h4>Admin Shop Price List</h4>

      <p>
        <i>
          All prices are listed in Trade Federation Coins (TF Coins).
        </i>
      </p>

      <h4>Ships</h4>

      <ul>
        <li>
          <b>All Static Ships</b> — 800 TF Coins
        </li>
      </ul>

      <h4>Posters & Custom Items</h4>

      <ul>

        <li>
          <b>Posters</b> — 25 TF Coins
        </li>

        <li>
          <b>Large Posters</b> — 50 TF Coins
        </li>

        <li>
          <b>Custom Poster</b> — 300 TF Coins
          <br>
          Star Wars-related artwork or a sign. No profanity.
          <br><br>
          <small>
            1024×512 — Rectangle Frame
          </small>
          <br>
          <small>
            512×512 or 1024×1024 — Square Frame
          </small>
        </li>

        <li>
          <b>Custom Flag</b> — 300 TF Coins
        </li>

      </ul>

      <h4>Decorations & Statics</h4>

      <ul>

        <li>
          <b>Buff Yoda</b> — 300 TF Coins
        </li>

        <li>
          <b>Holo Table</b> — 150 TF Coins
        </li>

        <li>
          <b>Floating Rock</b> — 150 TF Coins
        </li>

        <li>
          <b>Landing Pad (Gray)</b> — 500 TF Coins
        </li>

        <li>
          <b>Carbonite</b> — 100 TF Coins
        </li>

        <li>
          <b>Helmet Stakes</b> — 50 TF Coins
        </li>

        <li>
          <b>Static Droids</b> — 100 TF Coins
        </li>

        <li>
          <b>Mythosaur Skull</b> — 75 TF Coins
        </li>

        <li>
          <b>Jabba's Palace Skull</b> — 75 TF Coins
        </li>

        <li>
          <b>Banners</b> — 50 TF Coins
        </li>

        <li>
          <b>Jedi Statue</b> — 100 TF Coins
        </li>

        <li>
          <b>Static Jawa</b> — 50 TF Coins
        </li>

        <li>
          <b>Static Darth Grogu</b> — 100 TF Coins
        </li>

        <li>
          <b>Felusia Flowers</b> — 75 TF Coins
        </li>

        <li>
          <b>Dragon Skeleton</b> — 150 TF Coins
        </li>

        <li>
          <b>Control Screens</b> — 50 TF Coins
        </li>

      </ul>

    `
  }

};


// =====================================================
// HC OUTPOST CLICKABLE CARDS
// =====================================================

const outpostPanel =
  document.getElementById("outpost-panel");

if (outpostPanel) {

  document.querySelectorAll("#outpost .outpost-card").forEach(btn => {

    btn.addEventListener("click", () => {

      const d = outpostData[btn.dataset.outpost];

      if (!d) return;

      document.querySelectorAll("#outpost .outpost-card").forEach(b =>
        b.classList.remove("active")
      );

      btn.classList.add("active");

      document.getElementById("outpost-title").textContent =
        d.title;

      document.getElementById("outpost-content").innerHTML =
        d.html;

      outpostPanel.hidden = false;

      outpostPanel.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    });

  });


  const outpostClose =
    document.querySelector("#outpost-panel .outpost-close");

  if (outpostClose) {

    outpostClose.addEventListener("click", () => {

      outpostPanel.hidden = true;

      document.querySelectorAll("#outpost .outpost-card").forEach(b =>
        b.classList.remove("active")
      );

    });

  }

}


// =====================================================
// MEDIA GALLERY LIGHTBOX
// =====================================================

const mediaLightbox =
  document.getElementById("media-lightbox");

const mediaLightboxImage =
  document.getElementById("media-lightbox-image");

const mediaLightboxTitle =
  document.getElementById("media-lightbox-title");

const mediaLightboxClose =
  document.querySelector(".media-lightbox-close");


if (mediaLightbox && mediaLightboxImage) {

  document.querySelectorAll(".media-item").forEach(item => {

    item.addEventListener("click", () => {

      mediaLightboxImage.src =
        item.dataset.full;

      mediaLightboxImage.alt =
        item.dataset.title || "EmpireZ media";

      if (mediaLightboxTitle) {

        mediaLightboxTitle.textContent =
          item.dataset.title || "";

      }

      mediaLightbox.hidden = false;

      document.body.style.overflow =
        "hidden";

    });

  });


  const closeMediaLightbox = () => {

    mediaLightbox.hidden = true;

    mediaLightboxImage.src = "";

    document.body.style.overflow = "";

  };


  if (mediaLightboxClose) {

    mediaLightboxClose.addEventListener(
      "click",
      closeMediaLightbox
    );

  }


  mediaLightbox.addEventListener("click", e => {

    if (e.target === mediaLightbox) {

      closeMediaLightbox();

    }

  });


  document.addEventListener("keydown", e => {

    if (
      e.key === "Escape" &&
      !mediaLightbox.hidden
    ) {

      closeMediaLightbox();

    }

  });

}


// =====================================================
// GEAR GUIDE
// =====================================================

const gearData = {

  tier1: {
    title: "",
    html: `
      <div class="gear-image-list">
        <img src="tier1armor.jpg" alt="Tier 1 Armor">
        <img src="tier1armortwo.jpg" alt="Tier 1 Armor">
        <img src="tier1armorthree.jpg" alt="Tier 1 Armor">
      </div>
    `
  },

  tier2: {
    title: "",
    html: `
      <div class="gear-image-list">
        <img src="tier2armor.jpg" alt="Tier 2 Armor">
        <img src="tier2armortwo.jpg" alt="Tier 2 Armor">
        <img src="tier2armorthree.jpg" alt="Tier 2 Armor">
        <img src="tier2armorfour.jpg" alt="Tier 2 Armor">
        <img src="tier2armorfive.jpg" alt="Tier 2 Armor">
        <img src="tier2armorsix.jpg" alt="Tier 2 Armor">
        <img src="tier2armorseven.jpg" alt="Tier 2 Armor">
        <img src="tier2armoreight.jpg" alt="Tier 2 Armor">
        <img src="tier2armornine.jpg" alt="Tier 2 Armor">
        <img src="tier2armorten.jpg" alt="Tier 2 Armor">
        <img src="tier2armoreleven.jpg" alt="Tier 2 Armor">
        <img src="tier2armortwelve.jpg" alt="Tier 2 Armor">
        <img src="tier2armorthirteen.jpg" alt="Tier 2 Armor">
      </div>
    `
  },

  tier3: {
    title: "",
    html: `
      <div class="gear-image-list">
        <img src="tier3armor.jpg" alt="Tier 3 Armor">
        <img src="tier3armor2.jpg" alt="Tier 3 Armor">
        <img src="tier3armor3.jpg" alt="Tier 3 Armor">
      </div>
    `
  },

  achievement: {
    title: "",
    html: `
      <div class="gear-image-list">
        <img src="achievementarmor.jpg" alt="Achievement Armor">
      </div>
    `
  },

  nbc: {
    title: "",
    html: `
      <div class="gear-image-list">
        <img src="nbcgear.jpg" alt="NBC Gear">
      </div>
    `
  }

};


// =====================================================
// GEAR GUIDE CLICKABLE CARDS
// =====================================================

const gearPanel =
  document.getElementById("gear-panel");

if (gearPanel) {

  document.querySelectorAll("#gear .gear-card").forEach(btn => {

    btn.addEventListener("click", () => {

      const d =
        gearData[btn.dataset.gear];

      if (!d) return;

      document.querySelectorAll("#gear .gear-card").forEach(b =>
        b.classList.remove("active")
      );

      btn.classList.add("active");

      document.getElementById("gear-title").textContent =
        d.title;

      document.getElementById("gear-content").innerHTML =
        d.html;

      gearPanel.hidden = false;

      gearPanel.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    });

  });


  const gearClose =
    document.querySelector("#gear-panel .gear-close");

  if (gearClose) {

    gearClose.addEventListener("click", () => {

      gearPanel.hidden = true;

      document.querySelectorAll("#gear .gear-card").forEach(b =>
        b.classList.remove("active")
      );

    });

  }

}


// =====================================================
// COLLECTIBLES
// =====================================================

const collectibleData = {

  legos: {
  title: "LEGO Collection",
  html: `
    <div class="collectible-list">
      <ul>
        <li>Amidala Lego</li>
        <li>B1 Droid Lego</li>
        <li>Boba Fett Lego</li>
        <li>Chewy Lego</li>
        <li>Cracked Helmet Kylo Lego</li>
        <li>Darth Grogu Lego</li>
        <li>Greedo Lego</li>
        <li>Jango Fett Lego</li>
        <li>Jedi Guard Lego</li>
        <li>Ahsoka Lego</li>
        <li>Anakin Lego</li>
        <li>Burnt Anakin Lego</li>
        <li>C3PO Lego</li>
        <li>Clonetrooper Lego</li>
        <li>Com Cody Lego</li>
        <li>Kylo Ren Lego</li>
        <li>Luke Lego</li>
        <li>Darth Maul Lego</li>
        <li>Obiwan Lego</li>
        <li>R2D2 Lego</li>
        <li>Rey Lego</li>
        <li>Vader Lego</li>
        <li>Yoda Lego</li>
        <li>Blue Milk Luke Lego</li>
        <li>Nihulus Lego</li>
        <li>Pretorian Guard Lego</li>
        <li>Red Mando Lego</li>
        <li>Sabine Lego</li>
        <li>Silver3po Lego</li>
        <li>Skull Mando Lego</li>
        <li>Spider Maul Lego</li>
        <li>Starkiller Lego</li>
        <li>SwimTrooper Lego</li>
        <li>Gold Xwing Lego</li>
        <li>Chrome Xwing Lego</li>
        <li>Jawa Lego</li>
        <li>Tie Pilot Lego</li>
        <li>Rebel Pilot Lego</li>
        <li>Han Solo Lego</li>
        <li>IG88 Lego</li>
      </ul>

      <img
        src="data:image/webp;base64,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"
        alt="EmpireZ LEGO Collection"
        class="lego-collection-image"
      >

    </div>
  `
},


  cards: {
    title: "Trading Cards",
    html: `
      <p class="tip-note">
        Trading card information coming soon.
      </p>
    `
  },


  sabers: {
  title: "Saber Collection",
  html: `
    <div class="saber-collection">

      <h4>Lightsabers</h4>
      <p class="saber-note">
        Collect both the <b>Overkill</b> and <b>Non-Overkill</b> versions unless otherwise noted.
      </p>

      <ul class="saber-list">
        <li>Ahsoka Tano Lightsaber</li>
        <li>Anakin Lightsaber</li>
        <li>Cannibal Lightsaber</li>
        <li>Count Dooku Lightsaber</li>
        <li>Darksaber <span>(Normal Version Only)</span></li>
        <li>Darth Grogu Lightsaber</li>
        <li>Ezra Lightsaber</li>
        <li>Grey Order Lightsaber</li>
        <li>Harlon Lightsaber</li>
        <li>Inquisitor Lightsaber</li>
        <li>Kylo Lightsaber</li>
        <li>Luke Skywalker Lightsaber</li>
        <li>Mace Windu Lightsaber</li>
        <li>Malgus Lightsaber</li>
        <li>Maul Lightsaber</li>
        <li>Nihilus Lightsaber</li>
        <li>Obi-Wan Lightsaber</li>
        <li>Palpatine Lightsaber</li>
        <li>Plo Kloons Lightsaber</li>
        <li>Poison Lightsaber</li>
        <li>Revan Blue Lightsaber</li>
        <li>Rey Skywalker Lightsaber</li>
        <li>Sith Lightsaber</li>
        <li>Starkiller Lightsaber</li>
        <li>Talon Lightsaber</li>
        <li>Vader Lightsaber</li>
        <li>Yoda Lightsaber</li>
        <li>Bane Lightsaber</li>
        <li>Ventress Lightsaber</li>
      </ul>


      <h4>Achievement Sabers</h4>

      <ul class="saber-list achievement-sabers">
        <li>Holloween Lightsaber</li>
        <li>Leia Lightsaber</li>
        <li>Luke Guard Lightsaber</li>
        <li>Revan Purple Lightsaber</li>
        <li>Pink Lightsaber</li>
        <li>Revan Red Lightsaber</li>
        <li>Darksaber <span>(Overkill Version Only)</span></li>
        <li>StellanGios Lightsaber</li>
        <li>Sarin Lightsaber</li>
      </ul>


      <h4>Admin Sabers</h4>

      <ul class="saber-list admin-sabers">
        <li>Lyss' Doublesided Darksaber</li>
        <li>Darth Grogu's Single Blade Saber</li>
        <li>Darth Grogu's Double Bladed Saber</li>
        <li>Freddy's Lightsaber</li>
        <li>Craze's Lightsaber</li>
        <li>Bumsaber</li>
      </ul>


      <div class="saber-challenge">
        <h4>Custom Saber Challenge</h4>

        <p>
          Be the <b>first person to complete the Lightsaber collection</b>,
          including both the Overkill and Non-Overkill versions of each
          applicable saber, and win your own <b>custom saber!</b>
        </p>

        <p>
          Achievement and Admin Sabers are <b>not required</b> to complete
          the challenge.
        </p>

        <p>
          Think you've completed it? Make a ticket and staff will verify
          your collection.
        </p>
      </div>

    </div>
  `
}

};


// =====================================================
// COLLECTIBLES CLICKABLE CARDS
// =====================================================

const collectiblesPanel =
  document.getElementById("collectibles-panel");

if (collectiblesPanel) {

  document
    .querySelectorAll("#collectibles .collectible-card")
    .forEach(btn => {

      btn.addEventListener("click", () => {

        const d =
          collectibleData[btn.dataset.collectible];

        if (!d) return;

        document
          .querySelectorAll("#collectibles .collectible-card")
          .forEach(b =>
            b.classList.remove("active")
          );

        btn.classList.add("active");

        document.getElementById(
          "collectibles-title"
        ).textContent = d.title;

        document.getElementById(
          "collectibles-content"
        ).innerHTML = d.html;

        collectiblesPanel.hidden = false;

        collectiblesPanel.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });

      });

    });


  const collectiblesClose =
    document.querySelector(
      "#collectibles-panel .collectibles-close"
    );

  if (collectiblesClose) {

    collectiblesClose.addEventListener("click", () => {

      collectiblesPanel.hidden = true;

      document
        .querySelectorAll("#collectibles .collectible-card")
        .forEach(b =>
          b.classList.remove("active")
        );

    });

  }

}

// =====================================================
// RULES
// =====================================================

const rulesData = {

  pve: {
    title: "PVE Server Rules",
    html: `

      <div class="server-rules">

        <h4>Gameplay & Conduct</h4>
        <ul>
          <li>Do not touch, take, or loot another player's items or base without permission.</li>

          <li>Blocking players in PvE, including movement, vision, interactions, or entry/exit, will result in a warning.</li>

          <li>Following players and being a nuisance is not allowed.</li>

          <li>For locked containers, whoever opens the container first owns the contents.</li>

          <li>Blocking containers, stealing contents, or piggybacking into locked areas is prohibited.</li>

          <li>Items disappearing shortly before a server restart will not be compensated due to DayZ limitations.</li>

          <li>Players with CF Tools access may not use those tools on this server.</li>

          <li>No combat logging. Your character will remain on the server for 5 minutes if you combat log.</li>
        </ul>


        <h4>Basebuilding</h4>
        <ul>
          <li>You must be in a group and place a flagpole. Solo groups are allowed.</li>

          <li>One flag per group.</li>

          <li>One custom base per player within a group.</li>

          <li>No building in No-Build Zones. These are typically military and POI areas, and the server will prevent placement.</li>

          <li>Cover all windows to prevent glitch theft.</li>

          <li>No compensation will be given for open bases, including uncovered windows.</li>
        </ul>


        <h4>Bunkers</h4>
        <ul>
          <li>Keycard bunkers close after 1 minute.</li>

          <li>Explosive bunkers reset on server restart.</li>

          <li>
            The Imperial Base exit is located at the far end,
            upstairs in the hangar.
          </li>

          <li>
            Use the catwalk computer to teleport out of the
            Imperial Base.
          </li>
        </ul>


        <h4>Loot Cycling</h4>

        <p>
          Loot cycling is not allowed. Unwanted loot must be
          properly disposed of.
        </p>

        <ul>
          <li>Place unwanted items on a dead zombie.</li>
          <li>Or destroy the unwanted items by shooting them.</li>
        </ul>


        <h4>Vehicles</h4>
        <ul>
          <li>Garages can be purchased at the Trader.</li>

          <li>
            Vehicles impound after 20 hours. Impounded vehicles
            return to the last garage they were stored in.
          </li>

          <li>
            Vehicles without a last garage despawn after 24 hours.
          </li>

          <li>
            Vehicles ruined from being submerged automatically
            return to their last garage.
          </li>

          <li>
            Insurance can be purchased while viewing the vehicle
            in the garage. After purchasing insurance, the vehicle
            can be repaired.
          </li>

          <li>Vehicles can be flipped with a wrench.</li>

          <li>
            Stuck vehicles can be pushed or rammed with another
            vehicle to get them unstuck.
          </li>

          <li>
            Do not travel outside the map boundary. Vehicles,
            loot, and other items do not save outside the map
            boundary and may despawn.
          </li>

          <li>
            Compensation for items lost outside the map boundary
            requires a clip showing what was lost and how.
          </li>

          <li>
            If you end up under the map, fly to the landing pad
            marked on the map. Put your ship in the garage,
            relog, and retrieve the ship from a garage on the
            surface.
          </li>

          <li>
            Open a ticket for vehicle-related issues not covered
            here. Compensation requires a clip showing what was
            lost and how.
          </li>

          <li>
            Do not open tickets for missing vehicles caused by
            timer miscalculation.
          </li>

          <li>
            Do not take other players' vehicles or items.
          </li>

          <li>
            No compensation will be given for vehicles or items
            left unlocked.
          </li>
        </ul>

        <div class="rule-note">
          <b>Server Crash Exception</b>
          <p>
            If the server crashes, open a ticket and staff will
            help locate your speeder or ship.
          </p>
        </div>


        <h4>Factions</h4>
        <ul>
          <li>
            Once you join a faction, you are locked into that
            faction. You may request to leave, but you cannot
            rejoin the faction you leave.
          </li>

          <li>
            While holding a faction leadership role, if you are
            inactive for 5 days without informing an admin, you
            will be removed from that role and someone else will
            take over.
          </li>

          <li>
            Faction leadership will be reviewed and re-voted
            every 2 months to ensure active leadership.
          </li>

          <li>
            Factions are intended to build communities, form
            alliances, and support one another. Harassment,
            targeting, or driving players away from the server
            will not be tolerated.
          </li>
        </ul>

      </div>
    `
  },


  pvp: {
    title: "PVP Raid Server Rules",
    html: `

      <div class="server-rules">

        <h4>Gameplay & Conduct</h4>
        <ul>
          <li>The server restarts every 4 hours.</li>

          <li>A clip is required for compensation.</li>

          <li>
            Loot cycling is not allowed. Dispose of unwanted loot
            by placing it on a dead zombie or destroying it.
          </li>
        </ul>

        <div class="rule-note">
          <b>Tickets</b>
          <p>
            Clearly state the issue when opening a ticket.
            Verbal abuse may result in loss of ticket privileges.
          </p>
        </div>


        <h4>Vehicles</h4>
        <ul>
          <li>Garages are available at the Trader.</li>

          <li>
            Vehicles return to their last garage through impound
            after 20 hours of inactivity.
          </li>

          <li>
            Vehicles without a last garage despawn after 24 hours.
          </li>

          <li>
            Submerged or ruined vehicles return to their last
            garage automatically.
          </li>

          <li>
            Insurance is available and allows vehicle repair
            after purchase.
          </li>
        </ul>


        <h4>Raiding</h4>
        <ul>
          <li>Raiding is explosives and doors only.</li>

          <li>
            Bases and rooms must be raidable by door.
            No glitch or exploit building.
          </li>

          <li>
            Unraidable sections may be removed by admins
            without warning.
          </li>

          <li>Door stacking is allowed.</li>

          <li>
            There must be a visible gap between stacked doors.
          </li>

          <li>
            Raid alert systems are available at the Trader.
            Discord alerts require a personal Discord.
            Optional in-game alerts are also available.
          </li>

          <li>
            Tents can be raided by cutting codelocks with a
            Fusion Cutter. This applies to tent locks only.
          </li>

          <li>
            Vanilla watchtowers are disabled due to exploits.
          </li>

          <li>
            Use crafted raid ladders made with sheet metal
            and a pipe.
          </li>

          <li>
            No raiding by stacking objects, except for
            raid ladders.
          </li>
        </ul>


        <h4>Basebuilding</h4>
        <ul>
          <li>
            You must create a group and place a flagpole.
            Solo groups are allowed.
          </li>

          <li>
            Groups with no members will despawn.
          </li>

          <li>
            Cover all windows to prevent glitch theft.
          </li>

          <li>One flag per group.</li>

          <li>
            One custom base per player within a group.
          </li>

          <li>
            No building in No-Build Zones, including military
            areas, gas stations, and POIs. Placement is blocked
            by the server.
          </li>
        </ul>

      </div>
    `
  }

};


// =====================================================
// RULE BUTTONS
// =====================================================

const rulesPanel =
  document.getElementById("rules-panel");

if (rulesPanel) {

  document
    .querySelectorAll("#rules .rule-server-card")
    .forEach(btn => {

      btn.addEventListener("click", () => {

        const d =
          rulesData[btn.dataset.rules];

        if (!d) return;

        document
          .querySelectorAll("#rules .rule-server-card")
          .forEach(b =>
            b.classList.remove("active")
          );

        btn.classList.add("active");

        document.getElementById(
          "rules-title"
        ).textContent = d.title;

        document.getElementById(
          "rules-content"
        ).innerHTML = d.html;

        rulesPanel.hidden = false;

        rulesPanel.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });

      });

    });


  const rulesClose =
    document.querySelector(
      "#rules-panel .rules-close"
    );

  if (rulesClose) {

    rulesClose.addEventListener("click", () => {

      rulesPanel.hidden = true;

      document
        .querySelectorAll("#rules .rule-server-card")
        .forEach(b =>
          b.classList.remove("active")
        );

    });

  }

}

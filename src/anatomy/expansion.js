// Display radii are teaching aids, never inputs to ephemeris calculations.
const nasa = "https://science.nasa.gov/";
export const references = {
  stars: ["NASA · Stellar evolution", nasa + "universe/stars/types/"],
  clusters: [
    "NASA · Star clusters",
    nasa +
      "universe/stars/star-clusters-inside-the-universes-stellar-collections/",
  ],
  crab: [
    "Hubble · Crab Nebula",
    nasa +
      "mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-1/",
  ],
  orion: [
    "Hubble · Orion Nebula",
    nasa +
      "mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-42/",
  ],
  holes: ["NASA · Black hole anatomy", nasa + "universe/black-holes/anatomy/"],
  gaia: [
    "ESA · Gaia and stellar spectra",
    "https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-reveals-the-past-and-future-of-the-sun",
  ],
  expansion: [
    "NASA · Measuring expansion",
    nasa + "missions/hubble/hubble-and-gaia-team-up-to-fuel-cosmic-conundrum/",
  ],
  dipole: [
    "Planck · Solar dipole, Table 3",
    "https://www.aanda.org/articles/aa/pdf/2020/09/aa33880-18.pdf#page=6",
  ],
  engine: [
    "Astronomy Engine · Position calculations",
    "https://github.com/cosinekitty/astronomy",
  ],
  ...Object.fromEntries(
    ["asteroids", "comets", "meteors-meteorites"].map((k) => [
      k,
      ["NASA · " + k, nasa + "solar-system/" + k + "/facts/"],
    ]),
  ),
};
const worlds = [
  [
    "Mercury",
    "Why does so much of this little planet consist of metal?",
    "The innermost planet has an unusually large metallic interior. One possibility is that early collisions stripped away rock. Its origin remains uncertain.",
    "MESSENGER tracked Mercury’s gravity and small variations in its spin. Together they constrain the distribution of mass and suggest a partly liquid core.",
    [
      [
        "Metallic core",
        0.85,
        "#ffae46",
        "Iron-rich material extends through about 85% of the radius. Motion in liquid metal helps generate a weak magnetic field.",
      ],
      [
        "Silicate mantle",
        0.94,
        "#ba663e",
        "A relatively thin layer of rock separates the metal from the surface. Partial melting once fed widespread lava flows.",
      ],
      [
        "Cratered crust",
        1,
        "#aba298",
        "Long cliffs record the crust buckling as the interior cooled and contracted. Permanently shaded polar craters can preserve ice.",
      ],
    ],
  ],
  [
    "Venus",
    "Why is Venus hotter than Mercury?",
    "Thick carbon dioxide traps heat escaping from the ground. Bright clouds reflect sunlight, yet the lower atmosphere holds enough heat to keep the surface hotter than Mercury’s.",
    "Radar penetrates the clouds to map broad volcanic plains. Gravity and comparisons with Earth constrain the interior much less precisely.",
    [
      [
        "Iron-rich core",
        0.51,
        "#ffa948",
        "Dense metal probably sank as Venus differentiated. How much remains molten is uncertain.",
      ],
      [
        "Rocky mantle",
        0.92,
        "#cd5335",
        "Slowly moving hot rock transports heat. Melting supplies magma to volcanoes.",
      ],
      [
        "Volcanic plains",
        0.97,
        "#e5a060",
        "Solidified lava covers much of the surface. Radar reveals mountains and folded terrain beneath the clouds.",
      ],
      [
        "Cloud deck",
        1,
        "#ffdf95",
        "Sulfuric acid droplets scatter visible light. Below them, a massive carbon dioxide atmosphere drives intense greenhouse warming.",
      ],
    ],
  ],
  [
    "Moon",
    "Why are there dark seas on the Moon?",
    "Ancient impacts excavated basins. Lava flooded some of them and cooled into dark basalt, forming the plains visible from Earth.",
    "Apollo seismometers recorded moonquakes. Their waves and precise measurements of lunar rotation help distinguish the small core from the rocky mantle.",
    [
      [
        "Metallic core",
        0.21,
        "#f49a3e",
        "The small iron-rich centre includes a solid inner region and a liquid outer region.",
      ],
      [
        "Mantle",
        0.93,
        "#a35e44",
        "Dense minerals sank as an early ocean of magma cooled. Later melting supplied basalt to the basins.",
      ],
      [
        "Crust",
        1,
        "#bcbcc3",
        "Lighter minerals floated upward to build the bright highlands. Repeated impacts grind the surface into loose regolith.",
      ],
    ],
  ],
  [
    "Mars",
    "How can a cold desert preserve a volcanic past?",
    "Mars lost much of its atmosphere. Old channels and immense volcanoes still record times when water and magma reshaped the surface.",
    "NASA’s InSight lander recorded vibrations from marsquakes and impacts. Travel times constrain layer depths, though different compositions can produce similar signals.",
    [
      [
        "Metallic core",
        0.5,
        "#ffb142",
        "Iron mixed with lighter elements forms a dense centre. Seismic studies indicate a substantial liquid region.",
      ],
      [
        "Mantle",
        0.95,
        "#ae4023",
        "Heat moves slowly through silicate rock. Long-lived volcanic activity under a relatively stationary crust built enormous shields.",
      ],
      [
        "Dust and crust",
        1,
        "#df7544",
        "Iron oxides colour surface dust. Winds move that dust across dark volcanic terrain and sometimes obscure the whole planet.",
      ],
    ],
  ],
  [
    "Jupiter",
    "Where does the atmosphere end?",
    "As pressure increases, hydrogen changes gradually from gas to dense fluid and eventually conducts electricity. There is no solid surface to stand on.",
    "Tiny changes in Juno’s velocity reveal variations in gravity. Models fitting the data favour a broad region enriched in heavy elements.",
    [
      [
        "Dilute core",
        0.42,
        "#ff9959",
        "Rock and other heavy materials may be mixed with hydrogen far beyond the centre. The sharp edge here is schematic.",
      ],
      [
        "Metallic hydrogen",
        0.8,
        "#cb76b2",
        "High pressure frees electrons to move. Circulating conductive fluid sustains a powerful magnetic field.",
      ],
      [
        "Molecular hydrogen",
        0.96,
        "#679bc1",
        "Molecules persist at lower pressures. Heat rising from the interior helps drive atmospheric circulation.",
      ],
      [
        "Cloud belts",
        1,
        "#e1ba90",
        "Alternating jets organise the clouds into bands. Storms such as the Great Red Spot interrupt the pattern.",
      ],
    ],
  ],
  [
    "Saturn",
    "What can the rings tell us about the interior?",
    "Oscillations deep inside Saturn slightly change its gravitational field. Nearby ring particles respond by forming waves.",
    "Cassini observed waves in the rings and measured the planet’s gravity. These independent signals help test how heavy elements mix into hydrogen.",
    [
      [
        "Heavy interior",
        0.5,
        "#ffc463",
        "Dense elements probably grade into the surrounding fluid. The extent of this mixed region depends on the interior model.",
      ],
      [
        "Conducting hydrogen",
        0.69,
        "#cf8fb2",
        "Deep hydrogen conducts electricity. Helium can separate from hydrogen and sink, releasing energy.",
      ],
      [
        "Fluid envelope",
        0.94,
        "#e9b66e",
        "The hydrogen-rich outer layers are less dense than Jupiter’s. Pressure falls steadily toward the clouds.",
      ],
      [
        "Clouds and rings",
        1,
        "#f6db9c",
        "An atmospheric haze softens the bands. Beyond the clouds, countless icy fragments orbit separately within the rings.",
      ],
    ],
  ],
  [
    "Uranus",
    "How can an ice giant be hot inside?",
    "Ice refers to ingredients such as water, methane and ammonia. Under immense pressure they can form hot dense fluids. Uranus rotates almost on its side.",
    "Voyager 2 measured a tilted magnetic field. Its geometry suggests currents in a conducting region away from the centre. The composition remains uncertain.",
    [
      [
        "Rock-rich centre",
        0.25,
        "#fbc571",
        "Interior models often concentrate rock toward the centre, though it may mix into the surrounding layers.",
      ],
      [
        "Dense fluid",
        0.82,
        "#25918e",
        "Water-rich mixtures could conduct electricity under pressure and contribute to the unusual magnetic field.",
      ],
      [
        "Methane haze",
        1,
        "#89e4ed",
        "Methane absorbs red sunlight. Scattering and haze influence the pale cyan colour we see.",
      ],
    ],
  ],
  [
    "Neptune",
    "What powers winds so far from sunlight?",
    "Neptune radiates more energy than it receives from the Sun. Heat escaping from within helps drive its turbulent weather.",
    "Voyager 2 measured gravity and magnetism. Telescope observations track clouds at different latitudes. The deep layers are much harder to constrain.",
    [
      [
        "Dense centre",
        0.26,
        "#ffba72",
        "Rock and metal probably contribute to the central concentration of mass. Its size remains model-dependent.",
      ],
      [
        "Hot fluid",
        0.79,
        "#11949e",
        "Water, methane and ammonia may mix with rock under great pressure. The transition toward the envelope can be gradual.",
      ],
      [
        "Cloud tops",
        1,
        "#4683ce",
        "Methane ice can condense high in the atmosphere. Bright clouds trace fast winds around large storm systems.",
      ],
    ],
  ],
  [
    "Pluto",
    "How does a dwarf planet build moving glaciers?",
    "Pluto orbits in the Kuiper Belt. At its surface temperatures, water ice behaves like rock while softer nitrogen ice can flow.",
    "New Horizons photographed cellular terrain in Sputnik Planitia. The shapes suggest slow overturn of nitrogen ice. A buried ocean remains possible.",
    [
      [
        "Rocky interior",
        0.68,
        "#ce8b58",
        "Dense rock probably settled inward. Decay of radioactive elements can supply heat over billions of years.",
      ],
      [
        "Water ice",
        0.96,
        "#8ec7dc",
        "Rigid ice supports tall mountains. Whether liquid water survives beneath this shell remains unresolved.",
      ],
      [
        "Nitrogen plains",
        1,
        "#e4c5a5",
        "Nitrogen glaciers spread across the surface. As sunlight changes, some frozen nitrogen turns directly into gas.",
      ],
    ],
  ],
];
export const extraChapters = worlds.map(
  ([title, question, summary, evidence, layers]) => {
    const id = title.toLowerCase();
    const path =
      {
        pluto: "dwarf-planets/pluto",
        venus: "venus/venus-",
        neptune: "neptune/neptune-",
        jupiter: "jupiter/jupiter-",
      }[id] || id;
    references[id + "Facts"] = [
      "NASA · " + title,
      nasa + path + (path.endsWith("-") ? "" : "/") + "facts/",
    ];
    return {
      id,
      title,
      question,
      summary,
      evidence,
      world: true,
      scale:
        id === "pluto"
          ? "Dwarf planet"
          : id === "moon"
            ? "Earth’s satellite"
            : "Solar System",
      note: "Model · layer widths exaggerated",
      views: {
        cutaway: "Cutaway",
        exterior: "Exterior",
        exploded: "Exploded",
        isolate: "Isolate",
      },
      sources: [id + "Facts", "engine"],
      map: ["moon", "pluto"].includes(id) ? null : "mode=solar&object=" + id,
      parts: layers.map(([name, radius, color, text], i) => ({
        name,
        radius,
        color,
        text,
        id: "zone-" + i,
        confidence:
          i === layers.length - 1
            ? "Observed features · illustrative surface"
            : "Inferred interior",
      })),
    };
  },
);
function exhibit(id, title, question, summary, evidence, sources, parts) {
  extraChapters.push({
    id,
    title,
    question,
    summary,
    evidence,
    sources,
    scene: true,
    scale: "Visual study",
    note: "Illustration · sizes independent",
    views: { study: "3D study" },
    parts: parts.map(([key, name, text, where, object, ra, dec]) => ({
      id: key,
      name,
      text,
      where,
      object,
      ra,
      dec,
      confidence: object ? "Catalogue direction · J2000" : "Illustrative model",
    })),
  });
}
exhibit(
  "minor-bodies",
  "Small bodies",
  "What makes a comet grow two tails?",
  "Asteroids, comets and smaller fragments preserve material from the formation of the planets. Their appearance changes dramatically with their environment.",
  "Spacecraft images reveal craters, rubble and jets. Spectra separate sunlight scattered by dust from light emitted by ionised gas.",
  ["asteroids", "comets", "meteors-meteorites"],
  [
    [
      "rock",
      "Asteroid",
      "A collision can break a rocky body apart. Gravity can gather fragments back together into a loose rubble pile.",
      "Main belt between Mars and Jupiter, with other populations elsewhere.",
    ],
    [
      "comet",
      "Comet",
      "As ice warms it turns into gas, carrying dust into a coma. Solar wind sweeps ions away from the Sun. Dust spreads into a broader curved tail.",
      "Many short-period comets originate beyond Neptune. Long-period comets can arrive from the distant Oort Cloud.",
    ],
    [
      "meteor",
      "Meteoroid",
      "A small fragment in space is a meteoroid. Its luminous atmospheric streak is a meteor. A surviving piece on the ground is a meteorite.",
      "Illustrated crossing into Earth’s upper atmosphere.",
    ],
  ],
);
exhibit(
  "nebulae",
  "Nebulae & clusters",
  "How do stars light up a cloud?",
  "A nebula is gas and dust. A cluster is a group of stars. Young clusters can illuminate part of the very cloud that formed them.",
  "Different gases emit distinct wavelengths. Infrared observations reveal stars obscured by dust, while stellar motions help test which stars belong together.",
  ["orion", "clusters", "crab"],
  [
    [
      "cloud",
      "Orion Nebula",
      "Ultraviolet light from the young Trapezium stars strips electrons from gas. As electrons rejoin hydrogen, the gas glows.",
      "Orion’s sword · M42",
      "NGC1976",
      83.818667,
      -5.389667,
    ],
    [
      "cluster",
      "Omega Centauri",
      "Gravity holds a dense spherical swarm of stars together. The centre looks brighter because many more stars overlap along our line of sight.",
      "Centaurus · NGC 5139",
      "NGC5139",
      201.691208,
      -47.476861,
    ],
    [
      "remnant",
      "Crab Nebula",
      "An exploding star threw out filaments of gas. A spinning neutron star energises particles inside the expanding debris.",
      "Taurus · M1",
      "NGC1952",
      83.633208,
      22.014472,
    ],
  ],
);
for (const north of [true, false])
  exhibit(
    north ? "north" : "south",
    north ? "Northern sky" : "Southern sky",
    "Which stars share a patch of sky?",
    "Each point sits at a catalogue direction on a hemisphere centred on Earth. Rotate the dome to compare angles. Stars that look close can lie at very different distances.",
    "The rim traces the celestial equator. Right ascension measures eastward angle and declination measures angle north or south. Your latitude and observing time determine what rises above your horizon.",
    ["engine"],
    north
      ? [
          [
            "pole",
            "Polaris",
            "Earth’s rotation axis points close to this star. As Earth spins, other stars appear to circle it.",
            "Ursa Minor",
            "HIP11767",
            37.9545,
            89.2641,
          ],
          [
            "bear",
            "Dubhe",
            "Follow the outer rim of the Big Dipper’s bowl from Merak through Dubhe to find Polaris.",
            "Ursa Major",
            "HIP54061",
            165.932,
            61.751,
          ],
          [
            "lyre",
            "Vega",
            "A brilliant blue-white star marks one corner of the Summer Triangle. Compare its colour with Dubhe.",
            "Lyra",
            "HIP91262",
            279.2347,
            38.7837,
          ],
        ]
      : [
          [
            "cross",
            "Acrux",
            "The long arm of the Southern Cross runs toward Acrux. Extend that direction to estimate the south celestial pole.",
            "Crux",
            "HIP60718",
            186.6496,
            -63.0991,
          ],
          [
            "dog",
            "Sirius",
            "The brightest star in our night sky has a faint white dwarf companion. A single point can conceal a binary system.",
            "Canis Major",
            "HIP32349",
            101.2872,
            -16.7161,
          ],
          [
            "heart",
            "Antares",
            "This red supergiant marks the heart of the scorpion. Its cool surface gives it a warm colour.",
            "Scorpius",
            "HIP80763",
            247.3519,
            -26.432,
          ],
        ],
  );
exhibit(
  "stars",
  "Reading starlight",
  "How do we weigh the light of a star?",
  "The Hertzsprung–Russell diagram places hotter stars to the left and more luminous stars higher up. Follow three examples. The axes are schematic.",
  "Dark absorption lines appear when atoms remove particular wavelengths. Astronomers match patterns to laboratory spectra, then combine distance and observed brightness to infer luminosity.",
  ["stars", "gaia"],
  [
    [
      "main",
      "Main sequence",
      "Stars spend much of their lives turning hydrogen into helium in their cores. More massive examples tend to be hotter and brighter.",
      "The Sun sits near the middle of the main sequence.",
    ],
    [
      "giant",
      "Red giants",
      "A giant can be cool yet bright because its enormous surface radiates over a much larger area.",
      "Upper right of the diagram.",
    ],
    [
      "dwarf",
      "White dwarfs",
      "A newly exposed stellar core can be hot and faint at the same time. Its radiating area is tiny.",
      "Lower left of the diagram.",
    ],
  ],
);
exhibit(
  "small-stars",
  "Sun-like stars",
  "What remains when the core runs out of hydrogen?",
  "Follow a star with roughly the Sun’s mass. The stages represent different times in a single life. The smallest red dwarfs evolve much more slowly.",
  "Clusters contain stars of different masses formed around the same time. Comparing their colours and luminosities reveals how mass changes the pace of evolution.",
  ["stars", "gaia"],
  [
    [
      "main",
      "Hydrogen fusion",
      "Gravity compresses the centre. Hydrogen nuclei combine to form helium, releasing energy that helps maintain pressure against collapse.",
      "Example · our Sun in the Orion Spur.",
    ],
    [
      "giant",
      "Red giant",
      "The helium core contracts and a surrounding shell burns hydrogen. The envelope expands and cools. Later helium fusion produces carbon and oxygen.",
      "Hydrogen fusion moves into a shell outside the central helium.",
    ],
    [
      "shell",
      "Planetary nebula",
      "The star sheds outer gas. Ultraviolet light from the exposed core makes the expanding shell glow.",
      "Ejected envelope surrounding the former star.",
    ],
    [
      "dwarf",
      "White dwarf",
      "Electron pressure supports the compact remnant. With sustained fusion over, it slowly radiates stored heat.",
      "Example · Sirius B in Canis Major.",
    ],
  ],
);
exhibit(
  "massive-stars",
  "Massive stars",
  "Why can an iron core trigger collapse?",
  "A massive star can build heavier nuclei in successively hotter layers. Each new fuel lasts less time. The model shows a possible sequence for a star that undergoes core collapse.",
  "Spectra of supernova debris identify newly formed elements. Neutrinos from supernova 1987A carried evidence from the collapsing core.",
  ["stars", "crab"],
  [
    [
      "giant",
      "Supergiant",
      "After central hydrogen runs low, some massive stars expand into cool red supergiants. Winds strip material from the envelope.",
      "Betelgeuse · Orion",
      "HIP27989",
      88.7929,
      7.4071,
    ],
    [
      "onion",
      "Fusion shells",
      "From outside inward, progressively hotter shells can burn hydrogen, helium, carbon, neon, oxygen and silicon. Fusion near iron no longer supplies the energy needed to support the core.",
      "In this section the pale centre is iron-rich. The outermost band is hydrogen-rich.",
    ],
    [
      "remnant",
      "Supernova",
      "The centre collapses. In a successful explosion a shock ejects the outer layers. A neutron star or black hole can remain.",
      "Crab Nebula · Taurus",
      "NGC1952",
      83.633208,
      22.014472,
    ],
  ],
);
exhibit(
  "compact",
  "Neutron stars & black holes",
  "What can escape a collapsed star?",
  "A neutron star has a surface. A black hole has an event horizon, a boundary beyond which light cannot escape. The surrounding gas can shine intensely.",
  "Radio pulses measure rotation. Telescopes working together can resolve a bright ring around a black hole shadow. The shadow and the physical horizon have different sizes.",
  ["holes", "crab"],
  [
    [
      "pulse",
      "Pulsar",
      "Beams emerge near a neutron star’s magnetic poles. If a beam sweeps over Earth as the star spins, we detect regular pulses.",
      "Crab pulsar within M1 · direction of the remnant",
      "NGC1952",
      83.633208,
      22.014472,
    ],
    [
      "hole",
      "Accretion disk",
      "Orbiting gas loses angular momentum and heats up. The dark sphere represents the horizon. Light bending is omitted. This example is a supermassive black hole.",
      "M87 · Virgo, direction of the host galaxy",
      "NGC4486",
      187.7059,
      12.3911,
    ],
  ],
);
exhibit(
  "motion",
  "Our motion through space",
  "How fast are we moving?",
  "Choose a reference frame. The clock changes scale with each choice. The Sun carries its gravitationally bound family around the galaxy. On larger scales, the oldest light provides a shared reference.",
  "Earth’s orbit comes from tracking planets. Stellar motions constrain the Sun’s orbit. Planck measured a dipole in the cosmic microwave background (CMB). Motion makes the sky slightly warmer ahead and cooler behind. To study expansion, astronomers compare the distances of galaxies with the shifts in their spectral lines.",
  ["system", "dipole", "engine", "expansion"],
  [
    [
      "orbit",
      "Earth around the Sun",
      "One Earth year covers a path roughly 940 million km long. Orbital speed changes with distance. This mean circular model starts at an arbitrary angle.",
      "Heliocentric frame · about 1 AU from the Sun.",
    ],
    [
      "galactic",
      "Sun around the galaxy",
      "The Sun orbits with the Milky Way’s disk. Gravity from stars, gas and dark matter bends the path of the whole Solar System.",
      "Galactocentric frame · Orion Spur, roughly 26,000 light-years from the centre.",
    ],
    [
      "cmb",
      "Cosmic background",
      "The gold marker traces our short-term drift relative to the CMB. This already includes our local motion. Do not add the galactic speed again. This frame gives a direction and speed, with no absolute centre or universal position.",
      "Solar System barycentre toward Galactic longitude 264.021°, latitude +48.253°. Red marks the warmer sky.",
    ],
    [
      "expansion",
      "Expanding universe",
      "On very large scales the distances between galaxy groups grow. A group twice as far away gains twice as much distance for the same change in scale. Within our Solar System, gravity keeps the planets bound.",
      "The gold pair is a reference group. Any other group could serve as the origin. This diagram has no preferred centre.",
    ],
  ],
);

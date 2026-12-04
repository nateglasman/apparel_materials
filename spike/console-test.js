// Paste into Chrome DevTools console (View > Developer > JavaScript Console) on a product page.
// Prints what the rule-only extractor finds. Nothing is sent anywhere.
(async()=>{const FIBERS={
  "_meta": {
    "version": "0.2.0-draft",
    "description": "One entry per fiber. Synonyms are matched case-insensitively after the parser strips trademark symbols and marketing modifiers (see _stripModifiers). Longest synonym wins, so 'extra fine merino wool' maps to merino before 'wool' can match.",
    "baseTier": "Raw fiber cost tier, 1 (<$2.5/kg) to 5 (>$200/kg). See research/notes/fibers.md section 6. Used to scale 'premium' points (rubric.md step 1).",
    "tokenThresholdPct": "For luxury fibers: below this share of the graded part the fiber earns no premium credit and the panel flags it as token.",
    "fullCreditPct": "For luxury fibers: at or above this share the fiber earns full premium credit. Between tokenThresholdPct and fullCreditPct, credit is interpolated.",
    "_stripModifiers": [
      "recycled",
      "organic",
      "responsibly sourced",
      "rws",
      "rds",
      "certified",
      "regenerative",
      "bci",
      "repreve",
      "repreve takeback",
      "lenzing",
      "ecovero",
      "livaeco",
      "sorona",
      "creora",
      "coolmax",
      "®",
      "™",
      "*"
    ]
  },
  "cotton": {
    "synonyms": [
      "cotton",
      "combed cotton",
      "ring-spun cotton",
      "ringspun cotton",
      "pima cotton",
      "pima",
      "supima cotton",
      "supima",
      "egyptian cotton",
      "giza cotton",
      "sea island cotton",
      "mercerized cotton",
      "upland cotton",
      "coton",
      "baumwolle",
      "cotone",
      "algodón",
      "algodon",
      "katoen",
      "bomull"
    ],
    "family": "natural_plant",
    "baseTier": 1,
    "costPerKgUsd": 1.8
  },
  "linen": {
    "synonyms": [
      "linen",
      "flax",
      "lin",
      "leinen",
      "flachs",
      "lino",
      "linho"
    ],
    "family": "natural_plant",
    "baseTier": 2,
    "costPerKgUsd": 6.5
  },
  "hemp": {
    "synonyms": [
      "hemp",
      "true hemp",
      "chanvre",
      "hanf",
      "canapa",
      "cáñamo",
      "canamo"
    ],
    "family": "natural_plant",
    "baseTier": 2,
    "costPerKgUsd": null
  },
  "ramie": {
    "synonyms": [
      "ramie",
      "ramiè",
      "ramio"
    ],
    "family": "natural_plant",
    "baseTier": 1,
    "costPerKgUsd": null
  },
  "wool": {
    "synonyms": [
      "wool",
      "virgin wool",
      "new wool",
      "fleece wool",
      "pure new wool",
      "lambswool",
      "lamb's wool",
      "lambs wool",
      "shetland wool",
      "shetland",
      "geelong",
      "geelong lambswool",
      "donegal wool",
      "british wool",
      "boiled wool",
      "laine",
      "wolle",
      "lana",
      "lã",
      "schurwolle",
      "laine vierge"
    ],
    "family": "natural_animal",
    "baseTier": 2,
    "costPerKgUsd": 4.2,
    "notes": "Unspecified 'wool' may be coarse (28 µm ≈ $4/kg) or fine. Recycled wool maps here too (unsourced judgment: shorter fibers, but no source rated it separately)."
  },
  "merino": {
    "synonyms": [
      "merino",
      "merino wool",
      "extra fine merino",
      "extrafine merino",
      "extra-fine merino",
      "extra fine merino wool",
      "extrafine merino wool",
      "extra-fine merino wool",
      "superfine merino",
      "superfine merino wool",
      "ultrafine merino",
      "fine merino",
      "laine mérinos",
      "merinowolle",
      "lana merino"
    ],
    "family": "natural_animal",
    "baseTier": 3,
    "costPerKgUsd": 16
  },
  "cashmere": {
    "synonyms": [
      "cashmere",
      "cashmere wool",
      "kaschmir",
      "cachemire",
      "cachemira",
      "cashmir",
      "cashgora"
    ],
    "family": "luxury_animal",
    "baseTier": 4,
    "costPerKgUsd": 115,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30
  },
  "alpaca": {
    "synonyms": [
      "alpaca",
      "baby alpaca",
      "alpaca wool",
      "suri alpaca",
      "royal alpaca",
      "alpaga",
      "alpaka",
      "llama",
      "lama",
      "llama wool"
    ],
    "family": "luxury_animal",
    "baseTier": 3,
    "costPerKgUsd": null,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30,
    "notes": "No reliable raw price found. Tier 3 is a judgment from fineness (20–34 µm) and market position."
  },
  "mohair": {
    "synonyms": [
      "mohair",
      "kid mohair",
      "super kid mohair"
    ],
    "family": "luxury_animal",
    "baseTier": 3,
    "costPerKgUsd": 21,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30
  },
  "camel": {
    "synonyms": [
      "camel",
      "camel hair",
      "camelhair",
      "baby camel",
      "cammello",
      "chameau",
      "kamel",
      "camello",
      "kamelhaar"
    ],
    "family": "luxury_animal",
    "baseTier": 4,
    "costPerKgUsd": null,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30,
    "notes": "No reliable raw price found. Tier 4 is a judgment (fine down 19–24 µm, low yield)."
  },
  "yak": {
    "synonyms": [
      "yak",
      "yak wool",
      "yak down",
      "yack"
    ],
    "family": "luxury_animal",
    "baseTier": 3,
    "costPerKgUsd": null,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30
  },
  "angora": {
    "synonyms": [
      "angora",
      "angora rabbit hair",
      "angora rabbit"
    ],
    "family": "luxury_animal",
    "baseTier": 3,
    "costPerKgUsd": null,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30
  },
  "vicuna": {
    "synonyms": [
      "vicuña",
      "vicuna",
      "vicuña wool",
      "vicuna wool",
      "vigogna",
      "vigogne",
      "vikunja"
    ],
    "family": "luxury_animal",
    "baseTier": 5,
    "costPerKgUsd": 450,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30
  },
  "guanaco": {
    "synonyms": [
      "guanaco",
      "guanako"
    ],
    "family": "luxury_animal",
    "baseTier": 5,
    "costPerKgUsd": null,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30
  },
  "qiviut": {
    "synonyms": [
      "qiviut",
      "muskox",
      "musk ox"
    ],
    "family": "luxury_animal",
    "baseTier": 5,
    "costPerKgUsd": null,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30
  },
  "silk": {
    "synonyms": [
      "silk",
      "mulberry silk",
      "silk charmeuse",
      "seta",
      "soie",
      "seide",
      "seda",
      "zijde"
    ],
    "family": "natural_animal",
    "baseTier": 4,
    "costPerKgUsd": 60,
    "tokenThresholdPct": 10,
    "fullCreditPct": 30
  },
  "viscose": {
    "synonyms": [
      "viscose",
      "rayon",
      "viscose rayon",
      "viscosa",
      "viskose",
      "bamboo",
      "bamboo viscose",
      "viscose from bamboo",
      "rayon from bamboo",
      "rayon made from bamboo",
      "bamboo rayon",
      "ecovero viscose",
      "livaeco viscose"
    ],
    "family": "regenerated",
    "baseTier": 1,
    "costPerKgUsd": 1.9,
    "notes": "Bare 'bamboo' is legally suspect (FTC, EU Annex I); map to viscose and add a 'likely rayon' note."
  },
  "modal": {
    "synonyms": [
      "modal",
      "micromodal",
      "micro modal",
      "tencel modal"
    ],
    "family": "regenerated",
    "baseTier": 2,
    "costPerKgUsd": null
  },
  "lyocell": {
    "synonyms": [
      "lyocell",
      "tencel",
      "tencel lyocell",
      "bamboo lyocell",
      "refibra"
    ],
    "family": "regenerated",
    "baseTier": 2,
    "costPerKgUsd": null
  },
  "cupro": {
    "synonyms": [
      "cupro",
      "bemberg",
      "bemberg cupro",
      "cuprammonium rayon"
    ],
    "family": "regenerated",
    "baseTier": 2,
    "costPerKgUsd": null
  },
  "acetate": {
    "synonyms": [
      "acetate",
      "acetato",
      "acetat",
      "acétate"
    ],
    "family": "regenerated",
    "baseTier": 1,
    "costPerKgUsd": null
  },
  "polyester": {
    "synonyms": [
      "polyester",
      "poly",
      "rpet",
      "pet",
      "recycled polyester",
      "poliestere",
      "poliéster",
      "polyester fibre",
      "triexta",
      "ptt",
      "pbt",
      "polyester pbt",
      "sorona"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": 0.9
  },
  "elastomultiester": {
    "synonyms": [
      "elastomultiester",
      "elasterell-p",
      "t400",
      "lycra t400",
      "t-400"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": null,
    "notes": "A polyester bicomponent designed for stretch recovery (LYCRA T400). Rated like elastane in denim and trousers."
  },
  "nylon": {
    "synonyms": [
      "nylon",
      "polyamide",
      "polyamide nylon",
      "pa",
      "nylon 6",
      "nylon 6,6",
      "nylon 66",
      "poliammide",
      "polyamid",
      "poliamida",
      "nailon",
      "cordura"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": 2
  },
  "acrylic": {
    "synonyms": [
      "acrylic",
      "acrilico",
      "acrilica",
      "acrylique",
      "acrílico",
      "polyacryl",
      "polyacrylic"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": 2.3
  },
  "modacrylic": {
    "synonyms": [
      "modacrylic",
      "modacrilica",
      "modacryl",
      "modacrylique",
      "modacrílico"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": null
  },
  "elastane": {
    "synonyms": [
      "elastane",
      "spandex",
      "lycra",
      "lycra spandex",
      "lycra elastane",
      "elastan",
      "élasthanne",
      "elasthan",
      "elastano",
      "elastic",
      "creora",
      "roica"
    ],
    "family": "synthetic",
    "baseTier": 2,
    "costPerKgUsd": 3.4,
    "notes": "'Elastic' appears as a fiber line on some sock labels (Mack Weldon P51)."
  },
  "polypropylene": {
    "synonyms": [
      "polypropylene",
      "olefin",
      "polipropilene",
      "polipropilenica",
      "polypropylen",
      "polypropylène",
      "polipropileno",
      "lastol",
      "elastolefin"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": null
  },
  "polyethylene": {
    "synonyms": [
      "polyethylene",
      "polietilenica",
      "polyethylen",
      "polyéthylène",
      "polietileno",
      "dyneema",
      "uhmwpe"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": null
  },
  "pla": {
    "synonyms": [
      "pla",
      "polylactide",
      "polilattide",
      "polylactid",
      "polilactida"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": null
  },
  "rubber": {
    "synonyms": [
      "rubber",
      "elastodiene",
      "latex",
      "gomma"
    ],
    "family": "synthetic",
    "baseTier": 1,
    "costPerKgUsd": null
  },
  "metallic": {
    "synonyms": [
      "metallic",
      "metallic fiber",
      "metal",
      "metallised",
      "metallized",
      "lurex",
      "silver",
      "ionic+ silver",
      "x-static",
      "metallo",
      "metall",
      "metálico"
    ],
    "family": "other",
    "baseTier": 1,
    "costPerKgUsd": null,
    "notes": "Decorative (Lurex) or anti-odor (silver). Treated as a functional minor fiber in every category."
  },
  "down": {
    "synonyms": [
      "down",
      "goose down",
      "duck down",
      "white goose down",
      "white duck down",
      "washed duck down",
      "plumes",
      "daunen",
      "piumino",
      "duvet"
    ],
    "family": "fill",
    "baseTier": 4,
    "costPerKgUsd": null,
    "notes": "Fill only. Graded by fill power and down share in the 'insulated' category, not by this tier."
  },
  "feather": {
    "synonyms": [
      "feather",
      "feathers",
      "plumage",
      "federn",
      "piuma",
      "plume"
    ],
    "family": "fill",
    "baseTier": 2,
    "costPerKgUsd": null
  },
  "other": {
    "synonyms": [
      "other fiber",
      "other fibers",
      "other fibres",
      "other fibre",
      "autres fibres",
      "andere fasern",
      "altre fibre",
      "otras fibras",
      "mixed fibres",
      "unspecified textile composition",
      "unknown fiber content",
      "undetermined fiber content"
    ],
    "family": "unknown",
    "baseTier": 1,
    "costPerKgUsd": null,
    "notes": "Legally ≤5% each (US) or ≤5%/≤15% total (EU). Ignored when ≤5%; rated 'acceptable' above that."
  },
  "leather": {
    "synonyms": [
      "leather",
      "cow leather",
      "cowhide",
      "suede",
      "shearling",
      "lambskin",
      "contains non-textile parts of animal origin"
    ],
    "family": "non_textile",
    "baseTier": 3,
    "costPerKgUsd": null,
    "notes": "Not a textile fiber. Shown in the panel, never scored."
  },
  "triacetate": {
    "synonyms": [
      "triacetate",
      "triacétate",
      "triacetat",
      "triacetato"
    ],
    "family": "regenerated",
    "baseTier": 1,
    "costPerKgUsd": null,
    "notes": "More wrinkle- and heat-resistant than acetate (UGA Extension). Rated separately since rubric v1.1 (W7)."
  }
};
const CATS={
  "_meta": {
    "version": "0.2.0-draft",
    "ratings": "premium | standard | acceptable | red_flag. A rating may be an object: {rating, ignoreUpToPct?, maxPct?}. 0..ignoreUpToPct is a functional allowance (removed, rest rescaled). Above maxPct the excess is scored as red_flag.",
    "defaultRating": "Used for any fiber not listed in a category.",
    "keywords": "Title head nouns and phrases. Longest phrase wins; the last garment noun in the title wins over earlier ones (see research/categories.md, rules 1-3).",
    "gradedPart": "Ordered list of part labels to grade. 'first' means the first unlabelled composition.",
    "bonuses": "Keyword bonuses in material-score points. Total capped at +10 and withheld when red-flag share is 30% or more (rubric.md step 2).",
    "sources": "Every rating's reasoning and source is in research/fiber-matrix.md."
  },
  "_global": {
    "alwaysIgnoreUpToPct": {
      "metallic": 5,
      "other": 5
    },
    "neverScored": [
      "leather",
      "feather"
    ],
    "fabricModifiers": [
      "knit",
      "knitted",
      "jersey",
      "fleece",
      "denim",
      "flannel",
      "terry",
      "french terry",
      "cashmere",
      "merino",
      "wool",
      "cotton",
      "linen",
      "silk",
      "corduroy",
      "twill",
      "poplin",
      "oxford",
      "chambray",
      "waffle",
      "ribbed",
      "cable",
      "quilted"
    ],
    "nonApparelKeywords": [
      "shoe",
      "shoes",
      "sneaker",
      "sneakers",
      "trainer",
      "trainers",
      "boot",
      "boots",
      "loafer",
      "loafers",
      "sandal",
      "sandals",
      "slipper",
      "slippers",
      "heel",
      "heels",
      "mule",
      "mules",
      "clog",
      "clogs",
      "espadrille",
      "espadrilles",
      "slide",
      "slides",
      "bag",
      "tote",
      "backpack",
      "duffel",
      "wallet",
      "purse",
      "clutch",
      "crossbody",
      "necklace",
      "earring",
      "earrings",
      "ring",
      "bracelet",
      "watch",
      "hat",
      "cap",
      "beanie",
      "toque",
      "scarf",
      "gloves",
      "mittens",
      "belt",
      "tie",
      "earmuffs",
      "sunglasses",
      "headband",
      "blanket",
      "throw",
      "pillow",
      "duvet",
      "sheet set",
      "towel",
      "candle",
      "fragrance",
      "parfum",
      "eau de parfum",
      "gift card",
      "mat",
      "bandana",
      "bandanna",
      "neckerchief",
      "pocket square",
      "bow tie",
      "bowtie",
      "face mask",
      "neck gaiter",
      "balaclava",
      "umbrella",
      "keychain",
      "key ring",
      "wristband",
      "leg warmers",
      "arm warmers",
      "hair tie",
      "scrunchie",
      "costume"
    ],
    "nonApparelPhraseExceptions": [
      "boot-cut",
      "bootcut",
      "slipper sock",
      "slipper socks",
      "tie-front",
      "tie front",
      "tie-dye",
      "tie dye",
      "belted",
      "ring-spun",
      "ringspun",
      "cap sleeve",
      "cap-sleeve",
      "bag-style",
      "bandana print",
      "bandana-print",
      "paisley bandana print",
      "key-ring detail"
    ],
    "localeRules": {
      "uk": {
        "pants": "underwear",
        "vest": "underwear",
        "jumper": "sweater",
        "gilet": "insulated",
        "knickers": "underwear",
        "trainers": "non_apparel",
        "waistcoat": "tailoring"
      }
    },
    "titleClaim": {
      "description": "If the title names a fiber from the natural_animal or luxury_animal family (or linen), and the graded part has less of it than the threshold, subtract the penalty from the material score and flag it. Threshold is mentionMinPct, or blendPhraseMinPct when the title says \"<fiber> blend\".",
      "mentionMinPct": 10,
      "blendPhraseMinPct": 30,
      "blendPhraseSource": "Woolmark 'Wool Blend' logo requires >=30% new wool (F-7, 2026)",
      "penaltyBelowMin": 5,
      "penaltyAbsent": 10,
      "appliesToFamilies": [
        "natural_animal",
        "luxury_animal"
      ],
      "appliesToFibers": [
        "linen"
      ]
    },
    "redFlagCap": {
      "redFlagSharePct": 50,
      "maxGrade": "C"
    },
    "bonusWithheldAtRedFlagSharePct": 30,
    "outOfScopeAudience": {
      "keywords": [
        "baby",
        "babies",
        "infant",
        "newborn",
        "toddler",
        "kids",
        "kids'",
        "boys'",
        "girls'",
        "boys",
        "girls",
        "youth",
        "little kids",
        "big kids"
      ],
      "breadcrumbTerms": [
        "baby",
        "kids",
        "boys",
        "girls",
        "toddler"
      ],
      "urlPatterns": [
        "/baby",
        "/kids",
        "/boys",
        "/girls",
        "/toddler"
      ],
      "message": "Kids' and baby clothing isn't graded yet: the price bands are built from adult clothing.",
      "notes": "Price bands are adult-only; kids items would grade too well. v2 candidate."
    },
    "notGradeableMaterials": {
      "keywords": [
        "leather jacket",
        "suede jacket",
        "shearling",
        "faux leather",
        "vegan leather",
        "faux suede",
        "pleather",
        "sequin dress",
        "sequined"
      ],
      "compositionTriggers": [
        "leather",
        "suede",
        "polyurethane coating",
        "pu coated"
      ],
      "minSharePct": 50,
      "message": "Leather, faux leather and sequined pieces aren't graded: fiber content doesn't describe what you're paying for.",
      "notes": "Judgment. Graded part ≥50% leather/PU shows \"–\"."
    }
  },
  "sweater": {
    "label": "Sweaters and knitwear",
    "includes": "sweaters, jumpers, cardigans, pullovers, turtlenecks, knit polos, sweater vests, knit quarter-zips in wool/cashmere/cotton knit",
    "keywords": [
      "sweater",
      "sweaters",
      "jumper",
      "cardigan",
      "cardi",
      "pullover",
      "turtleneck",
      "mock neck",
      "mockneck",
      "crewneck sweater",
      "v-neck sweater",
      "cable knit",
      "cable-knit",
      "knit polo",
      "polo sweater",
      "sweater vest",
      "sweater hoodie",
      "knitwear",
      "cashmere crew",
      "cashmere crewneck",
      "merino crew",
      "half-zip sweater",
      "quarter-zip sweater"
    ],
    "breadcrumbTerms": [
      "sweaters",
      "knitwear",
      "knits",
      "jumpers",
      "cardigans"
    ],
    "urlPatterns": [
      "/sweaters",
      "sweaters",
      "knitwear",
      "jumpers",
      "cardigans"
    ],
    "shopifyCategories": [
      "Sweaters",
      "Cardigans"
    ],
    "googleCategoryIds": [
      212
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "face",
      "shell",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "cashmere": "premium",
      "vicuna": "premium",
      "guanaco": "premium",
      "qiviut": "premium",
      "camel": "premium",
      "yak": "premium",
      "alpaca": "premium",
      "mohair": "premium",
      "angora": "premium",
      "merino": "premium",
      "silk": "premium",
      "wool": "standard",
      "cotton": "standard",
      "linen": "standard",
      "hemp": "standard",
      "nylon": {
        "rating": "acceptable",
        "maxPct": 20
      },
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 3
      },
      "modal": "acceptable",
      "lyocell": "acceptable",
      "cupro": "acceptable",
      "viscose": "red_flag",
      "acetate": "red_flag",
      "polyester": "red_flag",
      "acrylic": "red_flag",
      "modacrylic": "red_flag"
    },
    "bonuses": [
      {
        "match": "micron",
        "rule": "stated micron <= 16.5 with cashmere >= 50%, or <= 18.5 with merino >= 50%",
        "points": 5
      },
      {
        "match": [
          "extra fine merino",
          "extrafine merino",
          "extra-fine merino",
          "superfine merino",
          "ultrafine merino"
        ],
        "requires": {
          "merino": 50
        },
        "points": 3
      },
      {
        "match": [
          "supima"
        ],
        "requires": {
          "cotton": 50
        },
        "points": 5
      }
    ]
  },
  "sweatshirt": {
    "label": "Sweatshirts, hoodies and sweatpants",
    "includes": "hoodies, crewneck sweatshirts, zip hoodies, sweatpants, joggers, french terry and loopback cotton knits",
    "keywords": [
      "sweatshirt",
      "sweatshirts",
      "hoodie",
      "hoody",
      "hooded sweatshirt",
      "zip hoodie",
      "crewneck sweatshirt",
      "sweatpants",
      "sweatpant",
      "sweats",
      "jogger",
      "joggers",
      "track pant",
      "track pants",
      "french terry",
      "loopback",
      "loopwheel",
      "loopwheeled"
    ],
    "breadcrumbTerms": [
      "sweatshirts",
      "hoodies",
      "sweatshirts & hoodies",
      "sweatshirts & sweatpants",
      "hoodies & sweatshirts",
      "sweats"
    ],
    "urlPatterns": [
      "sweatshirts",
      "hoodies",
      "sweatpants",
      "joggers"
    ],
    "shopifyCategories": [
      "Sweatshirts",
      "Hoodies",
      "Sweatpants",
      "Joggers"
    ],
    "googleCategoryIds": [
      212,
      204
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "shell",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "cotton": "standard",
      "hemp": "standard",
      "linen": "standard",
      "merino": "premium",
      "wool": "standard",
      "cashmere": "premium",
      "polyester": {
        "rating": "acceptable",
        "maxPct": 20
      },
      "nylon": {
        "rating": "acceptable",
        "maxPct": 10
      },
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 5
      },
      "modal": "acceptable",
      "lyocell": "acceptable",
      "viscose": "acceptable",
      "acrylic": "red_flag"
    },
    "bonuses": [
      {
        "match": "weight",
        "rule": "stated fabric weight >= 350 gsm or >= 10 oz, or 'heavyweight' / 'loopwheel' in title or description",
        "requires": {
          "cotton": 80
        },
        "points": 3
      },
      {
        "match": [
          "supima"
        ],
        "requires": {
          "cotton": 50
        },
        "points": 5
      }
    ]
  },
  "tee": {
    "label": "T-shirts and casual knit tops",
    "includes": "tees, tanks, henleys, long-sleeve tees, camisoles, casual cotton polos, rugby shirts in jersey",
    "keywords": [
      "t-shirt",
      "t shirt",
      "tshirt",
      "tee",
      "tees",
      "tank",
      "tank top",
      "henley",
      "long sleeve tee",
      "long-sleeve tee",
      "pocket tee",
      "camisole",
      "cami",
      "polo",
      "polo shirt",
      "rugby",
      "rugby shirt",
      "crop top",
      "tunic",
      "bodysuit"
    ],
    "breadcrumbTerms": [
      "tees",
      "t-shirts",
      "tees & tanks",
      "tops",
      "polos",
      "polo shirts",
      "t-shirts & polos"
    ],
    "urlPatterns": [
      "t-shirts",
      "tshirts",
      "tees",
      "tees-and-tanks",
      "tops-tees",
      "polos",
      "polo-shirts"
    ],
    "shopifyCategories": [
      "T-Shirts",
      "Tank Tops",
      "Henley Shirts",
      "Polos",
      "Tunics",
      "Bodysuits"
    ],
    "googleCategoryIds": [
      212
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "cotton": "standard",
      "linen": "premium",
      "hemp": "standard",
      "silk": "premium",
      "merino": "premium",
      "cashmere": "premium",
      "wool": "standard",
      "modal": "acceptable",
      "lyocell": "acceptable",
      "viscose": "acceptable",
      "cupro": "acceptable",
      "polyester": {
        "rating": "acceptable",
        "maxPct": 40
      },
      "nylon": {
        "rating": "acceptable",
        "maxPct": 20
      },
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 5
      },
      "acrylic": "red_flag"
    },
    "bonuses": [
      {
        "match": [
          "supima"
        ],
        "requires": {
          "cotton": 50
        },
        "points": 5
      },
      {
        "match": "weight",
        "rule": "stated fabric weight >= 200 gsm or >= 6 oz, or 'heavyweight' in title",
        "requires": {
          "cotton": 80
        },
        "points": 3
      }
    ]
  },
  "shirt": {
    "label": "Woven shirts",
    "includes": "dress shirts, casual button-ups, oxfords, flannels, linen shirts, overshirts and shirt-jackets in shirting fabric, knit button-ups",
    "keywords": [
      "shirt",
      "button-down",
      "button down",
      "button-up",
      "button up",
      "dress shirt",
      "oxford shirt",
      "flannel shirt",
      "linen shirt",
      "chambray shirt",
      "denim shirt",
      "overshirt",
      "shirt jacket",
      "shirt-jacket",
      "shacket",
      "popover",
      "camp shirt",
      "camp collar shirt",
      "sweater shirt",
      "formal shirt"
    ],
    "breadcrumbTerms": [
      "shirts",
      "dress shirts",
      "casual shirts",
      "formal shirts",
      "button ups",
      "button-downs",
      "wovens"
    ],
    "urlPatterns": [
      "shirts",
      "dress-shirts",
      "casual-shirts",
      "formal-shirts",
      "button-downs",
      "shirt-jackets"
    ],
    "shopifyCategories": [
      "Shirts",
      "Dress Shirts",
      "Overshirts"
    ],
    "googleCategoryIds": [
      212
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "shell",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "cotton": "standard",
      "linen": "premium",
      "hemp": "standard",
      "silk": "premium",
      "merino": "premium",
      "cashmere": "premium",
      "wool": "standard",
      "lyocell": "standard",
      "modal": "acceptable",
      "viscose": "acceptable",
      "cupro": "standard",
      "polyester": {
        "rating": "acceptable",
        "maxPct": 35
      },
      "nylon": {
        "rating": "acceptable",
        "maxPct": 10
      },
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 3
      },
      "acrylic": "red_flag"
    },
    "bonuses": [
      {
        "match": [
          "supima",
          "sea island"
        ],
        "requires": {
          "cotton": 50
        },
        "points": 5
      },
      {
        "match": [
          "2-ply",
          "two-ply",
          "2 ply",
          "two ply"
        ],
        "requires": {
          "cotton": 50
        },
        "points": 3
      }
    ],
    "notes": "Non-iron / wrinkle-free is shown in the panel (resin finish lowers tear strength) but not scored."
  },
  "dress_skirt": {
    "label": "Dresses, skirts and blouses",
    "includes": "dresses of all lengths, skirts, blouses, jumpsuits",
    "keywords": [
      "dress",
      "dresses",
      "maxi dress",
      "midi dress",
      "mini dress",
      "shirt dress",
      "shirtdress",
      "slip dress",
      "sweater dress",
      "tee dress",
      "gown",
      "skirt",
      "skirts",
      "skort",
      "mini skirt",
      "midi skirt",
      "blouse",
      "blouses",
      "jumpsuit",
      "romper"
    ],
    "breadcrumbTerms": [
      "dresses",
      "skirts",
      "dresses & jumpsuits",
      "shirts & blouses",
      "blouses",
      "knit dresses"
    ],
    "urlPatterns": [
      "dresses",
      "skirts",
      "blouses",
      "dresses-and-jumpsuits",
      "shirts-and-blouses"
    ],
    "shopifyCategories": [
      "Dresses",
      "Skirts",
      "Skorts",
      "Blouses"
    ],
    "googleCategoryIds": [
      2271,
      1581,
      5344
    ],
    "gradeable": true,
    "gradedPart": [
      "shell",
      "body",
      "main",
      "self",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "silk": "premium",
      "linen": "premium",
      "cashmere": "premium",
      "merino": "premium",
      "wool": "standard",
      "cotton": "standard",
      "hemp": "standard",
      "viscose": "standard",
      "modal": "standard",
      "lyocell": "standard",
      "cupro": "standard",
      "acetate": "acceptable",
      "polyester": "acceptable",
      "nylon": "acceptable",
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 5
      },
      "acrylic": "red_flag",
      "triacetate": "standard"
    },
    "bonuses": [],
    "notes": "Chiffon, georgette, crepe and satin are weaves, not fibers; polyester versions are 'acceptable' because no source says when they are worse."
  },
  "jeans": {
    "label": "Jeans and denim",
    "includes": "jeans, denim jackets, denim shorts, denim skirts are dress_skirt",
    "keywords": [
      "jeans",
      "jean",
      "denim jacket",
      "jean jacket",
      "trucker jacket",
      "denim shorts",
      "jorts",
      "selvedge jean",
      "selvedge jeans"
    ],
    "breadcrumbTerms": [
      "jeans",
      "denim",
      "jeans & denim",
      "denim bottoms"
    ],
    "urlPatterns": [
      "jeans",
      "denim"
    ],
    "shopifyCategories": [
      "Jeans",
      "Denim Shorts",
      "Trucker Jackets"
    ],
    "googleCategoryIds": [
      204,
      207,
      5598
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "shell",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "cotton": "standard",
      "hemp": "standard",
      "linen": "standard",
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 5,
        "maxPct": 10
      },
      "elastomultiester": {
        "rating": "acceptable",
        "ignoreUpToPct": 5,
        "maxPct": 10
      },
      "polyester": {
        "rating": "acceptable",
        "maxPct": 10
      },
      "nylon": {
        "rating": "acceptable",
        "maxPct": 5
      },
      "lyocell": {
        "rating": "acceptable",
        "maxPct": 25
      },
      "modal": {
        "rating": "acceptable",
        "maxPct": 25
      },
      "viscose": {
        "rating": "acceptable",
        "maxPct": 20
      }
    },
    "bonuses": [],
    "notes": "Selvedge and denim weight (oz) get no bonus: loom type and a trade-off, not quality (Heddels). Pocketing is ignored."
  },
  "trousers": {
    "label": "Casual trousers and shorts",
    "includes": "chinos, khakis, corduroys, cargo pants, 5-pocket non-denim pants, linen trousers, chino and cotton shorts",
    "keywords": [
      "pants",
      "pant",
      "trousers",
      "trouser",
      "chinos",
      "chino",
      "khakis",
      "khaki",
      "slacks",
      "cargo pants",
      "corduroy pants",
      "cords",
      "5-pocket pant",
      "shorts",
      "chino shorts",
      "cargo shorts",
      "bermuda",
      "bermuda shorts"
    ],
    "breadcrumbTerms": [
      "pants",
      "trousers",
      "pants & chinos",
      "chinos",
      "bottoms",
      "non-denim bottoms",
      "shorts"
    ],
    "urlPatterns": [
      "pants",
      "trousers",
      "chinos",
      "khakis",
      "shorts"
    ],
    "shopifyCategories": [
      "Chinos",
      "Trousers",
      "Cargo Pants",
      "Chino Shorts",
      "Shorts"
    ],
    "googleCategoryIds": [
      204,
      207
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "shell",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "cotton": "standard",
      "linen": "premium",
      "hemp": "standard",
      "wool": "premium",
      "merino": "premium",
      "lyocell": "standard",
      "modal": "acceptable",
      "viscose": "acceptable",
      "polyester": {
        "rating": "acceptable",
        "maxPct": 35
      },
      "nylon": {
        "rating": "acceptable",
        "maxPct": 35
      },
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 3,
        "maxPct": 10
      },
      "elastomultiester": {
        "rating": "acceptable",
        "ignoreUpToPct": 3,
        "maxPct": 10
      },
      "acrylic": "red_flag"
    },
    "bonuses": [],
    "notes": "Running/gym shorts route to 'performance', swim shorts to 'swimwear', denim to 'jeans', wool dress trousers to 'tailoring'."
  },
  "tailoring": {
    "label": "Suits, blazers and dress trousers",
    "includes": "suits, suit jackets, blazers, sport coats, dress/suit trousers, waistcoats, tuxedos",
    "keywords": [
      "suit",
      "suits",
      "suit jacket",
      "blazer",
      "blazers",
      "sport coat",
      "sportcoat",
      "sports coat",
      "tuxedo",
      "dinner jacket",
      "waistcoat",
      "suit trousers",
      "suit pant",
      "dress pants",
      "dress trousers",
      "tailored trousers",
      "wool trousers",
      "flannel trousers",
      "pleated trousers"
    ],
    "breadcrumbTerms": [
      "suits",
      "suits & tuxedos",
      "suits & separates",
      "blazers",
      "blazers & sport coats",
      "suiting",
      "smart trousers"
    ],
    "urlPatterns": [
      "suits",
      "blazers",
      "sportcoats",
      "suiting",
      "smart-trousers"
    ],
    "shopifyCategories": [
      "Suits",
      "Blazers",
      "Tuxedos"
    ],
    "googleCategoryIds": [
      1594,
      5598
    ],
    "gradeable": true,
    "gradedPart": [
      "shell",
      "body",
      "main",
      "outer",
      "self",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "wool": "standard",
      "merino": "premium",
      "cashmere": "premium",
      "vicuna": "premium",
      "camel": "premium",
      "alpaca": "premium",
      "mohair": "premium",
      "silk": "premium",
      "linen": "premium",
      "cotton": "standard",
      "hemp": "standard",
      "lyocell": "acceptable",
      "cupro": "acceptable",
      "modal": "acceptable",
      "viscose": "acceptable",
      "polyester": {
        "rating": "acceptable",
        "maxPct": 20
      },
      "nylon": {
        "rating": "acceptable",
        "maxPct": 10
      },
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 3,
        "maxPct": 8
      },
      "acetate": "red_flag",
      "acrylic": "red_flag",
      "triacetate": "acceptable"
    },
    "liningBonus": {
      "fibers": [
        "cupro",
        "silk",
        "viscose",
        "wool"
      ],
      "minPct": 50,
      "points": 3
    },
    "bonuses": [
      {
        "match": "super_s",
        "rule": "'Super 100s' or finer (Super 100's .. Super 250's)",
        "requires": {
          "wool": 80
        },
        "points": 5
      }
    ],
    "notes": "Fused vs canvassed construction is out of scope (shown as a README objection)."
  },
  "coat": {
    "label": "Coats and non-technical jackets",
    "includes": "wool and cashmere coats, overcoats, topcoats, peacoats, trench coats, car coats, chore coats, wool and tweed jackets, bombers, leather-free fashion jackets",
    "keywords": [
      "coat",
      "overcoat",
      "topcoat",
      "top coat",
      "peacoat",
      "pea coat",
      "trench",
      "trench coat",
      "car coat",
      "chore coat",
      "chore jacket",
      "wool jacket",
      "tweed jacket",
      "harris tweed",
      "bomber",
      "bomber jacket",
      "field jacket",
      "jacket"
    ],
    "breadcrumbTerms": [
      "coats & jackets",
      "coats and jackets",
      "outerwear",
      "coats",
      "jackets"
    ],
    "urlPatterns": [
      "coats-and-jackets",
      "coats-jackets",
      "jackets-coats",
      "outerwear",
      "coats"
    ],
    "shopifyCategories": [
      "Overcoats",
      "Pea Coats",
      "Trench Coats",
      "Wrap Coats",
      "Bomber Jackets",
      "Coats & Jackets"
    ],
    "googleCategoryIds": [
      5598
    ],
    "gradeable": true,
    "gradedPart": [
      "shell",
      "body",
      "main",
      "outer",
      "self",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "wool": "standard",
      "merino": "premium",
      "cashmere": "premium",
      "camel": "premium",
      "alpaca": "premium",
      "vicuna": "premium",
      "guanaco": "premium",
      "yak": "premium",
      "mohair": "premium",
      "cotton": "standard",
      "linen": "standard",
      "hemp": "standard",
      "polyester": {
        "rating": "acceptable",
        "maxPct": 30
      },
      "nylon": {
        "rating": "acceptable",
        "maxPct": 20
      },
      "viscose": {
        "rating": "acceptable",
        "maxPct": 10
      },
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 3
      },
      "acrylic": "red_flag",
      "modacrylic": "red_flag"
    },
    "liningBonus": {
      "fibers": [
        "cupro",
        "silk",
        "viscose",
        "wool"
      ],
      "minPct": 50,
      "points": 3
    },
    "bonuses": [],
    "notes": "The 30% polyester cap is a design choice (no reliable source gives a minimum wool % for coats). 'Jacket' alone is the weakest keyword here; puffer, rain, denim and blazer phrases win over it."
  },
  "technical_shell": {
    "label": "Rain and technical shells",
    "includes": "rain jackets, hard shells, soft shells, windbreakers, anoraks, rain pants",
    "keywords": [
      "rain jacket",
      "raincoat",
      "rain coat",
      "rain shell",
      "shell jacket",
      "hard shell",
      "hardshell",
      "soft shell",
      "softshell",
      "windbreaker",
      "wind jacket",
      "anorak",
      "rain pants",
      "waterproof jacket",
      "gore-tex jacket"
    ],
    "breadcrumbTerms": [
      "rain jackets",
      "shells",
      "rainwear"
    ],
    "urlPatterns": [
      "rain-jackets",
      "rainwear",
      "shells"
    ],
    "shopifyCategories": [
      "Rain Coats",
      "Windbreakers",
      "Rain Pants"
    ],
    "googleCategoryIds": [
      5598,
      5514,
      3066
    ],
    "gradeable": false,
    "notGradeableReason": "Almost every shell is nylon or polyester. Quality comes from the membrane, layer construction (2/2.5/3-layer), denier and DWR, which fiber content does not show (OutdoorGearLab).",
    "gradedPart": [
      "shell",
      "body",
      "main",
      "first"
    ],
    "defaultRating": "standard",
    "fiberRatings": {},
    "bonuses": []
  },
  "insulated": {
    "label": "Puffers and insulated jackets",
    "includes": "down and synthetic puffers, insulated parkas, down vests, puffer vests, gilets",
    "keywords": [
      "puffer",
      "puffer jacket",
      "puffer coat",
      "puffer vest",
      "down jacket",
      "down coat",
      "down vest",
      "down parka",
      "parka",
      "insulated jacket",
      "insulated vest",
      "quilted jacket",
      "gilet",
      "primaloft",
      "synthetic insulated"
    ],
    "breadcrumbTerms": [
      "puffers",
      "down",
      "insulation",
      "insulated jackets",
      "parkas"
    ],
    "urlPatterns": [
      "puffer",
      "down-jackets",
      "insulated",
      "parkas"
    ],
    "shopifyCategories": [
      "Puffer Jackets",
      "Parkas",
      "Vests"
    ],
    "googleCategoryIds": [
      5598,
      1831
    ],
    "gradeable": true,
    "gradedPart": [
      "fill",
      "filling",
      "insulation",
      "padding"
    ],
    "gradeMode": "fill",
    "fillScores": {
      "down_fp_800_plus": 100,
      "down_fp_700_799": 90,
      "down_fp_600_699": 80,
      "down_fp_500_599": 65,
      "down_fp_below_500": 55,
      "down_fp_unknown": 60,
      "down_share_below_70pct": 45,
      "branded_synthetic": 65,
      "generic_synthetic": 45,
      "wool_fill": 70
    },
    "brandedSyntheticFills": [
      "primaloft",
      "thinsulate",
      "coreloft",
      "polartec alpha",
      "climashield",
      "thermoball",
      "plumafill",
      "kelvinator",
      "apex"
    ],
    "missingFill": "Grade shows '?' with 'fill not listed'. The shell is not graded because shell fiber barely varies.",
    "fiberRatings": {},
    "bonuses": [],
    "notes": "Fill power measures loft per weight, not total warmth; fill weight is rarely listed (OutdoorGearLab)."
  },
  "underwear": {
    "label": "Underwear",
    "includes": "briefs, boxer briefs, boxers, trunks (non-swim), bras and bralettes (non-sports), undershirts, panties, thongs, slips",
    "keywords": [
      "underwear",
      "boxer brief",
      "boxer briefs",
      "boxers",
      "briefs",
      "brief",
      "trunk",
      "trunks",
      "bra",
      "bralette",
      "panty",
      "panties",
      "knickers",
      "thong",
      "hipster",
      "undershirt",
      "slip",
      "shapewear"
    ],
    "breadcrumbTerms": [
      "underwear",
      "underwear & boxers",
      "intimates",
      "lingerie",
      "bras",
      "knickers"
    ],
    "urlPatterns": [
      "underwear",
      "intimates",
      "lingerie",
      "bras",
      "knickers"
    ],
    "shopifyCategories": [
      "Underwear",
      "Bras",
      "Women's Underpants",
      "Undershirts",
      "Shapewear"
    ],
    "googleCategoryIds": [
      2562,
      214,
      2745,
      1772,
      1578
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "first"
    ],
    "defaultRating": "acceptable",
    "perUnitPricing": true,
    "fiberRatings": {
      "cotton": "standard",
      "modal": "standard",
      "lyocell": "standard",
      "merino": "premium",
      "silk": "premium",
      "cashmere": "premium",
      "linen": "standard",
      "nylon": "standard",
      "elastane": "standard",
      "polyester": "acceptable",
      "viscose": "acceptable",
      "acrylic": "red_flag"
    },
    "bonuses": [
      {
        "match": [
          "supima"
        ],
        "requires": {
          "cotton": 50
        },
        "points": 5
      }
    ]
  },
  "sleepwear": {
    "label": "Sleepwear and loungewear",
    "includes": "pajamas, pajama sets, nightgowns, robes, lounge pants, lounge sets",
    "keywords": [
      "pajama",
      "pajamas",
      "pyjama",
      "pyjamas",
      "pj",
      "pj set",
      "sleep shirt",
      "sleepshirt",
      "nightgown",
      "nightdress",
      "nightshirt",
      "robe",
      "dressing gown",
      "lounge pant",
      "lounge pants",
      "lounge set",
      "loungewear",
      "sleep pant",
      "sleep short"
    ],
    "breadcrumbTerms": [
      "sleepwear",
      "loungewear",
      "lounge & sleepwear",
      "pajamas & loungewear",
      "nightwear",
      "lounge",
      "pajamas"
    ],
    "urlPatterns": [
      "sleepwear",
      "pajamas",
      "loungewear",
      "nightwear",
      "sleepwear-robes"
    ],
    "shopifyCategories": [
      "Pajamas",
      "Robes",
      "Nightgowns",
      "Lounge Pants",
      "Loungewear"
    ],
    "googleCategoryIds": [
      208,
      5713,
      5513,
      2580,
      2302
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "shell",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "silk": "premium",
      "cashmere": "premium",
      "merino": "premium",
      "linen": "premium",
      "cotton": "standard",
      "modal": "standard",
      "lyocell": "standard",
      "wool": "standard",
      "viscose": "acceptable",
      "cupro": "standard",
      "polyester": {
        "rating": "acceptable",
        "maxPct": 30
      },
      "nylon": {
        "rating": "acceptable",
        "maxPct": 20
      },
      "elastane": {
        "rating": "acceptable",
        "ignoreUpToPct": 5
      },
      "acrylic": "red_flag"
    },
    "bonuses": [
      {
        "match": [
          "supima"
        ],
        "requires": {
          "cotton": 50
        },
        "points": 5
      }
    ],
    "notes": "No category-specific source found; ratings reuse fiber facts from tees and underwear. Polyester 'satin' imitating silk is capped at 30%."
  },
  "socks": {
    "label": "Socks (athletic and casual)",
    "includes": "crew, ankle, no-show, hiking, running, compression and casual socks",
    "keywords": [
      "sock",
      "socks",
      "crew sock",
      "crew socks",
      "no-show",
      "no show sock",
      "ankle sock",
      "ankle socks",
      "hiking sock",
      "running sock",
      "compression sock"
    ],
    "breadcrumbTerms": [
      "socks",
      "socks & underwear",
      "underwear & socks",
      "socks & tights"
    ],
    "urlPatterns": [
      "socks"
    ],
    "shopifyCategories": [
      "Socks"
    ],
    "googleCategoryIds": [
      209
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "first"
    ],
    "defaultRating": "acceptable",
    "perUnitPricing": true,
    "fiberRatings": {
      "merino": "premium",
      "cashmere": "premium",
      "alpaca": "premium",
      "wool": "standard",
      "nylon": {
        "rating": "standard",
        "maxPct": 50
      },
      "elastane": {
        "rating": "standard",
        "maxPct": 10
      },
      "polyester": "standard",
      "acrylic": "standard",
      "polypropylene": "standard",
      "cotton": "acceptable",
      "silk": "acceptable",
      "modal": "acceptable",
      "viscose": "acceptable",
      "lyocell": "acceptable"
    },
    "bonuses": [],
    "notes": "Nylon up to ~45% is functional (Darn Tough); acrylic beats cotton for blisters (AAPSM). Over-limit nylon/elastane excess is red_flag."
  },
  "swimwear": {
    "label": "Swimwear",
    "includes": "swimsuits, one-pieces, bikinis, tankinis, swim trunks, board shorts, swim shorts, rash guards",
    "keywords": [
      "swimsuit",
      "swimsuits",
      "swimwear",
      "swim",
      "one-piece",
      "one piece swimsuit",
      "bikini",
      "bikini top",
      "bikini bottom",
      "tankini",
      "swim trunk",
      "swim trunks",
      "swim short",
      "swim shorts",
      "board short",
      "board shorts",
      "boardshorts",
      "rash guard",
      "rashguard",
      "swim brief",
      "swim briefs",
      "swim skirt"
    ],
    "breadcrumbTerms": [
      "swim",
      "swimwear",
      "swimsuits"
    ],
    "urlPatterns": [
      "swim",
      "swimwear",
      "swimsuits"
    ],
    "shopifyCategories": [
      "Swimwear",
      "Boardshorts",
      "Rash Guards",
      "One-Piece Swimsuits",
      "Swim Shorts",
      "Bikinis"
    ],
    "googleCategoryIds": [
      211
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "shell",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "nylon": "standard",
      "polyester": "standard",
      "elastane": "standard",
      "cotton": "acceptable",
      "viscose": "acceptable",
      "linen": "acceptable"
    },
    "bonuses": [
      {
        "match": [
          "chlorine resistant",
          "chlorine-resistant",
          "pbt",
          "chlorine proof"
        ],
        "points": 5
      }
    ],
    "notes": "Fiber barely differentiates swimwear; the expected-score curve is nearly flat (see price-bands.json).",
    "rightFiberVerdict": {
      "fibers": [
        "polyester",
        "nylon",
        "elastane",
        "pla"
      ],
      "minPct": 85,
      "message": "Right fiber for swimwear. Fiber barely separates swimsuits by price; the price pays for cut, lining and construction."
    }
  },
  "performance_top": {
    "label": "Performance tops, base layers and technical fleece",
    "includes": "running/gym/training tops, performance and golf polos, base layers, technical fleece jackets and pullovers",
    "keywords": [
      "running shirt",
      "running tee",
      "tech tee",
      "performance tee",
      "performance polo",
      "golf polo",
      "training top",
      "workout top",
      "gym top",
      "base layer",
      "baselayer",
      "thermal top",
      "long johns",
      "long underwear",
      "fleece jacket",
      "fleece pullover",
      "fleece vest",
      "half-zip fleece",
      "quarter-zip fleece",
      "midlayer",
      "active tank",
      "running tank"
    ],
    "breadcrumbTerms": [
      "activewear",
      "sportswear",
      "active",
      "base layers",
      "thermals",
      "long johns",
      "fleece",
      "activewear tops",
      "sports tops"
    ],
    "urlPatterns": [
      "activewear-tops",
      "sportswear/tops",
      "baselayer",
      "base-layer",
      "thermal",
      "fleece"
    ],
    "shopifyCategories": [
      "Activewear Tops",
      "Base Layer Tops",
      "Long Johns"
    ],
    "googleCategoryIds": [
      5322,
      1807
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "shell",
      "face",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "polyester": "standard",
      "nylon": "standard",
      "elastane": "standard",
      "polypropylene": "standard",
      "merino": "premium",
      "wool": "standard",
      "cashmere": "acceptable",
      "silk": "acceptable",
      "lyocell": "acceptable",
      "modal": "acceptable",
      "viscose": "acceptable",
      "cotton": {
        "rating": "acceptable",
        "maxPct": 30
      },
      "acrylic": "acceptable"
    },
    "bonuses": [],
    "notes": "Merino is premium here because the odor evidence (Callewaert 2014) is from shirts. Cotton above 30% is scored red_flag for the excess (De Sousa 2014, Özkan 2023)."
  },
  "performance_bottom": {
    "label": "Activewear bottoms and sports bras",
    "includes": "running and gym shorts, leggings, tights, bike shorts, track pants, athletic skorts, sports bras",
    "keywords": [
      "leggings",
      "legging",
      "running tights",
      "tights",
      "sports bra",
      "sport bra",
      "running short",
      "running shorts",
      "gym shorts",
      "training shorts",
      "bike short",
      "bike shorts",
      "yoga pant",
      "yoga pants",
      "track pant",
      "track pants",
      "athletic skort",
      "tennis skort",
      "golf skort",
      "tennis skirt"
    ],
    "breadcrumbTerms": [
      "activewear",
      "sportswear",
      "active",
      "leggings",
      "sports bras",
      "activewear bottoms",
      "active shorts"
    ],
    "urlPatterns": [
      "activewear-bottoms",
      "active-shorts",
      "leggings",
      "sports-bras",
      "sportswear/leggings"
    ],
    "shopifyCategories": [
      "Activewear Pants",
      "Leggings",
      "Sports Bras",
      "Shorts"
    ],
    "googleCategoryIds": [
      5322
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "shell",
      "face",
      "first"
    ],
    "defaultRating": "acceptable",
    "fiberRatings": {
      "polyester": "standard",
      "nylon": "standard",
      "elastane": "standard",
      "polypropylene": "standard",
      "merino": "standard",
      "wool": "standard",
      "cashmere": "acceptable",
      "silk": "acceptable",
      "lyocell": "acceptable",
      "modal": "acceptable",
      "viscose": "acceptable",
      "cotton": {
        "rating": "acceptable",
        "maxPct": 30
      },
      "acrylic": "acceptable"
    },
    "bonuses": [],
    "notes": "No independent evidence separates nylon from polyester, or branded fabrics from generic ones, in shorts and leggings. Merino is standard, not premium: the odor evidence is from shirts and merino is rare in compression wear.",
    "rightFiberVerdict": {
      "fibers": [
        "polyester",
        "nylon",
        "elastane",
        "polypropylene",
        "elastomultiester"
      ],
      "minPct": 85,
      "message": "Right fiber for this garment. Brands at every price use the same synthetics here; the price pays for construction, fit and features, which this does not grade."
    }
  },
  "dress_socks": {
    "label": "Dress socks",
    "includes": "dress socks, trouser socks, over-the-calf socks",
    "keywords": [
      "dress sock",
      "dress socks",
      "trouser sock",
      "trouser socks",
      "over-the-calf",
      "over the calf",
      "otc sock",
      "mid-calf dress sock"
    ],
    "breadcrumbTerms": [
      "dress socks"
    ],
    "urlPatterns": [
      "dress-socks"
    ],
    "shopifyCategories": [
      "Socks"
    ],
    "googleCategoryIds": [
      209
    ],
    "gradeable": true,
    "gradedPart": [
      "body",
      "main",
      "first"
    ],
    "defaultRating": "acceptable",
    "perUnitPricing": true,
    "fiberRatings": {
      "merino": "premium",
      "cashmere": "premium",
      "silk": "premium",
      "wool": "standard",
      "cotton": "standard",
      "nylon": {
        "rating": "standard",
        "maxPct": 30
      },
      "elastane": {
        "rating": "standard",
        "maxPct": 10
      },
      "polyester": "acceptable",
      "acrylic": "acceptable",
      "modal": "acceptable",
      "viscose": "acceptable",
      "lyocell": "acceptable"
    },
    "bonuses": [],
    "notes": "Split from socks (W9): cotton is the normal dress-sock fiber; the athletic blister evidence (AAPSM) does not apply. Judgment: no dress-sock-specific source."
  }
};
var module;// Rule-only extractor prototype. Pure DOM code: runs inside a page (like a content
// script) or against a linkedom document. No AI, no network except Shopify's own .js feed.
// Usage: extractFromDocument(document, location.href, fibersJson, categoriesJson)
function extractFromDocument(doc, url, FIBERS, CATS) {
  const out = { url, signals: {}, price: null, compareAt: null, currency: null, title: null,
    compositions: [], composition: null, category: null, notes: [] };

  // ---------- 1. structured data ----------
  const ld = [];
  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try { const j = JSON.parse(s.textContent); ld.push(...[].concat(j['@graph'] || j)); } catch { out.notes.push('bad JSON-LD'); }
  }
  const flat = [];
  const walk = (o) => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) return o.forEach(walk); flat.push(o); for (const k in o) if (typeof o[k] === 'object') walk(o[k]); };
  walk(ld);
  const typeOf = (o) => [].concat(o['@type'] || []).join(',');
  const products = flat.filter((o) => /(^|,)(Product|ProductGroup)(,|$)/.test(typeOf(o)));
  const topProduct = ld.find((o) => /(^|,)(Product|ProductGroup)(,|$)/.test(typeOf(o))) || products[0];
  const meta = (p) => doc.querySelector(`meta[property="${p}"],meta[name="${p}"]`)?.getAttribute('content');
  const html = doc.documentElement.outerHTML;
  out.signals = {
    jsonLdProduct: !!topProduct,
    jsonLdTypes: [...new Set(ld.map(typeOf))].join(' '),
    ogType: meta('og:type') || null,
    shopify: /cdn\.shopify\.com|Shopify\.shop|\/cdn\/shop\//.test(html),
    nextData: !!doc.getElementById('__NEXT_DATA__'),
    itemList: ld.some((o) => /ItemList|CollectionPage/.test(typeOf(o))),
  };
  out.signals.isPDP = (out.signals.jsonLdProduct && !out.signals.itemList) || out.signals.ogType === 'product';

  // ---------- 2. title ----------
  const deco = (s) => s.replace(/&#(\d+);/g, (_, d) => String.fromCharCode(+d)).replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  out.title = deco(topProduct?.name || meta('og:title') || doc.querySelector('h1')?.textContent || '').trim().replace(/\s+/g, ' ');

  // ---------- 3. price ----------
  const offersOf = (p) => {
    const o = [];
    const add = (x) => { if (!x) return; for (const y of [].concat(x)) { o.push(y); if (y.offers) add(y.offers); } };
    add(p?.offers); for (const v of [].concat(p?.hasVariant || [])) add(v.offers);
    return o;
  };
  const offers = offersOf(topProduct);
  const prices = [];
  for (const o of offers) {
    const pr = o.price ?? o.lowPrice ?? o.priceSpecification?.price ?? [].concat(o.priceSpecification || []).find((s) => !s.priceType)?.price;
    if (pr != null && !isNaN(+pr) && +pr > 0) prices.push(+pr);
    out.currency ||= o.priceCurrency || o.priceSpecification?.priceCurrency || [].concat(o.priceSpecification || [])[0]?.priceCurrency;
    for (const s of [].concat(o.priceSpecification || [])) if (/Strikethrough|ListPrice/.test(s.priceType || '')) out.compareAt = +s.price;
  }
  if (prices.length) { out.price = Math.min(...prices); out.priceSource = 'json-ld'; if (new Set(prices).size > 1) out.notes.push(`variant prices ${Math.min(...prices)}–${Math.max(...prices)}`); }
  if (out.price == null) {
    const m = meta('product:price:amount') || meta('og:price:amount') || doc.querySelector('[itemprop=price]')?.getAttribute('content');
    if (m && +m > 0) { out.price = +m; out.priceSource = 'meta'; out.currency ||= meta('product:price:currency') || meta('og:price:currency'); }
  }
  // DOM price: elements whose class/id/data-test mentions price, near the top of the product area
  const money = /(?:US)?\$\s?(\d{1,4}(?:,\d{3})*(?:\.\d{2})?)/;
  const priceEls = [...doc.querySelectorAll('[class*="price" i],[id*="price" i],[data-test*="price" i],[data-testid*="price" i],[itemprop="price"]')]
    .filter((e) => !e.closest('[class*="recommend" i],[class*="carousel" i],[class*="upsell" i],[class*="related" i],footer,nav,header'));
  const struck = (e) => !!e.closest('s,del,strike,[class*="strike" i],[class*="was" i],[class*="compare" i],[class*="original" i],[class*="regular" i],[class*="crossed" i],[class*="list-price" i]');
  let domCurrent = null, domWas = null;
  for (const e of priceEls) {
    const t = (e.textContent || '').trim();
    if (t.length > 80 || /payments? of|installments?|or 4|afterpay|klarna|off\b|save/i.test(t)) continue;
    const m = t.match(money); if (!m) continue;
    const v = +m[1].replace(/,/g, '');
    if (struck(e) || /\b(was|reg\.?|compare at|orig\.?)\b/i.test(t)) domWas ??= v; else domCurrent ??= v;
  }
  if (out.price == null && domCurrent != null) { out.price = domCurrent; out.priceSource = 'dom'; out.currency ||= 'USD?'; }
  if (domWas != null && out.compareAt == null && out.price != null && domWas > out.price) { out.compareAt = domWas; out.compareSource = 'dom'; }
  out.domPrice = domCurrent;
  if (out.priceSource === 'json-ld' && prices.length && new Set(prices).size > 1 && domCurrent != null && prices.includes(domCurrent)) { out.price = domCurrent; out.priceSource = 'json-ld+dom'; }

  // ---------- 4. composition ----------
  const syn = [];
  for (const [key, f] of Object.entries(FIBERS)) if (!key.startsWith('_')) for (const s of f.synonyms || []) syn.push([s.toLowerCase(), key]);
  syn.sort((a, b) => b[0].length - a[0].length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const fiberAlt = syn.map(([s]) => esc(s)).join('|');
  const lookup = Object.fromEntries(syn);
  const mod = "(?:[A-Za-z®™©+'\\-]+\\s+){0,4}?"; // up to 4 modifier words: "Recycled", "RWS Extrafine", "TENCEL™"
  // A = "80% Organic Cotton" ; B = "Cotton 80%"
  const reA = new RegExp(`(\\d{1,3}(?:[.,]\\d+)?)\\s?%\\s*${mod}(${fiberAlt})(?![a-z])`, 'gi');
  const reB = new RegExp(`(?<![a-z])(${fiberAlt})\\s*:?\\s*(\\d{1,3}(?:[.,]\\d+)?)\\s?%`, 'gi');
  const PART = /(shell|outer(?:\s*shell)?|body|main(?:\s*(?:body|fabric|material))?|self|face|lining|body lining|sleeve lining|pocketing|pocket lining|rib(?:bing)?|trim|contrast|fill(?:ing)?|insulation|padding|filling|yoke|back|front|cup lining|gusset|mesh|interior|exterior|fabric|material|composition|content)\s*[:\-–]?\s*$/i;

  // text sources, best first: labelled detail sections in the product area -> whole page minus noise -> JSON blobs
  const NOISE = 'header,nav,footer,script,style,noscript,[class*="review" i],[id*="review" i],[class*="recommend" i],[class*="also-like" i],[class*="you-may" i],[class*="upsell" i],[class*="cross-sell" i],[class*="related" i],[class*="carousel" i],[class*="recently" i],[class*="cookie" i],[class*="newsletter" i],[aria-label*="review" i]';
  const textOf = (root) => {
    const c = root.cloneNode(true);
    for (const n of c.querySelectorAll(NOISE)) n.remove();
    // add separators between block elements so "Cotton" and "100%" in different cells don't glue wrongly
    for (const n of c.querySelectorAll('li,p,div,br,td,th,dd,dt,h1,h2,h3,h4,h5,span')) n.append?.(doc.createTextNode(' ¦ '));
    return (c.textContent || '').replace(/[ \t\r\n]+/g, ' ');
  };
  const sources = [];
  if (doc.body) sources.push(['page text', textOf(doc.body)]);
  for (const p of products) for (const k of ['material', 'description']) if (typeof p[k] === 'string') sources.push([`json-ld ${k}`, p[k].replace(/<[^>]+>/g, ' ')]);
  for (const p of products) for (const ap of [].concat(p.additionalProperty || [])) if (ap?.value) sources.push(['json-ld additionalProperty', `${ap.name}: ${ap.value}`]);
  const nd = doc.getElementById('__NEXT_DATA__'); if (nd) sources.push(['__NEXT_DATA__', nd.textContent.replace(/\\u0025/g, '%').replace(/\\n|\\"/g, ' ')]);

  const parseText = (text, src) => {
    const hits = [];
    for (const m of text.matchAll(reA)) hits.push({ i: m.index, end: m.index + m[0].length, pct: +m[1].replace(',', '.'), fiber: lookup[m[2].toLowerCase()], raw: m[0] });
    for (const m of text.matchAll(reB)) if (!hits.some((h) => m.index < h.end && m.index + m[0].length > h.i)) hits.push({ i: m.index, end: m.index + m[0].length, pct: +m[2].replace(',', '.'), fiber: lookup[m[1].toLowerCase()], raw: m[0] });
    hits.sort((a, b) => a.i - b.i);
    // group hits separated by short connectors into runs
    const runs = []; let cur = null;
    for (const h of hits) {
      const gap = cur ? text.slice(cur.end, h.i) : '';
      const PARTWORD = /\b(shell|lining|face|interior|exterior|body|trim|rib|fill|filling|insulation|pocket\w*|contrast|back|yoke|mesh|gusset)\b/i;
      if (cur && gap.length <= 14 && !/[:;]|\.\s/.test(gap) && !PARTWORD.test(gap)) { cur.items.push(h); cur.end = h.end; }
      else { cur = { start: h.i, end: h.end, items: [h] }; runs.push(cur); }
    }
    return runs.map((r) => {
      const before = text.slice(Math.max(0, r.start - 40), r.start);
      let label = (before.match(/([A-Za-z][A-Za-z0-9 ]{1,25}?)\s*[:\-–]?\s*$/) || [])[1]?.trim().toLowerCase() || null;
      const after = text.slice(r.end, r.end + 25).match(/^\s*(shell|lining|face|interior|exterior|body|trim|rib|fill|insulation|pocketing|pocket lining|contrast)\b/i);
      if (after) label = after[1].toLowerCase();
      const prose = !!label && (label.split(' ').length >= 3 || /made|from|with|blend of|crafted|filled|knit|woven/.test(label));
      const parts = {}; for (const it of r.items) parts[it.fiber] = +((parts[it.fiber] || 0) + it.pct).toFixed(1);
      const sum = +Object.values(parts).reduce((a, b) => a + b, 0).toFixed(1);
      return { src, label, prose, n: r.items.length, parts, sum, snippet: text.slice(Math.max(0, r.start - 30), r.end + 10).replace(/¦/g, '|').trim() };
    });
  };
  const seen = new Set();
  for (const [src, text] of sources) for (const c of parseText(text, src)) {
    const k = JSON.stringify(c.parts) + c.label; if (seen.has(k)) continue; seen.add(k);
    // drop junk: "100% satisfaction" can't match (needs a fiber), but "100% recycled" + "polyester" far away can't either
    out.compositions.push(c);
  }
  // choose the graded composition: sums to ~100, prefer main-part labels, page text, earliest
  const ok = out.compositions.filter((c) => c.sum >= 97 && c.sum <= 103);
  const MAIN = /shell|outer|body|main|self|face|fabric|material|composition|content/;
  const SKIP = /lining|pocket|rib|trim|contrast|yoke|gusset|mesh|interior|back/;
  const FILL = /fill|insulation|padding/;
  const rank = (c) => (c.label && MAIN.test(c.label) && !SKIP.test(c.label) ? 3 : 0) - (c.label && (SKIP.test(c.label) || FILL.test(c.label)) ? 6 : 0) + Math.min(c.n - 1, 2) - (c.prose ? 2 : 0) - (c.src === 'page text' ? 0 : 0.5);
  out.composition = ok.map((c, i) => ({ c, s: rank(c) - i * 0.001 })).sort((a, b) => b.s - a.s)[0]?.c || null;
  const fill = out.compositions.find((c) => c.label && FILL.test(c.label)); if (fill) out.fill = fill.parts;
  // fill power for puffers
  const fp = html.match(/(\d{3})\s*(?:\+\s*)?-?\s*fill(?:[\s-]*power)?/i); if (fp) out.fillPower = +fp[1];
  // names-only fallback ("Material: Merino Wool, Spandex")
  if (!out.composition) {
    const t = sources[0]?.[1] || '';
    const m = t.match(new RegExp(`(?:material|fabric|composition|content)s?\\s*[:\\-]\\s*((?:${mod}(?:${fiberAlt})\\s*(?:,|/|&|and|\\+)?\\s*){1,4})`, 'i'));
    if (m) out.namesOnly = m[1].trim().slice(0, 80);
  }

  // ---------- 5. category (title head noun, longest keyword, rightmost) ----------
  const crumbs = flat.filter((o) => typeOf(o) === 'BreadcrumbList').flatMap((b) => [].concat(b.itemListElement || []).map((e) => e.name || e.item?.name)).filter(Boolean);
  out.breadcrumbs = crumbs.join(' > ') || null;
  const title = ` ${out.title.toLowerCase()} `;
  const nonApp = CATS._global.nonApparelKeywords.find((k) => new RegExp(`(?<![a-z-])${esc(k)}(?![a-z-])`).test(title) && !CATS._global.nonApparelPhraseExceptions.some((x) => title.includes(x)));
  let best = null;
  for (const [cat, c] of Object.entries(CATS)) {
    if (cat.startsWith('_')) continue;
    for (const k of c.keywords || []) {
      const re = new RegExp(`(?<![a-z])${esc(k.toLowerCase())}(?![a-z])`, 'g'); let m;
      while ((m = re.exec(title))) { const score = (m.index + k.length) * 100 + k.length; if (!best || score > best.score) best = { cat, k, score }; }
    }
  }
  out.category = nonApp && !best ? `not apparel (${nonApp})` : best ? best.cat : null;
  out.categoryKeyword = best?.k || nonApp || null;
  return out;
}
if (typeof module !== 'undefined') module.exports = { extractFromDocument };

const r=extractFromDocument(document,location.href,FIBERS,CATS);
if(r.signals.shopify&&/\/products\//.test(location.pathname)){try{const j=await(await fetch(location.pathname+".js")).json();r.shopifyFeed={price:j.price/100,compareAt:j.compare_at_price?j.compare_at_price/100:null};}catch(e){}}
console.log("%cMaterial grader test","font-weight:bold;font-size:14px");
console.table({title:r.title,price:r.shopifyFeed?.price??r.price,wasPrice:r.shopifyFeed?.compareAt??r.compareAt,currency:r.currency,composition:r.composition?Object.entries(r.composition.parts).map(([f,v])=>v+"% "+f).join(", "):(r.namesOnly?"names only: "+r.namesOnly:"NOT FOUND"),foundIn:r.composition?.snippet,category:r.category,productPage:r.signals.isPDP});
console.log("all compositions found:",r.compositions);return r;})();

const LABELS = {
  acneRegion: {
    forehead: "Forehead / T-zone",
    cheeks: "Cheeks",
    chin: "Chin",
    jawline: "Jawline",
    nose: "Nose",
    chest: "Chest",
    back: "Back",
    shoulders: "Shoulders",
  },
  breakoutType: {
    blackheads: "Blackheads",
    whiteheads: "Whiteheads",
    inflamed_pimples: "Red inflamed pimples",
    painful_deep_bumps: "Deep painful bumps",
    post_acne_marks: "Flat post-acne marks",
    textural_scars: "Indented or raised scars",
  },
  concern: {
    active_acne: "Active breakouts",
    oil_control: "Oil control",
    dark_spots: "Dark or red marks",
    redness: "Redness and irritation",
    texture: "Texture and smoothness",
    prevention: "Prevention",
  },
  skinType: {
    oily: "Oily",
    combination: "Combination",
    dry: "Dry",
    sensitive: "Sensitive",
    not_sure: "Not sure",
  },
  climate: {
    hot_humid: "Hot + humid",
    hot_dry: "Hot + dry",
    cold_dry: "Cold + dry",
    mixed_indoor: "Mixed / indoors",
  },
  sensitivity: {
    low: "Low reactivity",
    medium: "Medium reactivity",
    high: "High reactivity",
  },
  sunscreenPreference: {
    no_preference: "No sunscreen preference",
    lightweight: "Lightweight finish",
    tinted: "Tinted sunscreen",
    mineral: "Mineral only",
  },
  budget: {
    budget: "Budget",
    mid: "Mid-range",
    premium: "Premium",
  },
  pregnancyStatus: {
    no: "Not pregnant / breastfeeding",
    yes: "Pregnant, breastfeeding, or trying",
    prefer_not_to_say: "Prefer not to say",
  },
  routineStyle: {
    minimal: "Minimal routine",
    balanced: "Balanced routine",
    full: "Detailed routine",
  },
  avoidIngredients: {
    fragrance: "Fragrance",
    benzoyl_peroxide: "Benzoyl peroxide",
    salicylic_acid: "Salicylic acid",
    retinoids: "Retinoids",
    niacinamide: "Niacinamide",
    silicones: "Silicones",
    chemical_filters: "Chemical sunscreen filters",
    none: "No ingredient avoids",
  },
  currentActives: {
    none: "No active products",
    benzoyl_peroxide: "Benzoyl peroxide",
    salicylic_acid: "Salicylic acid",
    retinoid: "Retinoid / adapalene",
    vitamin_c: "Vitamin C",
    prescription: "Prescription acne medicine",
  },
  reactions: {
    none: "No major reactions",
    dryness: "Dryness / flaking",
    burning: "Burning / stinging",
    tightness: "Tightness",
    breakouts_from_products: "Products seem to trigger breakouts",
  },
  severity: {
    mild: "Mild",
    moderate: "Moderate",
    severe: "Severe",
  },
  duration: {
    under_1_month: "Under 1 month",
    "1_to_3_months": "1 to 3 months",
    "3_plus_months": "More than 3 months",
  },
  picking: {
    never: "Rarely picks",
    sometimes: "Sometimes picks",
    often: "Often picks",
  },
};

const PRODUCTS = {
  vanicreamGentleCleanser: {
    id: "vanicreamGentleCleanser",
    name: "Vanicream Gentle Facial Cleanser",
    brand: "Vanicream",
    category: "Cleanse",
    tier: "Budget",
    link: "https://www.vanicream.com/products/vanicream_facial_cleanser.cfm",
    how: "Massage onto damp skin for 20 to 30 seconds and rinse. Use morning and night, especially if your skin feels stripped by stronger acne products.",
    caution: "This is the calming fallback when your skin barrier is feeling touchy.",
  },
  panoxylCreamyWash: {
    id: "panoxylCreamyWash",
    name: "PanOxyl Acne Creamy Wash 4% Benzoyl Peroxide",
    brand: "PanOxyl",
    category: "Cleanse",
    tier: "Budget",
    link: "https://panoxyl.com/acne-products/acne-creamy-wash/",
    how: "Use on damp skin, massage for 1 to 2 minutes, then rinse well. Start once daily and increase only if your skin stays comfortable.",
    caution: "Benzoyl peroxide can bleach towels, pillowcases, and shirt collars.",
  },
  panoxylClarifyingExfoliant: {
    id: "panoxylClarifyingExfoliant",
    name: "PanOxyl Clarifying Exfoliant 2% Salicylic Acid",
    brand: "PanOxyl",
    category: "Treat",
    tier: "Budget",
    link: "https://panoxyl.com/acne-products/clarifying-exfoliant/",
    how: "Apply a thin layer to the entire acne-prone area, not just single pimples. Start 2 to 3 times per week and increase only if you are not getting dry or stingy.",
    caution: "Do not stack this with adapalene in the same routine if you are easily irritated.",
  },
  panoxylAdapalene: {
    id: "panoxylAdapalene",
    name: "PanOxyl Adapalene Gel 0.1%",
    brand: "PanOxyl",
    category: "Treat",
    tier: "Budget",
    link: "https://panoxyl.com/acne-products/adapalene-gel/",
    how: "At night, apply a pea-sized amount as a thin layer over the full acne-prone area. Start 2 nights a week, then every other night, then nightly if your skin stays comfortable.",
    caution: "Retinoids are filtered out here if pregnancy is a factor or if you already said you use a retinoid or prescription acne medicine.",
  },
  ordinaryAzelaic: {
    id: "ordinaryAzelaic",
    name: "The Ordinary Azelaic Acid Suspension 10%",
    brand: "The Ordinary",
    category: "Treat",
    tier: "Budget",
    link: "https://theordinary.com/en-us/azelaic-acid-suspension-10-100407.html",
    how: "Apply a small amount on clean skin in the morning or on non-retinoid nights. Keep it away from eyes and lips, and use sunscreen during the day.",
    caution: "This formula contains silicones, so it is skipped if you told the app to avoid them.",
  },
  panoxylBodySpray: {
    id: "panoxylBodySpray",
    name: "PanOxyl Acne Banishing Body Spray 2% Salicylic Acid",
    brand: "PanOxyl",
    category: "Body Treat",
    tier: "Budget",
    link: "https://panoxyl.com/acne-products/panoxyl-acne-banishing-body-spray/",
    how: "Spray onto clean chest, back, or shoulders and let it dry. The 360-degree spray is easiest after showering.",
    caution: "Body only. PanOxyl explicitly says not to spray this on the face, and this formula also contains niacinamide.",
  },
  panoxylOvernightPatches: {
    id: "panoxylOvernightPatches",
    name: "PanOxyl Overnight Spot Patches",
    brand: "PanOxyl",
    category: "Targeted extra",
    tier: "Budget",
    link: "https://panoxyl.com/acne-products/panoxyl-pm-overnight-spot-patches/",
    how: "Place on clean, dry skin overnight over whiteheads or picked spots. Remove in the morning.",
    caution: "Best for surface spots and to stop picking, not for deep cystic bumps.",
  },
  panoxylBrighteningPatches: {
    id: "panoxylBrighteningPatches",
    name: "PanOxyl Blemish Aftercare Brightening Patches",
    brand: "PanOxyl",
    category: "Targeted extra",
    tier: "Budget",
    link: "https://panoxyl.com/acne-products/panoxyl-pm-blemish-aftercare-brightening-patches/",
    how: "Apply to flat post-acne marks overnight after cleansing and remove in the morning.",
    caution: "This one includes niacinamide, so it is filtered out if you asked to avoid niacinamide.",
  },
  vanicreamDailyMoisturizer: {
    id: "vanicreamDailyMoisturizer",
    name: "Vanicream Daily Facial Moisturizer",
    brand: "Vanicream",
    category: "Moisturize",
    tier: "Budget",
    link: "https://www.vanicream.com/product/vanicream-daily-facial-moisturizer",
    how: "Apply after treatments or whenever skin feels tight. Use morning and night if you need barrier support.",
    caution: "Great fit when you need something simple, non-comedogenic, and low-drama.",
  },
  panoxylBalancingMoisturizer: {
    id: "panoxylBalancingMoisturizer",
    name: "PanOxyl Balancing Repair Moisturizer",
    brand: "PanOxyl",
    category: "Moisturize",
    tier: "Budget",
    link: "https://panoxyl.com/acne-products/repair-moisturizer/",
    how: "Use as the last step of your night routine. Smooth over face and neck after your active treatment dries down.",
    caution: "This is better when acne treatments are drying you out but you still want a lightweight feel.",
  },
  panoxylOilControlSpf: {
    id: "panoxylOilControlSpf",
    name: "PanOxyl Oil Control Moisturizer SPF 30",
    brand: "PanOxyl",
    category: "Protect",
    tier: "Budget",
    link: "https://panoxyl.com/acne-products/panoxyl-am-oil-control-moisturizer/",
    how: "Apply generously 15 minutes before sun exposure and reapply every 2 hours when you are outside.",
    caution: "This doubles as sunscreen and daytime moisturizer, so it keeps the morning routine simple.",
  },
  vanicreamSpf30: {
    id: "vanicreamSpf30",
    name: "Vanicream Facial Moisturizer SPF 30",
    brand: "Vanicream",
    category: "Protect",
    tier: "Budget",
    link: "https://www.vanicream.com/product/facial-moisturizer-with-spf",
    how: "Apply liberally as the last morning step 15 minutes before sun exposure and reapply every 2 hours when outdoors.",
    caution: "A good mineral sunscreen option when you want something simpler and more sensitive-skin friendly.",
  },
  eltaUvClear: {
    id: "eltaUvClear",
    name: "EltaMD UV Clear Broad-Spectrum SPF 46",
    brand: "EltaMD",
    category: "Protect",
    tier: "Premium",
    link: "https://eltamd.com/products/uv-clear-broad-spectrum-spf-46",
    how: "Use as the last morning step and reapply every 2 hours during sun exposure.",
    caution: "This sunscreen contains niacinamide, so it is skipped if that ingredient bothers you.",
  },
  lrpTintedMineral: {
    id: "lrpTintedMineral",
    name: "La Roche-Posay Anthelios Mineral Tinted Sunscreen",
    brand: "La Roche-Posay",
    category: "Protect",
    tier: "Premium",
    link: "https://www.laroche-posay.us/our-products/sunscreen/tinted-sunscreen/anthelios-mineral-tinted-sunscreen-for-face-with-spf-antheliosmineraltintedsunscreen.html",
    how: "Apply as the last morning step and reapply every 2 hours if you are outside. The tint also helps cosmetically soften the look of marks.",
    caution: "Useful when you want a mineral-only option or you care a lot about post-acne marks.",
  },
};

const GUIDANCE_SOURCES = [
  {
    label: "AAD: Skin care for acne-prone skin",
    url: "https://www.aad.org/public/diseases/acne/skin-care",
  },
  {
    label: "AAD: Adult acne treatment dermatologists recommend",
    url: "https://www.aad.org/public/diseases/acne-and-rosacea/how-to-treat-different-types-of-acne",
  },
  {
    label: "AAD: 9 things to try when acne won’t clear",
    url: "https://www.aad.org/public/diseases/acne/diy/wont-clear",
  },
  {
    label: "AAD: Adult acne overview",
    url: "https://www.aad.org/public/diseases/acne-and-rosacea/adult-acne",
  },
  {
    label: "AAD: Acne scars overview",
    url: "https://www.aad.org/public/diseases/acne/derm-treat",
  },
];

const form = document.getElementById("intakeForm");
const photoInput = document.getElementById("photoInput");
const photoGrid = document.getElementById("photoGrid");
const wizardFeedback = document.getElementById("wizardFeedback");
const progressSteps = Array.from(document.querySelectorAll(".progress-step"));
const stepPanels = Array.from(document.querySelectorAll(".wizard-step"));
const summarySnapshot = document.getElementById("summarySnapshot");
const progressMeterFill = document.getElementById("progressMeterFill");
const resultsPanel = document.getElementById("resultsPanel");
const resultSummary = document.getElementById("resultSummary");
const warningGrid = document.getElementById("warningGrid");
const amRoutine = document.getElementById("amRoutine");
const pmRoutine = document.getElementById("pmRoutine");
const bodyRoutine = document.getElementById("bodyRoutine");
const bodyRoutineSection = document.getElementById("bodyRoutineSection");
const extrasRoutine = document.getElementById("extrasRoutine");
const coachingList = document.getElementById("coachingList");
const sourceLinks = document.getElementById("sourceLinks");
const copyRoutineButton = document.getElementById("copyRoutineButton");
const copyStatus = document.getElementById("copyStatus");

let currentStep = 0;
let photoEntries = [];
let latestResult = null;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function checkedValues(name) {
  return Array.from(form.querySelectorAll(`[name="${name}"]:checked`)).map(
    (input) => input.value,
  );
}

function singleValue(name) {
  const checked = form.querySelector(`[name="${name}"]:checked`);
  return checked ? checked.value : "";
}

function labelValue(group, value) {
  if (!value) return "Not answered yet";
  return LABELS[group]?.[value] ?? value;
}

function labelList(group, values) {
  if (!values.length) return "Not answered yet";
  return values.map((value) => labelValue(group, value)).join(", ");
}

function collectProfile() {
  return {
    acneRegion: checkedValues("acneRegion"),
    duration: singleValue("duration"),
    breakoutType: checkedValues("breakoutType"),
    concern: checkedValues("concern"),
    severity: singleValue("severity"),
    picking: singleValue("picking"),
    skinType: singleValue("skinType"),
    climate: singleValue("climate"),
    sensitivity: singleValue("sensitivity"),
    sunscreenPreference: singleValue("sunscreenPreference"),
    budget: singleValue("budget"),
    avoidIngredients: checkedValues("avoidIngredients").filter((value) => value !== "none"),
    currentActives: checkedValues("currentActives").filter((value) => value !== "none"),
    reactions: checkedValues("reactions").filter((value) => value !== "none"),
    pregnancyStatus: singleValue("pregnancyStatus"),
    routineStyle: singleValue("routineStyle"),
    currentProducts: form.elements.currentProducts.value.trim(),
    notes: form.elements.notes.value.trim(),
    photoCount: photoEntries.length,
  };
}

function inferProfileFlags(profile) {
  const textBlob = `${profile.currentProducts} ${profile.notes}`.toLowerCase();
  const faceRegions = ["forehead", "cheeks", "chin", "jawline", "nose"];
  const bodyRegions = ["chest", "back", "shoulders"];
  const hasAvoid = (ingredient) => profile.avoidIngredients.includes(ingredient);

  const alreadyUsingRetinoid =
    profile.currentActives.includes("retinoid") ||
    profile.currentActives.includes("prescription") ||
    /tretinoin|adapalene|trifarotene|tazarotene|winlevi|clindamycin|dapsone|benzaclin|epiduo|aklief/i.test(
      textBlob,
    );

  return {
    face: profile.acneRegion.some((area) => faceRegions.includes(area)),
    body: profile.acneRegion.some((area) => bodyRegions.includes(area)),
    inflamed:
      profile.breakoutType.includes("inflamed_pimples") ||
      profile.breakoutType.includes("painful_deep_bumps"),
    deepPainful:
      profile.breakoutType.includes("painful_deep_bumps") || profile.severity === "severe",
    comedonal:
      profile.breakoutType.includes("blackheads") ||
      profile.breakoutType.includes("whiteheads"),
    darkMarks:
      profile.breakoutType.includes("post_acne_marks") ||
      profile.concern.includes("dark_spots"),
    trueScars: profile.breakoutType.includes("textural_scars"),
    dryOrSensitive:
      profile.skinType === "dry" ||
      profile.skinType === "sensitive" ||
      profile.sensitivity === "high" ||
      profile.reactions.includes("burning") ||
      profile.reactions.includes("tightness"),
    oilyLean:
      profile.skinType === "oily" ||
      profile.skinType === "combination" ||
      profile.concern.includes("oil_control"),
    dryClimate: profile.climate === "hot_dry" || profile.climate === "cold_dry",
    humidClimate: profile.climate === "hot_humid",
    avoidBp: hasAvoid("benzoyl_peroxide"),
    avoidSa: hasAvoid("salicylic_acid"),
    avoidRetinoid:
      hasAvoid("retinoids") || profile.pregnancyStatus === "yes" || profile.pregnancyStatus === "prefer_not_to_say",
    avoidNiacinamide: hasAvoid("niacinamide"),
    avoidSilicones: hasAvoid("silicones"),
    preferMineral:
      hasAvoid("chemical_filters") || profile.sunscreenPreference === "mineral",
    wantsTint:
      profile.sunscreenPreference === "tinted" || profile.concern.includes("dark_spots"),
    wantsLightweight: profile.sunscreenPreference === "lightweight",
    alreadyUsingRetinoid,
    usingPrescription: profile.currentActives.includes("prescription"),
    pregnancyGuard: profile.pregnancyStatus !== "no",
    picksOften: profile.picking === "often" || profile.picking === "sometimes",
    minimalist: profile.routineStyle === "minimal",
  };
}

function pushStep(target, product, reason, customHow) {
  target.push({
    product,
    reason,
    how: customHow || product.how,
  });
}

function buildRecommendation(profile) {
  const flags = inferProfileFlags(profile);
  const warnings = [];
  const coaching = [];
  const am = [];
  const pm = [];
  const body = [];
  const extras = [];
  const focus = [];

  if (flags.deepPainful) {
    warnings.push({
      title: "Deep or painful acne needs escalation",
      text: "Over-the-counter routines can support you, but painful cystic bumps or severe inflammation usually deserve dermatologist guidance because store products are often not enough.",
    });
  }

  if (flags.trueScars) {
    warnings.push({
      title: "True acne scars rarely fade with products alone",
      text: "Home care can help prevent new acne and reduce marks, but indented or raised scars usually improve more with in-office treatment than with over-the-counter products.",
    });
  }

  if (profile.pregnancyStatus !== "no") {
    warnings.push({
      title: "Pregnancy filter is on",
      text: "This routine avoids adapalene and stays conservative. If you are pregnant, breastfeeding, or trying to conceive, confirm acne actives with your clinician before adding anything new.",
    });
  }

  if (profile.currentActives.includes("prescription")) {
    warnings.push({
      title: "You already use prescription treatment",
      text: "The builder keeps the plan more conservative so it does not pile strong over-the-counter actives on top of prescription medicine.",
    });
  }

  focus.push(
    flags.inflamed ? "Reduce inflammation" : "Reduce congestion",
    flags.darkMarks ? "Protect against lingering marks" : "Prevent future clogs",
    flags.dryOrSensitive ? "Protect the skin barrier" : "Keep the routine sustainable",
  );

  const morningCleanser =
    !flags.pregnancyGuard &&
    flags.inflamed &&
    !flags.avoidBp &&
    !flags.dryOrSensitive &&
    !flags.minimalist
      ? PRODUCTS.panoxylCreamyWash
      : PRODUCTS.vanicreamGentleCleanser;

  pushStep(
    am,
    morningCleanser,
    morningCleanser.id === "panoxylCreamyWash"
      ? "You reported inflamed acne and did not flag benzoyl peroxide as a problem, so a wash-on antibacterial step makes sense."
      : "Your answers suggest a gentler cleanser will lower the risk of stripping, especially with sensitivity, dryness, or existing actives in the mix.",
  );

  const nightCleanser =
    morningCleanser.id === "panoxylCreamyWash" ? PRODUCTS.vanicreamGentleCleanser : morningCleanser;

  pushStep(
    pm,
    nightCleanser,
    nightCleanser.id === "vanicreamGentleCleanser"
      ? "A low-drama cleanser at night helps you treat acne without over-scrubbing the barrier."
      : "You still need a treatment wash at night because the acne pattern sounds more inflamed than purely clogged.",
  );

  let activePlaced = false;
  const keepActivesConservative = flags.pregnancyGuard || flags.usingPrescription;

  if (!keepActivesConservative && flags.face && flags.inflamed && !flags.avoidRetinoid && !flags.alreadyUsingRetinoid) {
    pushStep(
      pm,
      PRODUCTS.panoxylAdapalene,
      "Adapalene is the strongest long-game over-the-counter option in this builder for preventing new clogged pores and calming recurring facial acne.",
    );
    activePlaced = true;
  }

  if (
    !activePlaced &&
    !keepActivesConservative &&
    !flags.alreadyUsingRetinoid &&
    flags.face &&
    flags.comedonal &&
    !flags.avoidSa
  ) {
    pushStep(
      pm,
      PRODUCTS.panoxylClarifyingExfoliant,
      "Blackheads, whiteheads, and rough congestion point toward a salicylic acid leave-on when retinoids are off the table or already in use.",
      flags.dryOrSensitive || flags.dryClimate
        ? "Use only 2 nights a week at first, then move to every other night if your skin stays calm."
        : undefined,
    );
    activePlaced = true;
  }

  if (
    !activePlaced &&
    !keepActivesConservative &&
    !flags.alreadyUsingRetinoid &&
    flags.face &&
    flags.darkMarks &&
    !flags.avoidSilicones
  ) {
    pushStep(
      am,
      PRODUCTS.ordinaryAzelaic,
      "You care about post-acne marks or redness, and azelaic acid is a gentler brightening path than stacking more exfoliants.",
      "Use a small amount in the morning under moisturizer or sunscreen, or on non-retinoid nights if you prefer.",
    );
    activePlaced = true;
  }

  if (!activePlaced && !keepActivesConservative && flags.face && flags.darkMarks && flags.avoidSilicones) {
    coaching.push({
      title: "Marks need sunscreen discipline",
      text: "Because silicone-free brightening options are tighter here, the routine leans harder on sunscreen plus calming care to stop marks from getting darker.",
    });
  }

  const nightMoisturizer =
    flags.dryOrSensitive || flags.avoidNiacinamide || profile.budget === "budget"
      ? PRODUCTS.vanicreamDailyMoisturizer
      : PRODUCTS.panoxylBalancingMoisturizer;

  pushStep(
    pm,
    nightMoisturizer,
    nightMoisturizer.id === "vanicreamDailyMoisturizer"
      ? "A simpler barrier-supporting moisturizer fits better with dryness, sensitivity, or niacinamide avoidance."
      : "You still need hydration at night, but your answers suggest a lighter acne-friendly moisturizer should feel better than a richer cream.",
  );

  let sunscreen = PRODUCTS.panoxylOilControlSpf;

  if (flags.wantsTint || (flags.darkMarks && flags.preferMineral)) {
    sunscreen = PRODUCTS.lrpTintedMineral;
  } else if ((flags.dryOrSensitive || flags.pregnancyGuard || flags.avoidNiacinamide) && !flags.wantsLightweight) {
    sunscreen = PRODUCTS.vanicreamSpf30;
  } else if (
    profile.budget === "premium" &&
    !flags.preferMineral &&
    !flags.avoidNiacinamide &&
    (flags.wantsLightweight || flags.oilyLean)
  ) {
    sunscreen = PRODUCTS.eltaUvClear;
  } else if (flags.preferMineral) {
    sunscreen = PRODUCTS.panoxylOilControlSpf;
  }

  pushStep(
    am,
    sunscreen,
    sunscreen.id === "lrpTintedMineral"
      ? "You either asked for tint, care about post-acne marks, or prefer mineral filters, so a tinted mineral sunscreen is doing double duty here."
      : sunscreen.id === "eltaUvClear"
        ? "You sounded like a good candidate for a lightweight acne-friendly sunscreen with a more invisible everyday finish."
        : "A combined moisturizer + sunscreen keeps the routine realistic and protects acne-prone skin without extra morning layers.",
  );

  if (flags.face && flags.picksOften && profile.breakoutType.includes("whiteheads")) {
    pushStep(
      extras,
      PRODUCTS.panoxylOvernightPatches,
      "Because you mentioned picking or surface whiteheads, hydrocolloid patches can help stop hands-on irritation and support cleaner healing.",
    );
  }

  if (!keepActivesConservative && flags.darkMarks && !flags.avoidNiacinamide && !flags.face && flags.body) {
    pushStep(
      extras,
      PRODUCTS.panoxylBrighteningPatches,
      "These are useful once the active pimple is flat and you are dealing with leftover body marks.",
    );
  }

  if (!keepActivesConservative && flags.darkMarks && !flags.avoidNiacinamide && flags.face && !flags.avoidSilicones && !flags.alreadyUsingRetinoid) {
    pushStep(
      extras,
      PRODUCTS.panoxylBrighteningPatches,
      "You are concerned about leftover marks, so a targeted overnight patch is included as an optional extra once active spots flatten out.",
    );
  }

  if (flags.body) {
    const bodyCleanser =
      !flags.pregnancyGuard && !flags.avoidBp && !flags.dryOrSensitive
        ? PRODUCTS.panoxylCreamyWash
        : PRODUCTS.vanicreamGentleCleanser;

    pushStep(
      body,
      bodyCleanser,
      bodyCleanser.id === "panoxylCreamyWash"
        ? "Body acne usually handles wash-on benzoyl peroxide well, especially on the chest, shoulders, and back."
        : "Body skin still needs cleansing, but your sensitivity or avoids make a gentler start smarter.",
      bodyCleanser.id === "panoxylCreamyWash"
        ? "Use in the shower on chest, back, or shoulders and let it sit for about 1 minute before rinsing."
        : undefined,
    );

    if (!flags.pregnancyGuard && !flags.avoidSa && !flags.avoidNiacinamide) {
      pushStep(
        body,
        PRODUCTS.panoxylBodySpray,
        "Hard-to-reach body acne is easier to treat with a spray than with a face serum or cream.",
      );
    } else {
      coaching.push({
        title: "Body acne plan is intentionally simpler",
        text: "Since stronger body actives are off the table here because of your safety filters or ingredient avoids, the body plan stays focused on consistent cleansing and friction control.",
      });
    }
  }

  coaching.push(
    {
      title: "Introduce one active at a time",
      text: "Start the cleanser, moisturizer, and sunscreen first if your skin is reactive. Then add one acne treatment after several calm days so you know what your skin is responding to.",
    },
    {
      title: "Give the routine time",
      text: "AAD guidance stresses consistency. Do not bounce between new acne products every few days. Most routines need at least 6 to 8 weeks before they look meaningfully different.",
    },
    {
      title: "Wash gently",
      text: "Wash acne-prone skin twice daily and after sweating, but avoid scrubs and over-washing. More friction usually means more irritation, not faster clearing.",
    },
    {
      title: "Use non-comedogenic supporting products",
      text: "Makeup, sunscreen, moisturizer, and hair products touching the acne area should all be as non-clogging as possible so the routine is not fighting itself.",
    },
  );

  if (flags.dryClimate || flags.dryOrSensitive) {
    coaching.push({
      title: "Lower the treatment frequency if you get flaky",
      text: "Dry climates and reactive skin usually need a slower ramp-up. Fewer active nights with better barrier support works better than forcing a strong routine too early.",
    });
  }

  if (flags.humidClimate) {
    coaching.push({
      title: "Let layers dry in humid weather",
      text: "In hot or humid conditions, keep layers lightweight and give each product a minute to settle so sweat and occlusion do not make the routine feel heavier than it needs to.",
    });
  }

  if (flags.alreadyUsingRetinoid) {
    coaching.push({
      title: "Do not duplicate your retinoid",
      text: "You said you already use a retinoid or prescription medicine, so this routine avoids adding another retinoid on top. Bring your current product list to a dermatologist if you want the plan tightened up.",
    });
  }

  if (flags.pregnancyGuard) {
    coaching.push({
      title: "Ask a clinician before adding acne actives",
      text: "This builder kept your plan conservative during pregnancy or possible pregnancy. If you want a stronger acne-specific treatment, ask your dermatologist or OB-GYN which ingredients are appropriate for you.",
    });
  }

  const summary = buildSummary(profile, flags);

  return {
    summary,
    focus,
    warnings,
    coaching,
    am,
    pm,
    body,
    extras,
  };
}

function buildSummary(profile, flags) {
  const regionText = labelList("acneRegion", profile.acneRegion);
  const concernText = labelList("concern", profile.concern);

  let opening = `This routine is built around ${regionText.toLowerCase()} acne with a main focus on ${concernText.toLowerCase()}.`;

  if (flags.deepPainful) {
    opening += " Because you flagged deeper or more severe acne, the plan stays supportive but also pushes you toward dermatologist backup instead of pretending over-the-counter products will do everything.";
  } else if (flags.comedonal) {
    opening += " The routine leans toward unclogging pores and staying consistent instead of using lots of separate spot products.";
  } else if (flags.inflamed) {
    opening += " The routine leans toward calming inflammation, keeping bacteria in check, and avoiding too many overlapping actives.";
  }

  if (flags.darkMarks) {
    opening += " Sunscreen matters extra here because post-acne marks often linger longer when the skin is not protected every day.";
  }

  if (flags.dryOrSensitive) {
    opening += " Your barrier also needs protection, so the builder kept the plan gentler and more gradual.";
  }

  return opening;
}

function encodeIntake(profile) {
  return {
    ...profile,
    photoCount: Number(profile.photoCount || 0),
  };
}

function renderResults(result) {
  latestResult = result;
  resultsPanel.classList.remove("is-hidden");

  resultSummary.innerHTML = `
    <p class="result-summary__text">${escapeHtml(result.summary)}</p>
    <div class="result-summary__pills">
      ${result.focus
        .map((item) => `<span class="focus-pill">${escapeHtml(item)}</span>`)
        .join("")}
    </div>
  `;

  warningGrid.innerHTML = result.warnings.length
    ? result.warnings
        .map(
          (warning) => `
            <article class="warning-card">
              <p class="warning-card__title">${escapeHtml(warning.title)}</p>
              <p class="warning-card__text">${escapeHtml(warning.text)}</p>
            </article>
          `,
        )
        .join("")
    : "";

  amRoutine.innerHTML = renderRoutineStack(result.am);
  pmRoutine.innerHTML = renderRoutineStack(result.pm);
  extrasRoutine.innerHTML = result.extras.length
    ? renderRoutineStack(result.extras)
    : `<div class="note-card"><strong>No extra add-on selected.</strong> The core AM and PM routine should come first before adding more pieces.</div>`;

  if (result.body.length) {
    bodyRoutineSection.classList.remove("is-hidden");
    bodyRoutine.innerHTML = renderRoutineStack(result.body);
  } else {
    bodyRoutineSection.classList.add("is-hidden");
    bodyRoutine.innerHTML = "";
  }

  coachingList.innerHTML = result.coaching
    .map(
      (item) => `
        <article class="note-card">
          <strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.text)}
        </article>
      `,
    )
    .join("");

  sourceLinks.innerHTML = GUIDANCE_SOURCES.map(
    (source) => `<a href="${source.url}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a>`,
  ).join("");

  resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderRoutineStack(items) {
  return items
    .map(
      (item) => `
        <article class="routine-card">
          <div class="routine-card__top">
            <div>
              <p class="routine-card__eyebrow">${escapeHtml(item.product.category)}</p>
              <h4>${escapeHtml(item.product.name)}</h4>
            </div>
            <span class="tier-pill">${escapeHtml(item.product.tier)}</span>
          </div>
          <p><strong>Why it fits:</strong> ${escapeHtml(item.reason)}</p>
          <p><strong>How to use it:</strong> ${escapeHtml(item.how)}</p>
          <p><strong>Heads-up:</strong> ${escapeHtml(item.product.caution)}</p>
          <a class="routine-card__link" href="${item.product.link}" target="_blank" rel="noreferrer">Official product page</a>
        </article>
      `,
    )
    .join("");
}

function updateWizard() {
  stepPanels.forEach((panel, index) => {
    panel.classList.toggle("is-active", index === currentStep);
  });

  progressSteps.forEach((step, index) => {
    step.classList.toggle("is-active", index === currentStep);
  });

  progressMeterFill.style.width = `${((currentStep + 1) / stepPanels.length) * 100}%`;
}

function validateStep(stepIndex) {
  const profile = collectProfile();

  if (stepIndex === 0 && profile.acneRegion.length === 0) {
    wizardFeedback.textContent = "Pick at least one acne region before moving on.";
    return false;
  }

  if (stepIndex === 1) {
    if (profile.breakoutType.length === 0) {
      wizardFeedback.textContent = "Choose at least one breakout pattern.";
      return false;
    }

    if (profile.concern.length === 0) {
      wizardFeedback.textContent = "Choose at least one main concern so the routine has a clear goal.";
      return false;
    }
  }

  if (stepIndex === 2) {
    if (!profile.skinType || !profile.climate || !profile.sensitivity || !profile.sunscreenPreference || !profile.budget) {
      wizardFeedback.textContent = "Fill in skin type, climate, sensitivity, sunscreen preference, and budget before continuing.";
      return false;
    }
  }

  if (stepIndex === 3 && !profile.pregnancyStatus) {
    wizardFeedback.textContent = "Select the pregnancy / breastfeeding safety filter before building the routine.";
    return false;
  }

  wizardFeedback.textContent = "";
  return true;
}

function handleExclusiveCheckbox(target) {
  if (target.type !== "checkbox" || !target.name) return;

  const sameGroup = Array.from(form.querySelectorAll(`[name="${target.name}"]`));

  if (target.dataset.exclusive === "true" && target.checked) {
    sameGroup.forEach((input) => {
      if (input !== target) input.checked = false;
    });
  }

  if (target.dataset.exclusive !== "true" && target.checked) {
    sameGroup.forEach((input) => {
      if (input.dataset.exclusive === "true") input.checked = false;
    });
  }
}

function updateSummarySnapshot() {
  const profile = collectProfile();
  const snapshotItems = [
    {
      label: "Photo count",
      value: profile.photoCount ? `${profile.photoCount} photo(s) selected` : "No photos selected yet",
    },
    {
      label: "Region",
      value: labelList("acneRegion", profile.acneRegion),
    },
    {
      label: "Breakout type",
      value: labelList("breakoutType", profile.breakoutType),
    },
    {
      label: "Top concerns",
      value: labelList("concern", profile.concern),
    },
    {
      label: "Skin context",
      value: [
        labelValue("skinType", profile.skinType),
        labelValue("climate", profile.climate),
        labelValue("sensitivity", profile.sensitivity),
      ]
        .filter((value) => value !== "Not answered yet")
        .join(" • ") || "Not answered yet",
    },
    {
      label: "Ingredient avoids",
      value: labelList("avoidIngredients", profile.avoidIngredients),
    },
    {
      label: "Current actives",
      value: labelList("currentActives", profile.currentActives),
    },
  ];

  summarySnapshot.innerHTML = snapshotItems
    .map(
      (item) => `
        <article class="snapshot-card">
          <p class="snapshot-card__label">${escapeHtml(item.label)}</p>
          <p class="snapshot-card__value">${escapeHtml(item.value)}</p>
        </article>
      `,
    )
    .join("");
}

function handlePhotoSelection(event) {
  photoEntries.forEach((entry) => URL.revokeObjectURL(entry.url));
  photoEntries = Array.from(event.target.files || [])
    .slice(0, 3)
    .map((file) => ({
      name: file.name,
      size: file.size,
      url: URL.createObjectURL(file),
    }));

  photoGrid.classList.toggle("is-empty", photoEntries.length === 0);

  photoGrid.innerHTML = photoEntries
    .map(
      (entry) => `
        <article class="photo-card">
          <img src="${entry.url}" alt="${escapeHtml(entry.name)} preview" />
          <div class="photo-card__meta">
            ${escapeHtml(entry.name)}<br />
            ${(entry.size / 1024 / 1024).toFixed(2)} MB
          </div>
        </article>
      `,
    )
    .join("");

  if (!photoEntries.length) {
    photoGrid.innerHTML = "";
  }

  updateSummarySnapshot();
}

function buildClipboardText(result) {
  const formatSection = (title, items) =>
    `${title}\n${items
      .map(
        (item, index) =>
          `${index + 1}. ${item.product.name}\nWhy: ${item.reason}\nHow: ${item.how}`,
      )
      .join("\n\n")}`;

  let text = `${result.summary}\n\n`;
  text += `${formatSection("AM routine", result.am)}\n\n`;
  text += `${formatSection("PM routine", result.pm)}\n\n`;

  if (result.body.length) {
    text += `${formatSection("Body routine", result.body)}\n\n`;
  }

  if (result.extras.length) {
    text += `${formatSection("Extras", result.extras)}\n\n`;
  }

  text += `Coaching\n${result.coaching
    .map((item, index) => `${index + 1}. ${item.title}: ${item.text}`)
    .join("\n")}`;

  return text;
}

function goToStep(nextStep) {
  currentStep = Math.max(0, Math.min(stepPanels.length - 1, nextStep));
  updateWizard();
  wizardFeedback.textContent = "";
}

progressSteps.forEach((button) => {
  button.addEventListener("click", () => {
    const nextStep = Number(button.dataset.step);

    if (nextStep <= currentStep || validateStep(currentStep)) {
      goToStep(nextStep);
    }
  });
});

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!validateStep(currentStep)) return;
    goToStep(currentStep + 1);
  });
});

document.querySelectorAll("[data-back]").forEach((button) => {
  button.addEventListener("click", () => {
    goToStep(currentStep - 1);
  });
});

form.addEventListener("change", (event) => {
  handleExclusiveCheckbox(event.target);
  updateSummarySnapshot();
});

form.addEventListener("input", updateSummarySnapshot);
photoInput.addEventListener("change", handlePhotoSelection);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateStep(3)) return;

  const profile = collectProfile();
  const result = buildRecommendation(profile);
  renderResults(result);
});

copyRoutineButton.addEventListener("click", async () => {
  if (!latestResult) return;

  try {
    await navigator.clipboard.writeText(buildClipboardText(latestResult));
    copyStatus.textContent = "Copied";
  } catch (error) {
    copyStatus.textContent = "Copy failed";
  }

  setTimeout(() => {
    copyStatus.textContent = "";
  }, 1800);
});

photoGrid.classList.add("is-empty");
updateWizard();
updateSummarySnapshot();

export const servicesData = [
  {
    id: 6,
    name: "combos",
    img: "./images/combos/combos.webp",
    preview:
      "Bundle your treatments in one visit and save on combo pricing.",
    description:
      "Why settle for one treatment when you could refresh your whole look in a single visit? Pair your brow treatment with a lip blush, eyeliner, or lash lift and unlock exclusive combo pricing you won't find anywhere else, saving you real money and making the most of your time in the chair. Walk out with your brows, lips, and eyes refreshed together in perfect harmony, instead of stretching your glow-up across multiple separate bookings.\n\nCombo pricing applies only when both treatments are completed on the same day, so make the most of your appointment, treat yourself to the full package, and leave feeling like the best version of you.",
    prices: {
      effectiveFrom: "1 January 2027",
      headers: ["Combo", "Extra Info", "Price"],
      rows: [
        {
          session: "Brows + Lip Blush",
          extraInfo: "same-day treatments",
          price: "$980",
        },
        {
          session: "Brows + Eyeliner",
          extraInfo: "with wings, same-day treatments",
          price: "$980",
        },
        {
          session: "Brows + Eyeliner",
          extraInfo: "no wings, same-day treatments",
          price: "$830",
        },
        {
          session: "Brows + Lash Lift",
          extraInfo: "same-day treatments",
          price: "$630",
        },
      ],
    },
  },
  {
    id: 1,
    name: "brows",
    img: "./images/brows/brows.webp",
    preview:
      "NANO HAIRSTROKE & SHADING\n\nSemi-permanent cosmetic technique combining precise nano hairstrokes with a soft shading effect to create natural-looking and defined eyebrows.",
    description:
      "NANO HAIRSTROKE + SHADING\n\nNano hairstroke and shading is a semi-permanent cosmetic technique done with a handheld tool, that combines precise nano hairstrokes with a soft shading effect to create natural-looking and defined eyebrows. It's a more advanced technique compared to older methods like microblading. Pigments are designed to naturally fade over time allowing for adjustments to colour and shape as the client's natural features change.\nAt Hannah Beauty, we pride ourselves on providing the best, most natural brows, with no worry about scarring or discolouration.",
    prices: {
      effectiveFrom: "1 January 2027",
      headers: ["Session", "Extra Info", "Price"],
      rows: [
        {
          session: "1st",
          extraInfo: "",
          price: "$580",
        },
        {
          session: "2nd",
          extraInfo: "4-8 weeks after 1st session",
          price: "$230",
        },
        {
          session: "refresh",
          extraInfo: "3-12 months (returning clients only)",
          price: "$250 - 350",
        },
        {
          session: "refresh",
          extraInfo:
            "12-24 months (returning clients only)",
          price: "$400 - 500",
        },
        {
          session: "refresh",
          extraInfo:
            "24+ months (returning clients only)",
          price: "$580 (1st session price applies)",
        },
      ],
    },
  },
  {
    id: 2,
    name: "lash_lift",
    img: "./images/lash_lift/lash_lift.webp",
    preview: "Give your lashes a luscious curl.",
    description:
      "Lash lift is a cosmetic procedure that enhances and curls natural eyelashes, providing a semi-permanent lift and a more open-eyed appearance without the need for eyelash extensions.",
    prices: {
      effectiveFrom: "1 January 2027",
      headers: ["Session", "", "Price"],
      rows: [
        {
          session: "Lash Lift",
          extraInfo: "",
          price: "$90",
        },
        {
          session: "Lash Lift + Tint",
          extraInfo: "For extra vividity and darkness in your lashes.",
          price: "$110",
        },
      ],
    },
  },
  {
    id: 3,
    name: "eyeliner",
    img: "./images/eyeliner/eyeliner.webp",
    preview: "Semi-permanent tattooing of the eyeline.",
    description:
      "Eyeliner semi-permanent tattoo is a cosmetic procedure in which pigments are implanted along the lash line to create the appearance of defined and long-lasting eyeliner, offering a hassle-free solution for enhanced eyes. No need to put on eyeliner every single morning.",
    prices: {
      effectiveFrom: "1 January 2027",
      headers: ["Session", "Extra Info", "Price"],
      rows: [
        {
          session: "1st",
          extraInfo: "option of wings or no wings",
          price: "$450 (wings)\n$300 (no wings)",
        },
        {
          session: "2nd",
          extraInfo: "4-8 weeks after 1st session",
          price: "$200",
        },
        {
          session: "refresh",
          extraInfo: "with wings 3-24 months (returning clients only)",
          price: "$250 - 400",
        },
        {
          session: "refresh",
          extraInfo:
            "no wings 3-24 months (returning clients only)",
          price: "$250 - 300",
        },
      ],
    },
  },
  {
    id: 4,
    name: "lip_blush",
    img: "./images/lip_blush/lip_blush.webp",
    preview:
      "Semi-permanent lip colouring technique that enhances natural lip color.",
    description:
      "Lip blush semi-permanent tattoo involves depositing pigments onto the lips to enhance their natural color, define the lip contour, and create a subtle, semi-permanent tint.",
    prices: {
      effectiveFrom: "1 January 2027",
      headers: ["Session", "Extra Info", "Price"],
      rows: [
        {
          session: "1st",
          extraInfo: "",
          price: "$450",
        },
        {
          session: "2nd",
          extraInfo: "6-8 weeks after 1st session",
          price: "$200",
        },
        {
          session: "additional",
          extraInfo: "for darker lips if required",
          price: "$100",
        },
        {
          session: "refresh",
          extraInfo: "3-12 months (returning clients only)",
          price: "$250 - 350",
        },
        {
          session: "refresh",
          extraInfo:
            "12+ months (returning clients only)",
          price: "$400 - 450",

        },
      ],
    },
  },
  {
    id: 5,
    name: "smp",
    img: "./images/smp/smp.webp",
    preview:
      "Scalp micro-pigmentation (SMP) is a non-invasive cosmetic procedure that uses tiny ink deposits to replicate the appearance of hair follicles, providing the illusion of a fuller scalp.",
    description:
      "Scalp micro-pigmentation (SMP) is a non-invasive cosmetic procedure that uses tiny ink deposits to replicate the appearance of hair follicles, providing the illusion of a fuller scalp.\n\nCost and the number of sessions required depends on the area requiring SMP.",
    prices: {
      effectiveFrom: "1 January 2027",
      headers: ["Area", "No. of Sessions", "Price"],
      rows: [
        {
          area: "3 x 9cm",
          img: "./images/smp/smp_area_3x9.jpg",
          sessions: "2",
          price: "$450",
        },
        {
          area: "5 x 9cm",
          img: "./images/smp/smp_area_5x9.jpg",
          sessions: "4",
          price: "$700",
        },
        {
          area: "8 x 9cm",
          img: "./images/smp/smp_area_8x9.jpg",
          sessions: "5",
          price: "$900",
        },
        {
          area: "10 x 9cm",
          img: "./images/smp/smp_area_10x9.jpg",
          sessions: "5",
          price: "$1,300",
        },
        {
          area: "15 x 9cm",
          img: "./images/smp/smp_area_15x9.jpg",
          sessions: "6",
          price: "$1,900",
        },
        {
          area: "15 x 9cm +",
          img: "./images/smp/smp_area_15x9.jpg",
          sessions: "variable",
          price: "variable",
        },
        {
          area: "Hairline",
          img: "./images/smp/white.webp",
          sessions: "2 - 3",
          price: "From $550",
        },
      ],
    },
  },
];

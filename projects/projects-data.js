/**
 * Web App & Interactive Projects Registry — Swrnymx7
 *
 * HOW TO ADD A NEW PROJECT:
 * 1. Drop your 16:10 preview screenshot into /images/ (e.g. /images/my-app.png)
 * 2. Copy one project object below and fill in its name, image, liveUrl, stack, and documentation.
 * 3. Save — the /projects/ page automatically updates the project count, quick index, preview, and docs.
 */
window.SW_WEB_PROJECTS = [
  {
    id: "typespecimen",
    number: "01",
    name: "TypeSpecimen",
    tagline: "Interactive typography specimen and font pairing playground with fluid CSS clamp() scaling, live viewport testing, and instant code export.",
    year: "2026",
    category: "Web Application · Design Tool",
    role: "Design & Front-End Engineering",
    status: "Live",
    image: "/images/typespecimen-preview.svg",
    imageAlt: "TypeSpecimen interactive typography specimen and font pairing playground interface",
    liveUrl: "https://typespecimen.swrnym.xyz/",
    liveDomain: "typespecimen.swrnym.xyz",
    repoUrl: "https://github.com/swrnymxyz/TypeSpecimen",
    allowEmbedPreview: true,
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "GSAP ScrollTrigger",
      "CSS clamp()",
      "OpenType"
    ],
    documentation: {
      overview: [
        "TypeSpecimen was built to bridge the gap between choosing a typeface in isolation and seeing how a full typographic hierarchy holds up across real interface layouts. Instead of static font previews, every pairing can be tuned live across weight, tracking, line height, modular scale, and fluid viewport ranges.",
        "It pairs curated editorial and product UI presets with a responsive preview stage, a full specimen waterfall, and one-click export so typography decisions move cleanly from exploration straight into production CSS."
      ],
      capabilities: [
        {
          title: "Curated Pairing Presets & Moods",
          detail: "Explore ready-made typographic directions — Product UI, Editorial, Swiss Grid, Developer, and Poster — or customize individual heading and body roles and save favorite pairings locally."
        },
        {
          title: "Fluid CSS clamp() & Modular Scales",
          detail: "Fine-tune responsive font sizes using live clamp() parameters and modular scale ratios with automatic weight snapping to each font family's supported weights."
        },
        {
          title: "Multi-Viewport Preview & Waterfall",
          detail: "Switch seamlessly between Desktop, Tablet, and Mobile preview frames, inspect specimen waterfalls, toggle Light & Dark modes, and test OpenType features."
        },
        {
          title: "GSAP ScrollTrigger Motion & Export",
          detail: "Preview animated scroll text reveals powered by GSAP, export clean CSS or PNG specimens, and generate shareable URLs that encode the full typography state."
        }
      ],
      architecture: [
        {
          label: "Core Stack",
          value: "React 19, TypeScript, and Vite 8 for instant HMR and fast static production builds."
        },
        {
          label: "Dynamic Font Loading",
          value: "On-demand font loader preloads curated specimen families and tracks font readiness before rendering previews or PNG exports."
        },
        {
          label: "State & Sharing",
          value: "Serializable URL state encoding for shareable pairings alongside LocalStorage persistence for saved presets and preferences."
        },
        {
          label: "Motion System",
          value: "GSAP 3 + ScrollTrigger for tactile specimen reveal demonstrations without compromising layout stability."
        }
      ]
    }
  }
];

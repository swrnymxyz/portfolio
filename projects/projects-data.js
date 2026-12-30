/**
 * Web App & Applied AI Projects Registry — Swrnymx7 (Web Engineer & Graphic Designer)
 *
 * HOW TO ADD A NEW PROJECT:
 * 1. Drop your 16:10 preview screenshot into /images/ (e.g. /images/my-app.png)
 * 2. Copy one project object below and fill in its name, image, liveUrl (optional if in progress), stack, and documentation.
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
    role: "Web Engineering & UI Design",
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
  },
  {
    id: "snapcss",
    number: "02",
    name: "SnapCSS",
    tagline: "Ongoing applied AI web app that takes any user-provided UI screenshot and extracts clean, structured CSS — including layout rules, spacing, color tokens, and typography.",
    year: "2026",
    category: "Applied AI Web App · Ongoing",
    role: "Applied AI Engineering & Interface Design",
    status: "In Progress",
    image: "/images/snapcss-preview.svg",
    imageAlt: "SnapCSS applied AI screenshot-to-CSS extraction workspace preview",
    liveUrl: "",
    liveDomain: "In Active Development",
    repoUrl: "https://github.com/swrnymxyz/snapCSS",
    allowEmbedPreview: false,
    stack: [
      "Applied AI",
      "Vision-to-CSS",
      "TypeScript",
      "React",
      "Design Tokens",
      "CSS Architecture"
    ],
    documentation: {
      overview: [
        "SnapCSS is an ongoing applied AI web engineering project designed to eliminate the tedious manual step of translating visual UI references into stylesheets. Users upload or paste a screenshot of an interface component, and SnapCSS parses visual hierarchy, colors, borders, radii, typography, and layout geometry into clean, readable CSS.",
        "Built from the perspective of a Web Engineer & Graphic Designer, the focus isn't noisy raw code dumps — it's generating maintainable CSS variables and structured rules you can drop straight into real front-end codebases."
      ],
      capabilities: [
        {
          title: "Screenshot-to-CSS Extraction",
          detail: "Upload any interface screenshot to infer structural containers, Flexbox/Grid relationships, spacing rhythm, and surface styling automatically."
        },
        {
          title: "Design Token & Color Detection",
          detail: "Extracts primary surfaces, borders, text contrast levels, border radii, and font proportions into reusable CSS custom properties (:root tokens)."
        },
        {
          title: "Clean, Production-Focused Output",
          detail: "Prioritizes concise semantic selectors and modular CSS rules over bloated inline styles so developers can inspect, tweak, and copy immediately."
        },
        {
          title: "Active Development Roadmap",
          detail: "Currently iterating on vision prompt accuracy, live side-by-side preview rendering, and multi-format export (vanilla CSS & Tailwind utilities)."
        }
      ],
      architecture: [
        {
          label: "Applied AI Pipeline",
          value: "Multimodal vision analysis pipeline that interprets visual UI screenshots and maps visual properties into structured style definitions."
        },
        {
          label: "Front-End Workspace",
          value: "Interactive split-pane upload and code-inspection interface engineered for fast visual-to-code iteration."
        },
        {
          label: "Current Stage",
          value: "Ongoing build — repository live on GitHub while core extraction accuracy and live deployment are being finalized."
        }
      ]
    }
  }
];

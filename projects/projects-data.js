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
    image: "/images/typespecimen-ui.png",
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
    tagline: "Applied AI web app that turns any UI screenshot into clean, editable semantic HTML, CSS, and Tailwind code side by side — with clipboard paste and instant sample presets.",
    year: "2026",
    category: "Applied AI Web App",
    role: "Applied AI Engineering & Interface Design",
    status: "Live",
    image: "/images/snapcss-ui.png",
    imageAlt: "SnapCSS applied AI UI screenshot-to-code studio interface",
    liveUrl: "https://snapcss.swrnym.xyz/",
    liveDomain: "snapcss.swrnym.xyz",
    repoUrl: "https://github.com/swrnymxyz/snapCSS",
    allowEmbedPreview: true,
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Google Gemini AI",
      "CodeMirror 6",
      "Tailwind CSS 4"
    ],
    documentation: {
      overview: [
        "SnapCSS is an applied AI web engineering project built to remove the manual friction of translating UI screenshots into clean stylesheets. Drop a design capture, paste directly from your clipboard (Cmd/Ctrl + V), or try an instant sample preset to inspect semantic HTML, CSS, and Tailwind side by side.",
        "Built from the combined perspective of a Web Engineer & Graphic Designer, it pairs Gemini-powered visual extraction with a real CodeMirror 6 editor so developers can inspect, toggle between Tailwind and HTML + CSS output, refine, and copy production-ready styles right in the browser."
      ],
      capabilities: [
        {
          title: "Drag, Drop & Clipboard Screenshot Capture",
          detail: "Upload PNG, JPG, or WebP captures up to 4MB or press Cmd+V / Ctrl+V anywhere on the page to paste a screenshot straight from your clipboard."
        },
        {
          title: "Tailwind & HTML + CSS Dual Output",
          detail: "Switch cleanly between utility-first Tailwind CSS and semantic HTML + CSS output powered by Google Gemini Vision analysis."
        },
        {
          title: "In-Browser CodeMirror 6 Editor",
          detail: "Inspect and refine extracted HTML & CSS directly inside a syntax-highlighted CodeMirror editor alongside live visual output."
        },
        {
          title: "Instant Sample Presets",
          detail: "Includes zero-latency sample UI presets that load immediately with no API call so anyone can test the workflow right away."
        }
      ],
      architecture: [
        {
          label: "Framework & Runtime",
          value: "Next.js 16 (App Router) with React 19, TypeScript 5, and Tailwind CSS 4 deployed at snapcss.swrnym.xyz."
        },
        {
          label: "Applied AI Engine",
          value: "Powered by the official @google/genai SDK to process user-uploaded UI screenshots and synthesize structured HTML, CSS, and Tailwind output."
        },
        {
          label: "Code Experience",
          value: "Embedded CodeMirror 6 (@uiw/react-codemirror & @codemirror/lang-html) for responsive syntax highlighting and live editing."
        }
      ]
    }
  }
];

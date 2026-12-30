# Soumya Patil — Interactive 3D Developer Archipelago

An interactive developer portfolio inspired by modern Awwwards HUD design. Built with **semantic HTML5**, **CSS3 (variables, Flexbox, glassmorphism, 3D perspective transforms)**, **custom inline SVG vector graphics**, **4 bespoke studio-rendered isometric 3D island illustrations**, and a live animated cosmic canvas loop.

---

## Profile Snapshot

- **Name:** Soumya Patil
- **Location:** Bengaluru, Karnataka, India
- **Summary:** MCA graduate skilled in Java, Python, SQL, and web development. Seeking an entry-level Software Developer or Full Stack Developer role.
- **Current Role:** Full-Stack Development Intern @ **TAP Academy** (Java, Python, HTML5, CSS3; exploring TypeScript & React)
- **Education:**
  - **MCA (2024–2026)** — Visvesvaraya Technological University (VTU), Belagavi (`81.96%`)
  - **BCA (2021–2024)** — KLE Society's College, Rani Channamma University, Belagavi (`82.67%`)
- **Experience & Internships:**
  - **Software Developer Intern — CHIAC ASI (Feb 2026 – Jun 2026, Online):** Quiz Platform, Ticket Classifier (NLP), and Payroll System (Agent Umbrella)
  - **Full-Stack Development Intern — TAP Academy (Current):** Java, Python, HTML, CSS; exploring TypeScript & React
  - **Front-End Developer Intern — Techplement:** Completed
- **Featured Projects (3 Builds):**
  - **Enterprise Dashboard – CFMS (MCA Project, Nov 2025 – Jan 2026):** Role-based login, CRUD workflows, and MySQL income/expense reports (`HTML`, `CSS`, `JavaScript`, `PHP`, `MySQL`)
  - **CHIAC ASI Internship Projects (Feb 2026 – Jun 2026, Online):** Quiz Platform, Ticket Classifier (NLP), Payroll System (`Python`, `NLP`, `HTML`, `CSS`, `SQL`)
  - **E-Vahan – Vehicle Booking System (BCA Project, Mar 2024 – Jul 2024):** User registration, booking workflows, and relational database storage (`HTML`, `CSS`, `JavaScript`, `MySQL`)
- **Tools & Databases:** Backend Development, MySQL, SQL & DBMS, CRUD Operations, Role-Based Login, OOP, Git & GitHub, VS Code, Eclipse, **Antigravity**
- **Contact:** [patilsoumya055@gmail.com](mailto:patilsoumya055@gmail.com) · `+91 8073814915` · [LinkedIn](https://www.linkedin.com/in/soumya-patil-92b820238)

---

## Interactive 3D Island Architecture (`Assets/images/` + `js/3d.js`)

Four studio-rendered isometric 3D island artworks blend seamlessly over a live drifting starfield & aurora canvas loop, connected in strict sequential order by animated glowing SVG bridges (`01 → 02 → 03 → 04`):

| Island | Artwork | Linked Dossier Panel |
| :--- | :--- | :--- |
| **01. MCA Origin** | Modern symmetric college building with clock tower, lawns, flagpole & **faceless graduation outfit** holding rolled Master's diploma | 2-line summary, Education & Internships table, verified scores, Resume CTA |
| **02. Tech Forge** | Purple crystal reactor pylon, gyroscope rings, MySQL cylinder & **HTML5, CSS3, JS, Java, Python, PHP** frosted badges | Languages, currently exploring stack, DB & tooling (**includes Antigravity**) |
| **03. Projects Arena** | Holographic projector stage with 3 curved UI dashboard monitors (clean deck, no weather tablet) | **3 verified builds:** CFMS, CHIAC ASI suite & E-Vahan |
| **04. Connect Hub** | Communication spire, radar dish, network globe, mail envelope, laptop & connect badges | Clean contact info & simple `mailto:` form |

**Interactive Controls:** Move mouse for smooth 3D parallax tilt; click any island, mini-map SVG node, or in-card button to focus that section. Works identically via `file://`, Live Server, and GitHub Pages (zero CORS issues).

---

## Project Structure

```text
3D PORTPOLIO/
├── index.html                          # Semantic HTML5 layout, HUD bar, SVG mini-map & dossier cards
├── CSS/
│   └── Style.css                       # Cosmic design tokens, Flexbox, glassmorphism & responsive rules
├── js/
│   └── 3d.js                           # Interactive 3D parallax tilt + ambient cosmos canvas loop
├── Assets/
│   ├── docs/
│   │   └── SOUMYA_PATIL_Resume.pdf     # Place your resume PDF here (exact case for GitHub Pages)
│   └── images/
│       ├── island-01-mca.jpg           # Studio 3D render — Modern College & Graduation Outfit
│       ├── island-02-skills.jpg        # Studio 3D render — Tech Stack Forge Reactor & Logos
│       ├── island-03-projects.jpg      # Studio 3D render — Projects Arena (no weather tablet)
│       └── island-04-connect.jpg       # Studio 3D render — Connect Hub & Platform Icons
└── README.md
```

### External CDN Dependencies
- **Google Fonts** — `Syne`, `Space Grotesk`, `JetBrains Mono`

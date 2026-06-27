# ⬡ PITCHDECK - Football Data & Tactical Analytics Suite

**PITCHDECK** is a high-performance, premium web application built for professional football analysts, scouts, and tacticians. It consolidates real-time football databases, complex match simulators, interactive tactical boards, and scouting report tools into a unified, visually immersive intelligence dashboard.

---

## 🚀 Key Engineering & Feature Highlights

### 1. **Interactive Tactical Pitch Engine (Home Page)**
*   **Coordinate-Based Position Board**: Fully interactive drag-and-drop tactical grid allowing real-time sandbox positioning of players.
*   **Preset & Custom Formations**: Instant transition animations between classic systems (4-3-3, 3-2-4-1 Box Overload, 3-4-2-1 low blocks, etc.).
*   **Tactical Overlay Layers**: Live SVG overlays showing defensive channels, half-spaces, and high-press zones to visualize positional play.

### 2. **AI-Powered Match Matchup Simulator**
*   **Tactical Weighting Algorithm**: Compares two teams’ tactical parameters (Possession, Pressing, Counter-attack, Defending Solidity) with added weight variables to simulate expected goals (xG), match scenarios, and generate realistic scorelines.
*   **Visual Simulation Engine**: Renders real-time match log sequences step-by-step.

### 3. **Interactive Scouting Reports & Dynamic Profiles**
*   **SVG Radar Chart Generation**: Dynamic client-side mathematical projection of player stats (Pace, Dribbling, Passing, Shooting, Defending, Physicality) on a custom multi-level polygon chart.
*   **Dual-Player Comparison Overlay**: Toggle comparison mode to overlay two players' radar footprints, mapping stats differential in real time.
*   **Dynamic Client Routing**: Fully resolved `/players/[id]` profiles displaying deep biomental metadata, contract statuses, and tactical assessments.
*   **Print-Friendly Export System**: Integrated CSS media print queries to instantly format scouting reports into premium PDF handouts.

### 4. **Modern UI Architecture & Styling**
*   **Glassmorphic Design Tokens**: Premium CSS architecture utilising background blurs, ambient glow overlays, neon visual feedback, and custom typographic systems.
*   **State-Driven Dynamic Drawers**: React Portal-rendered drawers that bypass parent stacking contexts and lock background viewport scroll dynamically while retaining layout coordinates.

---

## 🛠️ Technical Stack & Architecture

*   **Framework**: Next.js 15+ (App Router)
*   **Programming Language**: TypeScript (Strict typing for players, squads, tactical events, and transfer records)
*   **State Management**: React Hooks (Unconditionally declared to comply with strict rendering rules)
*   **Animations**: Framer Motion / Motion for React (Dynamic page transitions, spring-based drawer slide-ins, and stagger fade-ins)
*   **Styling**: Modern Tailwind CSS & Custom CSS variables
*   **Icons**: Lucide React

---

## 📂 Project Structure

```bash
├── app/
│   ├── home/               # PITCHDECK landing page (animated hero & ticker)
│   ├── players/            # Scouting database & filter systems
│   │   └── [id]/           # Individual biometric player profile pages
│   ├── scouting-report/    # SVG Radar and player comparison suite
│   ├── clubs/              # Club tactical style & squad analysis dashboard
│   ├── comparisons/        # Squad Head-to-Head simulator
│   ├── watchlist/          # User-managed shortlist database
│   ├── components/         # Reusable modules (Pitch, Drawer, Cards, AppShell)
│   └── data/               # Static dataset ledger (transfers, players, clubs, events)
```

---

## ⚙️ Development

First, install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to inspect.

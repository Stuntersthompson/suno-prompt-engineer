# Suno V5.5 Master Playbook - Mobile App Design

## Overview
A comprehensive iOS-style mobile app that empowers hip-hop producers to generate optimized Suno V5.5 prompts for sample-based beats. The app combines the 2026 Master Playbook with an intuitive prompt builder, genre stacks, and expert guidance.

---

## Screen List

| Screen | Purpose | Key Content |
|--------|---------|-------------|
| **Home** | Main entry point | Quick access to all features, featured tips |
| **Prompt Builder** | Core feature | Multi-step prompt construction with real-time preview |
| **Genre Stacks** | Pre-built templates | Soul/Gospel, City Pop, Psych Rock, Horror/Score flips |
| **Meta-Tags Reference** | Structural guide | Energy mapping, prosody mechanics, tag examples |
| **Expert Panel** | Educational | Practitioner, Skeptic, Editor perspectives + synthesis |
| **Master Playbook** | Reference | Full 2026 playbook text, searchable |
| **Saved Prompts** | History | Store and retrieve previous prompts |
| **Settings** | Configuration | Theme, notifications, app info |

---

## Primary Content and Functionality

### Home Screen
- **Hero Section:** "Suno V5.5 Prompt Engineer" with tagline
- **Quick Action Cards:**
  - "New Prompt" → Prompt Builder
  - "Genre Stacks" → Pre-built templates
  - "Master Playbook" → Full reference
- **Recent Prompts:** Last 3-5 saved prompts with copy/share buttons
- **Daily Tip:** Rotating advice from the playbook (e.g., "First-Token Bias carries 60% weight")

### Prompt Builder
- **Step 1: Genre Selection**
  - Primary genre dropdown (Hip-Hop, Soul, Rock, etc.)
  - Sub-genre/Era input
  - BPM slider (80-140)
  
- **Step 2: Instrumentation**
  - Core instrument selector (Upright Bass, Dusty Drum Break, etc.)
  - Vocal texture selector (Gritty Male Rap, Pitched Vocals, etc.)
  - Production style selector (Lo-fi, Trap, etc.)

- **Step 3: Advanced Options**
  - Texture Lock tags (Vinyl Crackle, Tape Hiss, etc.)
  - Ghost Vocal Defense toggle
  - Exclusion rules (pre-populated or custom)

- **Step 4: Preview & Export**
  - Real-time prompt preview
  - Character count indicator (max 1000)
  - Copy to clipboard button
  - Share button
  - Save to history button

### Genre Stacks
- **Card-based layout** with 4 main scenarios:
  - Soul/Gospel Flip (Kanye/Just Blaze aesthetic)
  - Japanese City Pop (Tyler/Vaporwave style)
  - Psychedelic/Rock (Travis Scott/Dean Blunt style)
  - Horror/Score (Three 6 Mafia/Metro Boomin style)
- **Each card shows:**
  - Vibe description
  - Full prompt stack
  - Copy button
  - "Customize" button (opens Prompt Builder with pre-filled values)

### Meta-Tags Reference
- **Energy Mapping Section:**
  - [Intro], [Verse], [Pre-Chorus], [Chorus], [Bridge], [Outro]
  - Description and use case for each
  
- **Prosody Mechanics Section:**
  - Ellipses (...) for micro-pauses
  - Exclamation marks (!) for gain/attack boost
  - Examples and audio descriptions

- **Texture Lock Tags:**
  - [Vintage Sampling], [Vinyl Crackle], [Tape Hiss], etc.
  - When to use each tag

### Expert Panel
- **Three Perspectives:**
  - **Practitioner (Crate Digger):** Hybrid production, DAW integration
  - **Skeptic (Mix Engineer):** Copyright risks, digital sterility concerns
  - **Editor (Prompt Architect):** Token efficiency, latent space manipulation

- **Integrated Resolution:**
  - Synthesis of all three perspectives
  - Best practices for commercial-grade audio

### Master Playbook
- **Searchable full text** of the 2026 Master Playbook
- **Sections:**
  - The Tripartite Engine Architecture
  - Expert Panel Synthesis
  - Master Prompt Formula
  - Hybrid Protocol (Audio Uploads)
  - Genre Stack Cheat Sheet
  - Structural Engineering & Meta-Tags
  - Recursive Auditing Protocol

### Saved Prompts
- **List view** with:
  - Prompt preview (first 100 chars)
  - Date created
  - Genre tag
  - Copy/Share/Delete buttons
  - Tap to view full prompt

### Settings
- **Theme:** Light/Dark mode toggle
- **Notifications:** Toggle for daily tips
- **About:** App version, credits, links to Suno

---

## Key User Flows

### Flow 1: Create a New Prompt from Scratch
1. User taps "New Prompt" on Home
2. Selects primary genre (e.g., Hip-Hop)
3. Enters sub-genre/era (e.g., 90s Boom Bap)
4. Sets BPM (90)
5. Selects core instrument (Upright Bass)
6. Selects vocal texture (Gritty Male Rap)
7. Selects production style (Lo-fi Vinyl Crackle)
8. Toggles Texture Lock and Ghost Vocal Defense
9. Reviews prompt preview
10. Copies to clipboard or saves to history

### Flow 2: Use a Genre Stack Template
1. User taps "Genre Stacks" on Home
2. Browses 4 scenario cards
3. Finds "Soul/Gospel Flip" card
4. Taps "Copy" to copy full prompt
5. Optionally taps "Customize" to modify in Prompt Builder
6. Saves customized prompt to history

### Flow 3: Reference the Master Playbook
1. User taps "Master Playbook" on Home
2. Searches for keyword (e.g., "Context Window Decay")
3. Reads relevant section
4. Returns to Home or Prompt Builder

### Flow 4: Learn from Expert Panel
1. User taps "Expert Panel" on Home
2. Reads Practitioner perspective
3. Reads Skeptic perspective
4. Reads Editor perspective
5. Reads Integrated Resolution
6. Understands best practices for their use case

---

## Color Choices

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| **Primary** | Deep Purple | #6B46C1 | Buttons, highlights, accents |
| **Background** | Off-White (Light) / Near-Black (Dark) | #F8F7FF / #0F0E12 | Screen backgrounds |
| **Surface** | Light Purple (Light) / Dark Gray (Dark) | #F3F0FF / #1A1820 | Cards, elevated surfaces |
| **Foreground** | Dark Purple (Light) / Off-White (Dark) | #2D1B69 / #F0EDFF | Primary text |
| **Muted** | Medium Gray (Light) / Light Gray (Dark) | #7C6FA3 / #9B8DB8 | Secondary text |
| **Border** | Light Purple (Light) / Dark Purple (Dark) | #E9E0FF / #3D2B5C | Dividers, borders |
| **Success** | Green | #10B981 | Confirmation, success states |
| **Warning** | Amber | #F59E0B | Warnings, cautions |
| **Error** | Red | #EF4444 | Errors, destructive actions |

---

## Visual Aesthetics

- **Typography:** System fonts (SF Pro Display on iOS)
- **Spacing:** Consistent 4px grid (4, 8, 12, 16, 20, 24, 32px)
- **Rounded Corners:** 12px for cards, 8px for buttons
- **Shadows:** Subtle elevation on cards (iOS-style)
- **Icons:** SF Symbols (iOS native)
- **Interactions:** Haptic feedback on button taps, smooth transitions

---

## One-Handed Usage & Portrait Orientation

- **Tab bar at bottom** for easy thumb reach
- **Primary actions in lower half** of screen
- **Text input fields** sized for portrait (full width with padding)
- **Scrollable content** for longer lists
- **No horizontal scrolling** required
- **Large touch targets** (minimum 44pt × 44pt)

---

## Alignment with iOS Human Interface Guidelines

- **Consistency:** Familiar iOS patterns (tab bar, navigation stack, card-based layouts)
- **Feedback:** Haptic feedback, visual state changes, loading indicators
- **Clarity:** Clear hierarchy, readable text, intuitive navigation
- **Deference:** Content-focused, minimal chrome, system-appropriate styling
- **Accessibility:** High contrast, readable fonts, proper spacing

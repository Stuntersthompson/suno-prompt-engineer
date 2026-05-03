# Suno V5.5 Master Playbook - Project TODO

## Core Features

### Navigation & Layout
- [x] Tab bar with 5 main tabs (Home, Prompt Builder, Genre Stacks, Playbook, Settings)
- [x] Screen container with proper SafeArea handling
- [x] Bottom tab bar with icons and labels

### Home Screen
- [x] Hero section with app title and tagline
- [x] Quick action cards (New Prompt, Genre Stacks, Master Playbook)
- [ ] Recent prompts list (last 5)
- [x] Daily tip carousel

### Prompt Builder
- [x] Step 1: Genre selection (dropdown + sub-genre input + BPM slider)
- [x] Step 2: Instrumentation (core instrument, vocal texture, production style)
- [x] Step 3: Advanced options (Texture Lock, Ghost Vocal Defense, exclusions)
- [x] Step 4: Preview & export (copy, share, save)
- [x] Real-time prompt preview with character count
- [x] Hierarchical token formula implementation

### Genre Stacks
- [x] Soul/Gospel Flip card with full prompt
- [x] Japanese City Pop card with full prompt
- [x] Psychedelic/Rock card with full prompt
- [x] Horror/Score card with full prompt
- [x] Copy button for each card
- [ ] Customize button to open Prompt Builder with pre-filled values

### Meta-Tags Reference
- [ ] Energy Mapping section ([Intro], [Verse], [Pre-Chorus], [Chorus], [Bridge], [Outro])
- [ ] Prosody Mechanics section (ellipses, exclamation marks)
- [ ] Texture Lock Tags section
- [ ] Examples and descriptions for each tag

### Expert Panel
- [ ] Practitioner perspective view
- [ ] Skeptic perspective view
- [ ] Editor perspective view
- [ ] Integrated Resolution view
- [ ] Navigation between perspectives

### Master Playbook
- [x] Full searchable playbook text
- [x] Sections: Architecture, Prompt Formula, Hybrid Protocol, Recursive Auditing
- [x] Search functionality with highlighting
- [x] Scrollable content with proper formatting

### Saved Prompts
- [ ] AsyncStorage integration for local persistence
- [ ] List view of saved prompts
- [ ] Copy/Share/Delete buttons
- [ ] Tap to view full prompt
- [ ] Date and genre tags

### Settings
- [x] Light/Dark mode toggle
- [x] Daily tips notification toggle
- [x] About section with version and credits
- [x] Links to Suno website

## Branding & Visual Design
- [x] Generate custom app logo (square, iconic design)
- [x] Save logo to assets/images/icon.png
- [x] Copy logo to splash-icon.png, favicon.png, android-icon-foreground.png
- [x] Update app.config.ts with app name and logo URL
- [x] Implement color theme (Deep Purple primary, Off-White/Near-Black backgrounds)
- [x] Tailwind CSS configuration with custom colors

## Audio Upload & Hip-Hop Enhancement
- [x] Audio upload module with file picker
- [x] Audio recording capability (6-120 seconds)
- [x] Audio preview player
- [x] Hip-hop subgenre presets (Trap, Boom Bap, Lo-Fi, Phonk, Soul Flip, Psychedelic)
- [x] Reference track library with style examples
- [x] Suno workflow guide and integration instructions
- [x] Production best practices guide
- [x] Sample preparation tips

## Polish & Refinement
- [ ] Haptic feedback on button taps
- [ ] Loading states for async operations
- [ ] Error handling and user feedback
- [ ] Smooth transitions between screens
- [ ] Responsive design for different screen sizes
- [ ] Accessibility: high contrast, readable fonts, proper spacing
- [ ] iOS-style interactions and animations

## Testing & Delivery
- [ ] Test all user flows end-to-end
- [ ] Verify prompt builder generates valid prompts
- [ ] Test saved prompts persistence
- [ ] Test search functionality in playbook
- [ ] Verify copy/share functionality
- [ ] Test on iOS and Android (via Expo Go)
- [ ] Final checkpoint before publishing

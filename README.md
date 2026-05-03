# Suno Prompt Engineer - Master the V5.5 Architecture

A comprehensive web platform for mastering Suno V5.5 prompt engineering, featuring interactive prompt builders, genre stacks, audio upload capabilities, and the complete 2026 Master Playbook.

## Features

### 🎵 Core Features
- **Multi-Step Prompt Builder:** Interactive wizard for crafting optimized Suno prompts
- **Genre Stacks:** Pre-built templates for Soul/Gospel, City Pop, Psychedelic Rock, and Horror/Score
- **Master Playbook:** Complete reference guide with searchable content
- **Audio Upload:** Upload samples (6-120 seconds) to generate enhanced tracks
- **Hip-Hop Presets:** 8 optimized subgenre presets (Trap, Boom Bap, Lo-Fi, Phonk, Soul Flip, Psychedelic, Drill, Cloud Rap)

### 🎯 Production Tools
- Real-time prompt preview with character count
- Texture Lock tags for maintaining original vibe
- Ghost Vocal Defense techniques
- Production best practices guide
- Suno workflow integration

### 🎨 Design
- Modern, responsive interface optimized for desktop and mobile
- Dark/Light mode support
- Purple gradient branding with iOS-style interactions
- Accessible, professional UI

## Tech Stack

- **Frontend:** React Native Web, Expo Router, NativeWind (Tailwind CSS)
- **Backend:** Express.js, Node.js
- **Database:** PostgreSQL with Drizzle ORM
- **Deployment:** Vercel
- **Testing:** Vitest

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm 9.12.0+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd suno-master-playbook

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
```

### Development

```bash
# Start development server
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build
```

### Web Deployment

```bash
# Export to web
pnpm run web:build

# Start web server locally
pnpm run web:start
```

## Project Structure

```
app/
  (tabs)/
    index.tsx              # Home screen
    audio-upload.tsx       # Audio upload interface
    prompt-builder.tsx     # Multi-step prompt builder
    genre-stacks.tsx       # Pre-built genre templates
    playbook.tsx           # Master Playbook reference
    settings.tsx           # App settings

components/
  screen-container.tsx     # SafeArea wrapper
  ui/
    icon-symbol.tsx        # Icon mapping

constants/
  playbook-data.ts         # Playbook content and genre stacks
  hiphop-presets.ts        # Hip-hop subgenre presets

server/
  _core/
    index.ts               # Express server
```

## Key Screens

### Home
- Quick access cards for all major features
- Daily tips from the playbook
- Featured content

### Audio Upload
- File picker for audio samples
- Recording capability (6-120 seconds)
- Hip-hop subgenre presets
- Workflow guide

### Prompt Builder
- Step 1: Genre selection with BPM slider
- Step 2: Instrumentation selection
- Step 3: Advanced options (Texture Lock, Ghost Vocal Defense)
- Step 4: Preview and export

### Genre Stacks
- Soul/Gospel Flip
- Japanese City Pop
- Psychedelic/Rock
- Horror/Score
- Copy and customize options

### Master Playbook
- Searchable reference content
- Architecture and design patterns
- Prompt formula and hybrid protocol
- Recursive auditing techniques

### Settings
- Theme toggle (Light/Dark)
- Notification preferences
- App information and links

## Suno Integration

### Audio Upload Workflow
1. Upload your sample (6-120 seconds)
2. Choose a hip-hop subgenre preset or create custom prompt
3. Set extension point and style preferences
4. Generate enhanced track with Suno AI
5. Export and use in your production

### Supported Audio Formats
- MP3
- WAV
- M4A
- FLAC
- OGG

### Audio Specifications
- **Duration:** 6-120 seconds (Pro/Premier users)
- **Sample Rate:** 44.1 kHz or 48 kHz
- **Quality:** High (clear, minimal background noise)
- **Ownership:** Must own the material

## Hip-Hop Subgenre Presets

Each preset includes:
- Optimized BPM range
- Key instruments
- Production style
- Pre-crafted prompt template
- Production tips

### Available Presets
1. **Trap** - Heavy 808s, crisp hi-hats (140-160 BPM)
2. **Boom Bap** - Jazz samples, dusty breaks (85-95 BPM)
3. **Lo-Fi Hip-Hop** - Vinyl crackle, mellow chops (80-100 BPM)
4. **Phonk** - Dark atmosphere, chopped vocals (80-110 BPM)
5. **Soul/Gospel Flip** - Gospel vocals, soulful samples (95-110 BPM)
6. **Psychedelic Hip-Hop** - Reverb-heavy, experimental (90-120 BPM)
7. **Drill** - Menacing, dark, aggressive (140-160 BPM)
8. **Cloud Rap** - Ethereal, atmospheric, dreamy (90-110 BPM)

## Testing

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Generate coverage report
pnpm test --coverage
```

## Deployment

### Vercel Deployment

The project is configured for one-click deployment to Vercel:

```bash
# Deploy to Vercel
vercel deploy
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Environment Variables

Create a `.env.local` file with:

```
NODE_ENV=production
DATABASE_URL=your_database_url
```

## Best Practices

### Audio Preparation
- Trim audio to 6-30 seconds for best results
- Ensure clean, clear audio without background noise
- Normalize levels to -3dB to -6dB
- Use 44.1kHz or 48kHz sample rate

### Prompt Crafting
- Start with genre and subgenre
- Add key instruments and sounds
- Specify mood and energy level
- Include production style
- Use texture lock tags to maintain original vibe
- Keep prompt under 1000 characters

### Staying True to Original
- Use [Texture Lock] tags to maintain characteristics
- Specify [Ghost Vocal Defense] if keeping vocals
- Use [Exclude] tags to prevent unwanted elements
- Reference original in prompt
- Test multiple generations to find best match

## Resources

- [Suno AI](https://suno.ai)
- [Suno Help Center](https://help.suno.com)
- [Expo Documentation](https://docs.expo.dev)
- [React Native Web](https://necolas.github.io/react-native-web)

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or feature requests, please open an issue on GitHub or contact support.

## Credits

Built with React Native, Expo, and the Suno V5.5 Master Playbook 2026 Edition.

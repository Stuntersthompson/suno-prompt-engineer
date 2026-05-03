export interface HipHopPreset {
  id: string;
  name: string;
  emoji: string;
  description: string;
  bpmRange: string;
  keyInstruments: string[];
  vibe: string;
  promptTemplate: string;
  tips: string[];
}

export const HIPHOP_PRESETS: HipHopPreset[] = [
  {
    id: "trap",
    name: "Trap",
    emoji: "🔥",
    description: "Heavy 808s, crisp hi-hats, aggressive energy",
    bpmRange: "140-160",
    keyInstruments: ["808 Bass", "Hi-Hat Rolls", "Snare Cracks", "Kick Drums"],
    vibe: "Aggressive, energetic, street-oriented",
    promptTemplate:
      "Dark trap beat, heavy 808s, crisp hi-hat rolls, snappy snares, minor key, aggressive energy, street vibe, [Exclude: Melodic Lead]",
    tips: [
      "Use dark, minor key progressions",
      "Layer multiple 808 hits for depth",
      "Keep hi-hats tight and rhythmic",
      "Add vocal chops for texture",
    ],
  },
  {
    id: "boom-bap",
    name: "Boom Bap",
    emoji: "🎧",
    description: "Jazz samples, dusty breaks, classic hip-hop",
    bpmRange: "85-95",
    keyInstruments: ["Jazz Samples", "Vinyl Crackle", "Boom Drums", "Bass"],
    vibe: "Vintage, soulful, sample-heavy, nostalgic",
    promptTemplate:
      "90s boom bap, vinyl crackle, jazz sample flip, dusty drums, warm bass, lo-fi aesthetic, vintage feel, [Vinyl Crackle], [Exclude: Modern Production]",
    tips: [
      "Embrace vinyl noise and imperfections",
      "Use classic soul/jazz samples",
      "Keep drums simple and groove-focused",
      "Add subtle bass for pocket",
    ],
  },
  {
    id: "lofi",
    name: "Lo-Fi Hip-Hop",
    emoji: "☕",
    description: "Vinyl crackle, mellow chops, atmospheric",
    bpmRange: "80-100",
    keyInstruments: ["Piano Chops", "Vinyl Noise", "Soft Drums", "Ambient Pads"],
    vibe: "Chill, introspective, study/relax, peaceful",
    promptTemplate:
      "Lo-fi hip-hop, vinyl crackle, mellow piano chops, soft drums, atmospheric pads, warm and cozy, study vibe, [Vinyl Crackle], [Exclude: Aggressive Elements]",
    tips: [
      "Use warm, mellow instrumentation",
      "Add vinyl noise for authenticity",
      "Keep drums subtle and groove-oriented",
      "Layer atmospheric pads underneath",
    ],
  },
  {
    id: "phonk",
    name: "Phonk",
    emoji: "👻",
    description: "Dark atmosphere, chopped vocals, mysterious",
    bpmRange: "80-110",
    keyInstruments: ["Chopped Vocals", "Dark Synths", "Heavy Bass", "Horror Samples"],
    vibe: "Dark, mysterious, underground, eerie",
    promptTemplate:
      "Phonk beat, chopped and pitched vocals, dark synths, heavy bass, horror movie samples, mysterious atmosphere, [Vocal Chops], [Exclude: Bright Elements]",
    tips: [
      "Chop and pitch vocals dramatically",
      "Use dark, minor key synths",
      "Add horror/thriller samples",
      "Keep bass heavy and ominous",
    ],
  },
  {
    id: "soul-flip",
    name: "Soul/Gospel Flip",
    emoji: "🙏",
    description: "Gospel vocals, soulful samples, uplifting",
    bpmRange: "95-110",
    keyInstruments: ["Gospel Vocals", "Soulful Samples", "Warm Bass", "Strings"],
    vibe: "Soulful, uplifting, emotional, spiritual",
    promptTemplate:
      "Soul sample flip, gospel vocals, soulful instrumentation, warm bass, vintage feel, uplifting energy, [Soul Sample Flip], [Pitched Vocal Chops]",
    tips: [
      "Use authentic gospel samples",
      "Pitch and layer vocals creatively",
      "Add warm, vintage instrumentation",
      "Maintain emotional core",
    ],
  },
  {
    id: "psychedelic",
    name: "Psychedelic Hip-Hop",
    emoji: "🌀",
    description: "Reverb-heavy, experimental, boundary-pushing",
    bpmRange: "90-120",
    keyInstruments: ["Psychedelic Samples", "Reverb Effects", "Unconventional Drums", "Synths"],
    vibe: "Trippy, experimental, surreal, boundary-pushing",
    promptTemplate:
      "Psychedelic hip-hop, reverb-drenched samples, unconventional drums, trippy synths, experimental atmosphere, surreal vibe, [Exclude: Traditional Hip-Hop Elements]",
    tips: [
      "Use heavy reverb and delay",
      "Experiment with unconventional drum patterns",
      "Layer multiple psychedelic samples",
      "Push creative boundaries",
    ],
  },
  {
    id: "drill",
    name: "Drill",
    emoji: "🔪",
    description: "Menacing, dark, aggressive street sound",
    bpmRange: "140-160",
    keyInstruments: ["Dark 808s", "Menacing Strings", "Aggressive Drums", "Vocal Stabs"],
    vibe: "Menacing, dark, aggressive, street-oriented",
    promptTemplate:
      "Drill beat, menacing atmosphere, dark 808s, aggressive strings, sharp drums, street energy, [Exclude: Melodic Elements]",
    tips: [
      "Use menacing string arrangements",
      "Keep 808s dark and heavy",
      "Add vocal stabs for impact",
      "Maintain aggressive energy throughout",
    ],
  },
  {
    id: "cloud-rap",
    name: "Cloud Rap",
    emoji: "☁️",
    description: "Ethereal, atmospheric, dreamy soundscape",
    bpmRange: "90-110",
    keyInstruments: ["Atmospheric Pads", "Ethereal Synths", "Soft Drums", "Ambient Textures"],
    vibe: "Ethereal, atmospheric, dreamy, introspective",
    promptTemplate:
      "Cloud rap, ethereal atmosphere, dreamy synths, soft drums, ambient textures, floating sensation, [Exclude: Heavy Bass]",
    tips: [
      "Create ethereal, floating soundscape",
      "Use soft, atmospheric pads",
      "Keep drums minimal and spacious",
      "Add ambient textures throughout",
    ],
  },
];

export const PRODUCTION_TIPS = {
  audioPrep: [
    "Trim your audio to 6-30 seconds for best results",
    "Ensure clean, clear audio without background noise",
    "Normalize audio levels to -3dB to -6dB",
    "Use 44.1kHz or 48kHz sample rate",
    "Export as MP3 or WAV for compatibility",
  ],
  promptCrafting: [
    "Start with genre and subgenre (e.g., 'Trap Hip-Hop')",
    "Add key instruments and sounds",
    "Specify mood and energy level",
    "Include production style (Lo-fi, Cinematic, etc.)",
    "Use texture lock tags to maintain original vibe",
    "Reference similar artists or eras",
    "Keep prompt under 1000 characters",
  ],
  sunoWorkflow: [
    "Upload your audio (6-120 seconds)",
    "Choose 'Extend' from your uploaded clip",
    "Set the timestamp where you want new music to start",
    "Specify genre, style, and mood",
    "Generate 2 variations and choose the best",
    "Iterate further if needed",
    "Export and use in your production",
  ],
  stayingTrueToOriginal: [
    "Use [Texture Lock] tags to maintain characteristics",
    "Specify [Ghost Vocal Defense] if keeping vocals",
    "Use [Exclude] tags to prevent unwanted elements",
    "Reference original in prompt: 'Keep the soulful vibe'",
    "Test multiple generations to find best match",
    "Adjust prompt based on results",
    "Layer original with generated track if needed",
  ],
};

export const SUNO_AUDIO_SPECS = {
  duration: {
    min: 6,
    maxFree: 60,
    maxPro: 120,
    unit: "seconds",
  },
  formats: ["MP3", "WAV", "M4A", "FLAC", "OGG"],
  sampleRate: ["44.1 kHz", "48 kHz"],
  quality: "High (clear, minimal background noise)",
  ownership: "You must own the material",
  privacy: "Vocal uploads remain private and unsearchable",
};

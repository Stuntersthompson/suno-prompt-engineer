/**
 * Suno V5.5 Master Playbook Data
 * Contains all genre stacks, meta-tags, expert perspectives, and reference material
 */

export const GENRE_STACKS = [
  {
    id: "soul-gospel",
    title: "Soul/Gospel Flip",
    subtitle: "Kanye/Just Blaze Aesthetic",
    vibe: "Warm, emotional, church sounds, but heavy bass",
    prompt:
      "[Soul Sample Flip], [Vintage Gospel], [Pitched Vocal Chops], [Warm Analog], [Modern Trap Drums], [Hard 808], [Boom Bap Swing], [Vinyl Crackle], [Exclude: New Vocals, Clean Mix, Digital Synths]",
    tags: ["Vintage", "Gospel", "Trap", "Boom Bap"],
  },
  {
    id: "city-pop",
    title: "Japanese City Pop Flip",
    subtitle: "Tyler/Vaporwave Style",
    vibe: "Bright, nostalgic, luxury 80s, sharp drums",
    prompt:
      "[City Pop Flip], [1980s Japan], [Sampled Funk], [Bright Brass], [Chopped Sample], [Trap Percussion], [Rolling Hi-Hats], [Punchy Mix], [Exclude: Modern Singing, EDM, American English Vocals]",
    tags: ["City Pop", "80s", "Funk", "Vaporwave"],
  },
  {
    id: "psych-rock",
    title: "Psychedelic/Rock Flip",
    subtitle: "Travis Scott/Dean Blunt Style",
    vibe: "Dark, distorted, guitar riffs, heavy atmosphere",
    prompt:
      "[Psych Rock Flip], [Distorted Guitar Loop], [Dark Atmosphere], [Slowed and Reverb], [Heavy Trap], [Sub-Bass], [Gritty Texture], [Exclude: Clean Guitar, Pop Rock, Happy]",
    tags: ["Psychedelic", "Rock", "Dark", "Trap"],
  },
  {
    id: "horror-score",
    title: "Horror/Score Flip",
    subtitle: "Three 6 Mafia/Metro Boomin Style",
    vibe: "Ominous, tension, strings",
    prompt:
      "[Cinematic Score Flip], [Horror Soundtrack], [Orchestral Stab], [Dark Ambient], [Aggressive Phonk Drums], [Memphis Pattern], [Distorted 808], [Exclude: Happy, Major Key, Singing]",
    tags: ["Horror", "Cinematic", "Phonk", "Dark"],
  },
];

export const TEXTURE_LOCK_TAGS = [
  {
    tag: "[Vintage Sampling]",
    description: "The master key. Tells AI this is a collage.",
    usage: "Use as primary texture anchor",
  },
  {
    tag: "[Vinyl Crackle]",
    description: "Forces the AI to keep the noise floor and analog artifacts.",
    usage: "For dusty, vintage samples",
  },
  {
    tag: "[Tape Hiss]",
    description: "Preserves tape machine characteristics.",
    usage: "For tape-based recordings",
  },
  {
    tag: "[Analog Warmth]",
    description: "Maintains analog character and warmth.",
    usage: "For warm, organic sounds",
  },
  {
    tag: "[Lo-Fi Texture]",
    description: "Preserves the dusty, lo-fi sound.",
    usage: "For intentionally lo-fi beats",
  },
  {
    tag: "[Warped Sample]",
    description: "Good for psychedelic/melted sound.",
    usage: "For experimental, warped aesthetics",
  },
  {
    tag: "[Crate Digging Vibe]",
    description: "Sets the mood for sample-based production.",
    usage: "General sample-based production",
  },
];

export const ENERGY_MAPPING = [
  {
    tag: "[Intro]",
    description: "Establishes the noise floor and spatial reverb.",
    usage: "Opening section (0-15 seconds)",
  },
  {
    tag: "[Verse]",
    description: "Focuses on the narrative with diminished instrumental density.",
    usage: "Main storytelling section",
  },
  {
    tag: "[Pre-Chorus]",
    description: 'The "ramping" state that builds anticipation.',
    usage: "Build-up before peak energy",
  },
  {
    tag: "[Chorus]",
    description: "The peak energy state activating the broadest stereo image and layered vocals.",
    usage: "Main hook or climax",
  },
  {
    tag: "[Bridge]",
    description: "Structural shift or contrast section.",
    usage: "Mid-track variation",
  },
  {
    tag: "[Outro]",
    description: "Fade out or final resolution.",
    usage: "Closing section",
  },
];

export const PROSODY_MECHANICS = [
  {
    symbol: "...",
    description: "Ellipses enforce micro-pauses for a breathy/hesitant delivery.",
    example: 'Use like: "Yeah... uh... let\'s go..."',
    effect: "Creates natural breathing space",
  },
  {
    symbol: "!",
    description: "Exclamation marks augment the gain and attack of the vocal by approximately 3dB.",
    example: 'Use like: "Yeah! Let\'s go!"',
    effect: "Increases vocal punch and presence",
  },
];

export const EXPERT_PERSPECTIVES = {
  practitioner: {
    title: "The Practitioner (The Crate Digger)",
    description:
      "The modern hybrid producer who views Suno V5.5 as a hyper-advanced virtual instrument and DAW plugin.",
    keyPoints: [
      "Focus on hybrid production, DAW integration, and granular stem manipulation",
      "AI as a tool to bypass blank page syndrome",
      "Treat AI output as high-end sample material for further human layering",
      "Inspired by MPC chopping styles (J Dilla, DJ Premier, Pete Rock, The Alchemist)",
      "Never include producer names directly; translate influence into technical language",
      "Use terms like 'loose swing,' 'off-grid drum feel,' 'dusty sample texture'",
    ],
  },
  skeptic: {
    title: "The Skeptic (The Mix Engineer)",
    description: "Traditional mix engineer and copyright advocate approaching V5.5 with analytical rigor.",
    keyPoints: [
      "Highlights homogenization caused by RLHF conditioning",
      "Model resists avant-garde, raw, or structurally complex prompts",
      "Warns of volatile legal and ethical landscape post-2024 RIAA lawsuits",
      "Critiques plastic digital sheen inherent to neural vocoders",
      "Advocates limiting AI to background textures or non-commercial ideation",
      "Emphasizes commercial risk of relying entirely on AI generation",
    ],
  },
  editor: {
    title: "The Editor (The Prompt Architect)",
    description: "Systems designer focusing on linguistic constraints, token efficiency, and latent space manipulation.",
    keyPoints: [
      "Enforces First-Token Bias rule: initial 60-80 characters carry 60% stylistic weight",
      "Mandates style prompts never exceed 1000 characters",
      "Treats prompt box as behavioral script, not metadata list",
      "Uses performance directives like 'talk-sung,' 'restrained,' 'behind the beat'",
      "Dismisses generic outputs as result of lazy prompting, not model limitations",
      "Focuses on token efficiency and latent space manipulation",
    ],
  },
};

export const INTEGRATED_RESOLUTION = `
The practitioner, skeptic, and editor concur that while theoretical prompt architecture is paramount, 
the efficacy of Suno V5.5 generation is heavily contingent upon strict token hierarchies, precise 
structural formatting, and iterative refinement.

To satisfy the editor, all inputs must adhere to a strict topological formula that maximizes 
instructional bandwidth while minimizing semantic noise. To address the skeptic's concerns regarding 
digital sterility and structural homogenization, operators must employ heavy negative space engineering 
(exclusions) and rigorous Context Window management to force acoustic realism and break the model's 
bias toward standard pop arrangements. Finally, to achieve the practitioner's goal of commercial 
release, the output must be treated strictly as raw material. The generated tracks must be routed 
through external DAW environments for stem extraction, warp-marker quantization, and eventual external 
analog mastering to remove the inherent diffusion artifacts.
`;

export const MASTER_PLAYBOOK_SECTIONS = {
  architecture: {
    title: "The Tripartite Engine Architecture",
    content: `The core of Suno's deterministic control lies in understanding its Tripartite Engine Architecture, 
which consists of three interconnected processing layers. High-fidelity synthesis depends entirely upon 
vector alignment across these three neural networks. Low-quality or chaotic output is almost invariably 
the result of a vector collision caused by conflicting prompt instructions.

The Semantic Parser serves as the primary interpretation system, translating natural language into 
high-dimensional latent vectors. It is critical to understand that the parser does not read text 
linguistically or conversationally. Instead, it maps tokens to discrete clusters of musical probabilities.

The Latent Diffusion Model acts as the composer, predicting audio grains in 20-millisecond increments 
based on the preceding two seconds of context. This model is bound by strict physical computational 
constraints, most notably the phenomenon known as "Context Window Decay." The model's memory of specific 
vocal timbres, recurring motifs, and instrumental consistencies begins to degrade after approximately 
120 seconds of continuous generation.

The Neural Vocoder operates as the final production system, determining how the composed score interacts 
with a virtual acoustic space to generate the final 48kHz waveform. However, because the vocoder is 
heavily trained via Reinforcement Learning from Human Feedback (RLHF) to produce "radio-ready" and 
highly polished audio, it defaults to a clean, highly compressed digital sheen.`,
  },
  promptFormula: {
    title: "The Master Prompt Formula",
    content: `The semantic translation layer of the V5.5 architecture is governed by mathematical weights. 
The system processes text as a descending hierarchy of vector importance. Therefore, conversational 
language must be entirely abandoned in favor of a strictly ordered tag syntax.

Positional Encoding dictates that the initial 60 to 80 characters of a prompt dictate roughly 60% 
of the song's stylistic gravity. The Master Formula requires engineers to utilize a "Top-Loaded Palette" 
to anchor the internal weights and reduce hallucinations.

The Hierarchical Token Formula requires operators to structure their prompts in the exact sequence of:
1. Primary genre
2. Core instrument
3. Vocal identity
4. Finally, exclusions

An ineffective prompt reads: "A cool 90s hip hop beat with a gritty male rapper and some boom bap drums 90 BPM."

Conversely, a Master Level prompt reads: "90s Boom Bap, East Coast Hip-Hop, 90 BPM, Upright Bass, 
Dusty Drum Break, Gritty Male Rap, Low Chest Register, Lo-fi Vinyl Crackle, Analog Warmth."`,
  },
  hybridProtocol: {
    title: "The Hybrid Protocol (Audio Uploads)",
    content: `For sample-based hip-hop producers uploading external audio—such as a crackling 1970s gospel 
vinyl rip or a chopped Japanese City Pop loop—the "D-Hz Sampling Protocol" is the definitive workflow.

When external audio is uploaded, the V5.5 architecture initiates a multi-stage analysis. The Audio 
Diffusion Model performs a transient analysis, identifying amplitude spikes associated with kicks and 
snares to create a rhythmic grid. Simultaneously, the Semantic Transformer maps the "Melodic Contour," 
identifying the key signature and chord progression to ensure that any generated extensions respect 
the musical intent of the original sample.

However, a core conflict exists in hybrid workflows: the AI's neural vocoder is trained to produce 
high-fidelity, radio-ready audio. When presented with a dusty, degraded vinyl sample, it perceives 
the analog hiss and crackle as errors and attempts to apply a denoise filter. To force the AI to 
respect the vintage dirt, the engineer must deploy the "Texture Lock."`,
  },
  recursiveAuditing: {
    title: "Recursive Auditing Protocol (RAP)",
    content: `You must engage in iteration, rather than mere speculation. The Recursive Research Protocol 
(RRP) is your means of constructing flawlessly.

The Anchor Generation: First, generate only the [Intro] and [Verse 1] (0:00 – 0:40 seconds). Listen 
critically. If this Anchor is flawed, the entire track is compromised. Do not proceed until it is perfected.

Timestamp Overlap: When extending the track, set the "Extend From" time to 2–5 seconds prior to the 
conclusion of the previous clip to facilitate crossfading and maintain vectors. You must reinsert your 
complete prompt each time to prevent vocal drift.

Vector Subtraction (Pruning): The Exclude field functions as an EQ cut within the latent space.
- To rectify a muddled mix: Exclude: maximalism, complex arrangements, synth bass.
- To amend the AI's "plastic" sound: Exclude: digital sheen, high-end sparkle, robotic, midi.`,
  },
};

export const GHOST_VOCAL_DEFENSE = {
  title: "The Ghost Vocal Defense",
  description:
    "When extending an uploaded sample that contains human vocalizations, the engine frequently assumes this human voice is an invitation to begin generating new rap verses or lead singing over the beat.",
  steps: [
    {
      step: 1,
      title: "Redefinition Tags",
      description: "Inject positive terms to redefine the vocal entirely as a textural instrument.",
      tags: ["[Vocal Chops]", "[Pitched Vocals]", "[Vocal Texture]", "[Sampled Vocals]"],
    },
    {
      step: 2,
      title: "The Exclusion Rule",
      description: "Apply a rigid negative prompt at the end of the style box.",
      tags: ["[Exclude: Lead Vocals, Rapping, New Lyrics, Singing, A Cappella]"],
    },
  ],
};

export const FIRST_TOKEN_BIAS_RULES = {
  title: "First-Token Bias and Semantic Top-Loading",
  description:
    "Positional Encoding dictates that the initial 60 to 80 characters of a prompt dictate roughly 60% of the song's stylistic gravity.",
  rules: [
    "Place the most important anchors first (genre, BPM, core instrument)",
    "Avoid conversational language and adjectives at the start",
    "Use comma-separated keywords in strict hierarchy",
    "Maximum 1000 characters for style prompts",
    "Limit to 2 genre anchors and 3-4 instruments",
    "Place production tokens at the end to refine texture only after structural framework is established",
  ],
};

export const EXCLUSION_EXAMPLES = [
  {
    problem: "Muddled mix with too many layers",
    solution: "Exclude: maximalism, complex arrangements, synth bass",
  },
  {
    problem: "Plastic, overly polished digital sound",
    solution: "Exclude: digital sheen, high-end sparkle, robotic, midi",
  },
  {
    problem: "Unwanted vocal generation over instrumental",
    solution: "Exclude: vocals, singing, rap, melisma, voice, choir",
  },
  {
    problem: "Modern production artifacts on vintage sample",
    solution: "Exclude: modern production, clean mix, digital synths",
  },
];

import { ScrollView, Text, View, TouchableOpacity, TextInput, Pressable } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import * as Clipboard from "expo-clipboard";

const PRIMARY_GENRES = [
  "Hip-Hop",
  "Soul",
  "Rock",
  "Jazz",
  "Electronic",
  "R&B",
  "Funk",
  "Pop",
];

const CORE_INSTRUMENTS = [
  "Upright Bass",
  "Dusty Drum Break",
  "Bright Brass",
  "Distorted Guitar",
  "Orchestral Stab",
  "Synth Bass",
  "Chopped Sample",
];

const VOCAL_TEXTURES = [
  "Gritty Male Rap",
  "Pitched Vocals",
  "Vocal Chops",
  "Smooth Female Vocals",
  "Sampled Vocals",
  "Talk-Sung",
];

const PRODUCTION_STYLES = [
  "Lo-fi Vinyl Crackle",
  "Modern Trap",
  "Boom Bap Swing",
  "Analog Warmth",
  "Digital Sheen",
  "Tape Saturation",
];

export default function PromptBuilderScreen() {
  const colors = useColors();
  const [step, setStep] = useState(1);
  const [genre, setGenre] = useState("");
  const [subGenre, setSubGenre] = useState("");
  const [bpm, setBpm] = useState("90");
  const [instrument, setInstrument] = useState("");
  const [vocalTexture, setVocalTexture] = useState("");
  const [productionStyle, setProductionStyle] = useState("");
  const [textureLock, setTextureLock] = useState(true);
  const [ghostVocal, setGhostVocal] = useState(true);
  const [exclusions, setExclusions] = useState("");

  const generatePrompt = () => {
    const parts = [
      `${subGenre || genre}`,
      bpm && `${bpm} BPM`,
      instrument,
      vocalTexture,
      productionStyle,
      textureLock && "[Vinyl Crackle]",
      ghostVocal && "[Exclude: Lead Vocals, Rapping, New Lyrics]",
      exclusions && `[Exclude: ${exclusions}]`,
    ].filter(Boolean);

    return parts.join(", ");
  };

  const prompt = generatePrompt();
  const charCount = prompt.length;

  const StepButton = ({
    stepNum,
    label,
    isActive,
  }: {
    stepNum: number;
    label: string;
    isActive: boolean;
  }) => (
    <Pressable
      onPress={() => setStep(stepNum)}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
    >
      <View
        className={`px-4 py-2 rounded-full mr-2 ${
          isActive ? "bg-primary" : "bg-surface border border-border"
        }`}
      >
        <Text className={isActive ? "text-background font-semibold" : "text-foreground"}>
          {label}
        </Text>
      </View>
    </Pressable>
  );

  const SelectButton = ({
    label,
    isSelected,
    onPress,
  }: {
    label: string;
    isSelected: boolean;
    onPress: () => void;
  }) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
    >
      <View
        className={`px-4 py-3 rounded-lg mr-2 mb-2 ${
          isSelected ? "bg-primary" : "bg-surface border border-border"
        }`}
      >
        <Text className={isSelected ? "text-background font-semibold text-sm" : "text-foreground text-sm"}>
          {label}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        {/* Header */}
        <View className="bg-gradient-to-b from-primary/10 to-transparent px-6 pt-6 pb-4">
          <Text className="text-2xl font-bold text-foreground">Prompt Builder</Text>
          <Text className="text-sm text-muted mt-1">Step {step} of 4</Text>
        </View>

        {/* Step Indicator */}
        <View className="px-6 py-4 flex-row overflow-x-auto">
          <StepButton stepNum={1} label="Genre" isActive={step === 1} />
          <StepButton stepNum={2} label="Instruments" isActive={step === 2} />
          <StepButton stepNum={3} label="Advanced" isActive={step === 3} />
          <StepButton stepNum={4} label="Export" isActive={step === 4} />
        </View>

        {/* Step Content */}
        <View className="px-6 py-4 flex-1">
          {step === 1 && (
            <View>
              <Text className="text-lg font-semibold text-foreground mb-4">Primary Genre</Text>
              <View className="flex-row flex-wrap">
                {PRIMARY_GENRES.map((g) => (
                  <SelectButton
                    key={g}
                    label={g}
                    isSelected={genre === g}
                    onPress={() => setGenre(g)}
                  />
                ))}
              </View>

              <Text className="text-lg font-semibold text-foreground mt-6 mb-3">Sub-Genre / Era</Text>
              <TextInput
                placeholder="e.g., 90s Boom Bap, East Coast Hip-Hop"
                placeholderTextColor={colors.muted}
                value={subGenre}
                onChangeText={setSubGenre}
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground mb-4"
              />

              <Text className="text-lg font-semibold text-foreground mb-3">BPM</Text>
              <TextInput
                placeholder="90"
                placeholderTextColor={colors.muted}
                value={bpm}
                onChangeText={setBpm}
                keyboardType="numeric"
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>
          )}

          {step === 2 && (
            <View>
              <Text className="text-lg font-semibold text-foreground mb-4">Core Instrument</Text>
              <View className="flex-row flex-wrap">
                {CORE_INSTRUMENTS.map((inst) => (
                  <SelectButton
                    key={inst}
                    label={inst}
                    isSelected={instrument === inst}
                    onPress={() => setInstrument(inst)}
                  />
                ))}
              </View>

              <Text className="text-lg font-semibold text-foreground mt-6 mb-4">Vocal Texture</Text>
              <View className="flex-row flex-wrap">
                {VOCAL_TEXTURES.map((vt) => (
                  <SelectButton
                    key={vt}
                    label={vt}
                    isSelected={vocalTexture === vt}
                    onPress={() => setVocalTexture(vt)}
                  />
                ))}
              </View>

              <Text className="text-lg font-semibold text-foreground mt-6 mb-4">Production Style</Text>
              <View className="flex-row flex-wrap">
                {PRODUCTION_STYLES.map((ps) => (
                  <SelectButton
                    key={ps}
                    label={ps}
                    isSelected={productionStyle === ps}
                    onPress={() => setProductionStyle(ps)}
                  />
                ))}
              </View>
            </View>
          )}

          {step === 3 && (
            <View>
              <Text className="text-lg font-semibold text-foreground mb-4">Advanced Options</Text>

              <Pressable
                onPress={() => setTextureLock(!textureLock)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              >
                <View className="bg-surface border border-border rounded-lg p-4 mb-4 flex-row items-center justify-between">
                  <View>
                    <Text className="text-foreground font-semibold">Texture Lock</Text>
                    <Text className="text-xs text-muted mt-1">Preserve vintage samples</Text>
                  </View>
                  <View
                    className={`w-12 h-7 rounded-full ${
                      textureLock ? "bg-primary" : "bg-border"
                    } flex items-center justify-end pr-1`}
                  >
                    <View className="w-6 h-6 bg-background rounded-full" />
                  </View>
                </View>
              </Pressable>

              <Pressable
                onPress={() => setGhostVocal(!ghostVocal)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              >
                <View className="bg-surface border border-border rounded-lg p-4 mb-4 flex-row items-center justify-between">
                  <View>
                    <Text className="text-foreground font-semibold">Ghost Vocal Defense</Text>
                    <Text className="text-xs text-muted mt-1">Prevent new lyrics</Text>
                  </View>
                  <View
                    className={`w-12 h-7 rounded-full ${
                      ghostVocal ? "bg-primary" : "bg-border"
                    } flex items-center justify-end pr-1`}
                  >
                    <View className="w-6 h-6 bg-background rounded-full" />
                  </View>
                </View>
              </Pressable>

              <Text className="text-lg font-semibold text-foreground mb-3">Custom Exclusions</Text>
              <TextInput
                placeholder="e.g., digital sheen, robotic, midi"
                placeholderTextColor={colors.muted}
                value={exclusions}
                onChangeText={setExclusions}
                multiline
                numberOfLines={3}
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>
          )}

          {step === 4 && (
            <View>
              <Text className="text-lg font-semibold text-foreground mb-4">Prompt Preview</Text>

              <View className="bg-surface border border-border rounded-lg p-4 mb-4">
                <Text className="text-sm text-foreground leading-relaxed">{prompt}</Text>
              </View>

              <View className="bg-primary/10 rounded-lg p-3 mb-4 flex-row items-center justify-between">
                <Text className="text-sm text-foreground">
                  {charCount} / 1000 characters
                </Text>
                <View
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    charCount > 1000 ? "bg-error" : "bg-success"
                  }`}
                >
                  <Text className="text-white text-xs font-bold">
                    {Math.round((charCount / 1000) * 100)}%
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={async () => {
                  await Clipboard.setStringAsync(prompt);
                  alert("Prompt copied to clipboard!");
                }}
                className="bg-primary rounded-lg py-4 mb-3"
              >
                <Text className="text-background font-semibold text-center">Copy to Clipboard</Text>
              </TouchableOpacity>

              <TouchableOpacity className="bg-surface border border-border rounded-lg py-4">
                <Text className="text-foreground font-semibold text-center">Save to History</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Navigation */}
        <View className="px-6 py-4 flex-row gap-3 pb-8">
          <TouchableOpacity
            onPress={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className={`flex-1 py-3 rounded-lg ${step === 1 ? "bg-border" : "bg-surface border border-border"}`}
          >
            <Text className={step === 1 ? "text-muted text-center" : "text-foreground text-center font-semibold"}>
              Back
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setStep(Math.min(4, step + 1))}
            disabled={step === 4}
            className={`flex-1 py-3 rounded-lg ${step === 4 ? "bg-border" : "bg-primary"}`}
          >
            <Text
              className={step === 4 ? "text-muted text-center" : "text-background text-center font-semibold"}
            >
              Next
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

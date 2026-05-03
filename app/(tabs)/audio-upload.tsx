import { ScrollView, Text, View, Pressable, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import * as DocumentPicker from "expo-document-picker";
import { HIPHOP_PRESETS } from "@/constants/hiphop-presets";

interface UploadedAudio {
  uri: string;
  name: string;
  size: number;
  duration?: number;
}

export default function AudioUploadScreen() {
  const colors = useColors();
  const [uploadedAudio, setUploadedAudio] = useState<UploadedAudio | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const handlePickAudio = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "audio/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        setUploadedAudio({
          uri: asset.uri,
          name: asset.name || "audio-file",
          size: asset.size || 0,
        });
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick audio file");
    }
  };

  const handleRecordAudio = () => {
    Alert.alert(
      "Recording",
      "Recording capability requires expo-av. For now, please upload an existing audio file.\n\nSupported formats: MP3, WAV, M4A\nDuration: 6-120 seconds"
    );
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const UploadCard = () => (
    <View className="bg-surface border border-border rounded-2xl p-6 mb-4">
      <View className="mb-6">
        <Text className="text-2xl font-bold text-foreground mb-2">Upload Audio</Text>
        <Text className="text-sm text-muted">
          Upload your sample, beat, or vocal to generate enhanced tracks
        </Text>
      </View>

      {/* Requirements Box */}
      <View className="bg-primary/10 rounded-lg p-4 mb-6 border border-primary/20">
        <Text className="text-xs font-semibold text-primary uppercase tracking-wide mb-3">
          📋 Requirements
        </Text>
        <View className="gap-2">
          <Text className="text-sm text-foreground">
            <Text className="font-semibold">Duration:</Text> 6-120 seconds
          </Text>
          <Text className="text-sm text-foreground">
            <Text className="font-semibold">Formats:</Text> MP3, WAV, M4A, FLAC
          </Text>
          <Text className="text-sm text-foreground">
            <Text className="font-semibold">Quality:</Text> 44.1kHz or 48kHz recommended
          </Text>
          <Text className="text-sm text-foreground">
            <Text className="font-semibold">Ownership:</Text> You must own the material
          </Text>
        </View>
      </View>

      {/* Upload Options */}
      <View className="gap-3 mb-6">
        <TouchableOpacity
          onPress={handlePickAudio}
          className="bg-primary rounded-lg py-4 flex-row items-center justify-center gap-2"
        >
          <Text className="text-background font-semibold text-center flex-1">
            📁 Choose from Device
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleRecordAudio}
          className="bg-surface border-2 border-primary rounded-lg py-4 flex-row items-center justify-center gap-2"
        >
          <Text className="text-primary font-semibold text-center flex-1">🎤 Record Audio</Text>
        </TouchableOpacity>
      </View>

      {/* Uploaded File Display */}
      {uploadedAudio && (
        <View className="bg-background border border-border rounded-lg p-4 mb-4">
          <View className="flex-row items-start justify-between mb-3">
            <View className="flex-1">
              <Text className="text-sm font-semibold text-foreground mb-1">
                ✓ File Uploaded
              </Text>
              <Text className="text-xs text-muted">{uploadedAudio.name}</Text>
              <Text className="text-xs text-muted mt-1">
                Size: {formatFileSize(uploadedAudio.size)}
              </Text>
            </View>
            <Pressable
              onPress={() => setUploadedAudio(null)}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            >
              <Text className="text-lg text-error">✕</Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* Next Steps */}
      {uploadedAudio && (
        <View className="bg-success/10 rounded-lg p-4 border border-success/20">
          <Text className="text-xs font-semibold text-success uppercase tracking-wide mb-2">
            ✓ Ready to Use
          </Text>
          <Text className="text-sm text-foreground leading-relaxed">
            Your audio is ready. Next, choose a hip-hop subgenre preset or create a custom prompt
            to generate your enhanced track.
          </Text>
        </View>
      )}
    </View>
  );

  const HipHopPresetsPreview = () => (
    <View className="bg-surface border border-border rounded-2xl p-6 mb-4">
      <Text className="text-xl font-bold text-foreground mb-4">Hip-Hop Subgenre Presets</Text>

      <View className="gap-3">
        {HIPHOP_PRESETS.slice(0, 4).map((preset) => (
          <Pressable
            key={preset.name}
            style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            disabled={!uploadedAudio}
          >
            <View
              className={`border rounded-lg p-3 flex-row items-center justify-between ${
                uploadedAudio
                  ? "bg-primary/5 border-primary/30"
                  : "bg-muted/5 border-border opacity-50"
              }`}
            >
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">
                  {preset.emoji} {preset.name}
                </Text>
                <Text className="text-xs text-muted mt-1">{preset.description}</Text>
              </View>
              <Text className="text-lg">→</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <Text className="text-xs text-muted mt-4 leading-relaxed">
        Upload audio first to unlock preset generation. Each preset is optimized for its specific
        hip-hop subgenre aesthetic.
      </Text>
    </View>
  );

  const WorkflowGuide = () => (
    <View className="bg-surface border border-border rounded-2xl p-6">
      <Text className="text-xl font-bold text-foreground mb-4">🎯 Workflow Guide</Text>

      <View className="gap-4">
        <View>
          <View className="flex-row items-center gap-2 mb-2">
            <View className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Text className="text-background text-xs font-bold">1</Text>
            </View>
            <Text className="text-sm font-semibold text-foreground">Upload Your Audio</Text>
          </View>
          <Text className="text-xs text-muted ml-8">
            Choose a drum loop, vocal hook, or instrumental sample
          </Text>
        </View>

        <View>
          <View className="flex-row items-center gap-2 mb-2">
            <View className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Text className="text-background text-xs font-bold">2</Text>
            </View>
            <Text className="text-sm font-semibold text-foreground">Select Hip-Hop Style</Text>
          </View>
          <Text className="text-xs text-muted ml-8">
            Choose a preset or create a custom prompt with your desired aesthetic
          </Text>
        </View>

        <View>
          <View className="flex-row items-center gap-2 mb-2">
            <View className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Text className="text-background text-xs font-bold">3</Text>
            </View>
            <Text className="text-sm font-semibold text-foreground">Generate Enhanced Track</Text>
          </View>
          <Text className="text-xs text-muted ml-8">
            Suno AI extends your audio with new production while maintaining your original vibe
          </Text>
        </View>

        <View>
          <View className="flex-row items-center gap-2 mb-2">
            <View className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Text className="text-background text-xs font-bold">4</Text>
            </View>
            <Text className="text-sm font-semibold text-foreground">Export & Share</Text>
          </View>
          <Text className="text-xs text-muted ml-8">
            Download your enhanced track and use it in your production
          </Text>
        </View>
      </View>

      <View className="bg-primary/10 rounded-lg p-3 mt-4 border border-primary/20">
        <Text className="text-xs text-primary font-semibold mb-1">💡 Pro Tip</Text>
        <Text className="text-xs text-foreground">
          Keep your original audio between 6-30 seconds for best results. Suno works best when you
          give it clear, focused material to extend from.
        </Text>
      </View>
    </View>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        {/* Header */}
        <View className="bg-gradient-to-b from-primary/10 to-transparent px-6 pt-6 pb-4">
          <Text className="text-2xl font-bold text-foreground">Audio Upload</Text>
          <Text className="text-sm text-muted mt-1">Generate enhanced tracks from your samples</Text>
        </View>

        {/* Content */}
        <View className="px-6 py-4 pb-8">
          <UploadCard />
          <HipHopPresetsPreview />
          <WorkflowGuide />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

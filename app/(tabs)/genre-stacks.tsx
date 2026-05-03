import { ScrollView, Text, View, TouchableOpacity, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { GENRE_STACKS } from "@/constants/playbook-data";
import * as Clipboard from "expo-clipboard";

export default function GenreStacksScreen() {
  const handleCopyPrompt = async (prompt: string) => {
    await Clipboard.setStringAsync(prompt);
    alert("Prompt copied to clipboard!");
  };

  const GenreCard = ({
    title,
    subtitle,
    vibe,
    prompt,
    tags,
  }: {
    title: string;
    subtitle: string;
    vibe: string;
    prompt: string;
    tags: string[];
  }) => (
    <View className="bg-surface border border-border rounded-2xl p-6 mb-4">
      <View className="mb-4">
        <Text className="text-xl font-bold text-foreground">{title}</Text>
        <Text className="text-sm text-primary font-semibold mt-1">{subtitle}</Text>
      </View>

      <View className="bg-primary/10 rounded-lg p-3 mb-4">
        <Text className="text-xs text-primary font-semibold uppercase tracking-wide mb-1">
          Vibe
        </Text>
        <Text className="text-sm text-foreground">{vibe}</Text>
      </View>

      <View className="bg-background rounded-lg p-3 mb-4 border border-border">
        <Text className="text-xs text-muted font-semibold uppercase tracking-wide mb-2">
          Prompt Stack
        </Text>
        <Text className="text-xs text-foreground leading-relaxed font-mono">{prompt}</Text>
      </View>

      <View className="flex-row flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <View key={tag} className="bg-primary/20 rounded-full px-3 py-1">
            <Text className="text-xs text-primary font-semibold">{tag}</Text>
          </View>
        ))}
      </View>

      <View className="flex-row gap-3">
        <TouchableOpacity
          onPress={() => handleCopyPrompt(prompt)}
          className="flex-1 bg-primary rounded-lg py-3"
        >
          <Text className="text-background font-semibold text-center text-sm">Copy</Text>
        </TouchableOpacity>

        <Pressable
          style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
          className="flex-1 bg-surface border border-border rounded-lg py-3"
        >
          <Text className="text-foreground font-semibold text-center text-sm">Customize</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        {/* Header */}
        <View className="bg-gradient-to-b from-primary/10 to-transparent px-6 pt-6 pb-4">
          <Text className="text-2xl font-bold text-foreground">Genre Stacks</Text>
          <Text className="text-sm text-muted mt-1">Pre-built prompt templates</Text>
        </View>

        {/* Genre Cards */}
        <View className="px-6 py-4 pb-8">
          {GENRE_STACKS.map((stack) => (
            <GenreCard
              key={stack.id}
              title={stack.title}
              subtitle={stack.subtitle}
              vibe={stack.vibe}
              prompt={stack.prompt}
              tags={stack.tags}
            />
          ))}

          {/* Info Section */}
          <View className="bg-surface border border-border rounded-xl p-4 mt-4">
            <Text className="text-sm font-semibold text-foreground mb-2">💡 Pro Tip</Text>
            <Text className="text-xs text-muted leading-relaxed">
              Use the "Customize" button to open these templates in the Prompt Builder for further
              refinement. Each stack is optimized for its specific aesthetic.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

import { ScrollView, Text, View, TouchableOpacity, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

const DAILY_TIPS = [
  "First-Token Bias: The initial 60-80 characters carry 60% of stylistic weight.",
  "Texture Lock: Use [Vinyl Crackle] to preserve vintage samples from AI sanitization.",
  "Ghost Vocal Defense: Redefine vocals as [Vocal Chops] to prevent new lyrics.",
  "Context Window Decay: Model memory degrades after ~120 seconds. Use timestamp overlap.",
  "Exclusion Rule: Use negative space engineering to cut unwanted frequencies in latent space.",
  "Master Formula: Genre → Instrument → Vocal → Exclusions. Always top-load anchors.",
];

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const dailyTip = DAILY_TIPS[Math.floor(Math.random() * DAILY_TIPS.length)];

  const QuickActionCard = ({
    title,
    subtitle,
    icon,
    onPress,
  }: {
    title: string;
    subtitle: string;
    icon: string;
    onPress: () => void;
  }) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View className="bg-surface rounded-2xl p-6 mb-4 border border-border">
        <Text className="text-3xl mb-2">{icon}</Text>
        <Text className="text-lg font-semibold text-foreground">{title}</Text>
        <Text className="text-sm text-muted mt-1">{subtitle}</Text>
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        {/* Header */}
        <View className="bg-gradient-to-b from-primary/10 to-transparent px-6 pt-8 pb-6">
          <Text className="text-4xl font-bold text-foreground">Suno</Text>
          <Text className="text-4xl font-bold text-primary">Prompt Engineer</Text>
          <Text className="text-sm text-muted mt-2">Master the V5.5 Architecture</Text>
        </View>

        {/* Daily Tip */}
        <View className="px-6 py-4">
          <View className="bg-primary/10 rounded-xl p-4 border border-primary/20">
            <Text className="text-xs font-semibold text-primary uppercase tracking-wide">
              💡 Daily Tip
            </Text>
            <Text className="text-sm text-foreground mt-2 leading-relaxed">{dailyTip}</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-6 py-4">
          <Text className="text-lg font-semibold text-foreground mb-4">Quick Access</Text>

          <QuickActionCard
            title="New Prompt"
            subtitle="Build a custom prompt"
            icon="✨"
            onPress={() => router.push("./(tabs)/prompt-builder")}
          />

          <QuickActionCard
            title="Genre Stacks"
            subtitle="Pre-built templates"
            icon="🎵"
            onPress={() => router.push("./(tabs)/genre-stacks")}
          />

          <QuickActionCard
            title="Master Playbook"
            subtitle="Full reference guide"
            icon="📖"
            onPress={() => router.push("./(tabs)/playbook")}
          />

          <QuickActionCard
            title="Settings & More"
            subtitle="App configuration"
            icon="⚙️"
            onPress={() => router.push("./(tabs)/settings")}
          />
        </View>

        {/* Info Section */}
        <View className="px-6 py-4 pb-8">
          <View className="bg-surface rounded-xl p-4 border border-border">
            <Text className="text-sm font-semibold text-foreground">About This App</Text>
            <Text className="text-xs text-muted mt-2 leading-relaxed">
              This app implements the 2026 Suno V5.5 Master Playbook, helping you craft
              deterministic, commercial-grade prompts for sample-based hip-hop production.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

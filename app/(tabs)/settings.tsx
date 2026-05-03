import { ScrollView, Text, View, Pressable, TouchableOpacity } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const [darkMode, setDarkMode] = useState(colorScheme === "dark");
  const [dailyTips, setDailyTips] = useState(true);

  const SettingRow = ({
    title,
    subtitle,
    value,
    onToggle,
  }: {
    title: string;
    subtitle?: string;
    value: boolean;
    onToggle: () => void;
  }) => (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
    >
      <View className="bg-surface border border-border rounded-lg p-4 mb-3 flex-row items-center justify-between">
        <View className="flex-1">
          <Text className="text-foreground font-semibold">{title}</Text>
          {subtitle && <Text className="text-xs text-muted mt-1">{subtitle}</Text>}
        </View>
        <View
          className={`w-12 h-7 rounded-full ${
            value ? "bg-primary" : "bg-border"
          } flex items-center justify-end pr-1`}
        >
          <View className="w-6 h-6 bg-background rounded-full" />
        </View>
      </View>
    </Pressable>
  );

  const InfoSection = ({ title, content }: { title: string; content: string }) => (
    <View className="bg-surface border border-border rounded-lg p-4 mb-4">
      <Text className="text-sm font-semibold text-foreground mb-2">{title}</Text>
      <Text className="text-xs text-muted leading-relaxed">{content}</Text>
    </View>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        {/* Header */}
        <View className="bg-gradient-to-b from-primary/10 to-transparent px-6 pt-6 pb-4">
          <Text className="text-2xl font-bold text-foreground">Settings</Text>
          <Text className="text-sm text-muted mt-1">Customize your experience</Text>
        </View>

        {/* Preferences */}
        <View className="px-6 py-4">
          <Text className="text-lg font-semibold text-foreground mb-4">Preferences</Text>

          <SettingRow
            title="Dark Mode"
            subtitle="Use dark theme"
            value={darkMode}
            onToggle={() => setDarkMode(!darkMode)}
          />

          <SettingRow
            title="Daily Tips"
            subtitle="Show tips on home screen"
            value={dailyTips}
            onToggle={() => setDailyTips(!dailyTips)}
          />
        </View>

        {/* About */}
        <View className="px-6 py-4">
          <Text className="text-lg font-semibold text-foreground mb-4">About</Text>

          <InfoSection
            title="Suno Prompt Engineer"
            content="Version 1.0.0 - 2026 Edition"
          />

          <InfoSection
            title="Master Playbook"
            content="This app implements the comprehensive Suno V5.5 Master Playbook, synthesizing perspectives from practitioners, skeptics, and editors to provide commercial-grade prompt engineering guidance."
          />

          <InfoSection
            title="Key Features"
            content="• Multi-step prompt builder with real-time preview
• Pre-built genre stacks for common aesthetics
• Complete meta-tags reference guide
• Expert panel perspectives
• Searchable playbook documentation"
          />

          <InfoSection
            title="Developed with"
            content="React Native • Expo • TypeScript • NativeWind (Tailwind CSS)"
          />
        </View>

        {/* Links */}
        <View className="px-6 py-4 pb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">Resources</Text>

          <TouchableOpacity className="bg-surface border border-border rounded-lg p-4 mb-3">
            <Text className="text-foreground font-semibold">Visit Suno Website</Text>
            <Text className="text-xs text-muted mt-1">https://suno.ai</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-surface border border-border rounded-lg p-4 mb-3">
            <Text className="text-foreground font-semibold">Read Full Playbook</Text>
            <Text className="text-xs text-muted mt-1">Access complete documentation</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-surface border border-border rounded-lg p-4">
            <Text className="text-foreground font-semibold">Send Feedback</Text>
            <Text className="text-xs text-muted mt-1">Help us improve the app</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

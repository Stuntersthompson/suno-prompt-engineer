import { ScrollView, Text, View, TextInput, Pressable } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { MASTER_PLAYBOOK_SECTIONS } from "@/constants/playbook-data";

const SECTIONS = [
  { id: "architecture", title: "Architecture", icon: "🏗️" },
  { id: "promptFormula", title: "Prompt Formula", icon: "📝" },
  { id: "hybridProtocol", title: "Hybrid Protocol", icon: "🎛️" },
  { id: "recursiveAuditing", title: "Recursive Auditing", icon: "🔄" },
];

export default function PlaybookScreen() {
  const colors = useColors();
  const [selectedSection, setSelectedSection] = useState<keyof typeof MASTER_PLAYBOOK_SECTIONS>(
    "architecture"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const section = MASTER_PLAYBOOK_SECTIONS[selectedSection];

  const highlightSearchTerms = (text: string) => {
    if (!searchQuery) return text;

    const regex = new RegExp(`(${searchQuery})`, "gi");
    return text.replace(regex, "**$1**");
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        {/* Header */}
        <View className="bg-gradient-to-b from-primary/10 to-transparent px-6 pt-6 pb-4">
          <Text className="text-2xl font-bold text-foreground">Master Playbook</Text>
          <Text className="text-sm text-muted mt-1">2026 Edition Reference</Text>
        </View>

        {/* Search */}
        <View className="px-6 py-4">
          <TextInput
            placeholder="Search playbook..."
            placeholderTextColor={colors.muted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
          />
        </View>

        {/* Section Tabs */}
        <View className="px-6 py-2 flex-row overflow-x-auto gap-2">
          {SECTIONS.map((sec) => (
            <Pressable
              key={sec.id}
              onPress={() => setSelectedSection(sec.id as keyof typeof MASTER_PLAYBOOK_SECTIONS)}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
            >
              <View
                className={`px-4 py-2 rounded-full ${
                  selectedSection === sec.id
                    ? "bg-primary"
                    : "bg-surface border border-border"
                }`}
              >
                <Text
                  className={`text-sm font-semibold ${
                    selectedSection === sec.id ? "text-background" : "text-foreground"
                  }`}
                >
                  {sec.icon} {sec.title}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Content */}
        <View className="px-6 py-4 pb-8">
          <Text className="text-2xl font-bold text-foreground mb-4">{section.title}</Text>

          <View className="bg-surface border border-border rounded-lg p-4">
            <Text className="text-sm text-foreground leading-relaxed">{section.content}</Text>
          </View>

          {/* Info Box */}
          <View className="bg-primary/10 rounded-lg p-4 mt-6 border border-primary/20">
            <Text className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">
              📚 Full Documentation
            </Text>
            <Text className="text-sm text-foreground leading-relaxed">
              This playbook synthesizes the perspectives of practitioners, skeptics, and editors to
              provide commercial-grade audio engineering guidance for Suno V5.5.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

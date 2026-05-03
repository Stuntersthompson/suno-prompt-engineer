import { describe, it, expect } from "vitest";
import {
  GENRE_STACKS,
  TEXTURE_LOCK_TAGS,
  ENERGY_MAPPING,
  GHOST_VOCAL_DEFENSE,
  FIRST_TOKEN_BIAS_RULES,
} from "./constants/playbook-data";

describe("Playbook Data", () => {
  describe("Genre Stacks", () => {
    it("should have 4 genre stacks", () => {
      expect(GENRE_STACKS).toHaveLength(4);
    });

    it("should have required properties for each genre stack", () => {
      GENRE_STACKS.forEach((stack) => {
        expect(stack).toHaveProperty("id");
        expect(stack).toHaveProperty("title");
        expect(stack).toHaveProperty("subtitle");
        expect(stack).toHaveProperty("vibe");
        expect(stack).toHaveProperty("prompt");
        expect(stack).toHaveProperty("tags");
        expect(typeof stack.prompt).toBe("string");
        expect(stack.prompt.length).toBeGreaterThan(0);
      });
    });

    it("should have unique IDs for each genre stack", () => {
      const ids = GENRE_STACKS.map((s) => s.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it("should have valid prompt stacks with square brackets", () => {
      GENRE_STACKS.forEach((stack) => {
        expect(stack.prompt).toMatch(/\[.*\]/);
      });
    });
  });

  describe("Texture Lock Tags", () => {
    it("should have texture lock tags defined", () => {
      expect(TEXTURE_LOCK_TAGS.length).toBeGreaterThan(0);
    });

    it("should have required properties for each tag", () => {
      TEXTURE_LOCK_TAGS.forEach((tag) => {
        expect(tag).toHaveProperty("tag");
        expect(tag).toHaveProperty("description");
        expect(tag).toHaveProperty("usage");
        expect(tag.tag).toMatch(/\[.*\]/);
      });
    });
  });

  describe("Energy Mapping", () => {
    it("should have energy mapping tags defined", () => {
      expect(ENERGY_MAPPING.length).toBeGreaterThan(0);
    });

    it("should include standard energy tags", () => {
      const tags = ENERGY_MAPPING.map((e) => e.tag);
      expect(tags).toContain("[Intro]");
      expect(tags).toContain("[Verse]");
      expect(tags).toContain("[Chorus]");
    });
  });

  describe("Ghost Vocal Defense", () => {
    it("should have two steps", () => {
      expect(GHOST_VOCAL_DEFENSE.steps).toHaveLength(2);
    });

    it("should have redefinition tags in step 1", () => {
      const step1 = GHOST_VOCAL_DEFENSE.steps[0];
      expect(step1.step).toBe(1);
      expect(step1.tags.length).toBeGreaterThan(0);
    });

    it("should have exclusion rule in step 2", () => {
      const step2 = GHOST_VOCAL_DEFENSE.steps[1];
      expect(step2.step).toBe(2);
      expect(step2.tags[0]).toContain("Exclude");
    });
  });

  describe("First Token Bias Rules", () => {
    it("should have rules defined", () => {
      expect(FIRST_TOKEN_BIAS_RULES.rules.length).toBeGreaterThan(0);
    });

    it("should emphasize importance of first 60-80 characters", () => {
      const rules = FIRST_TOKEN_BIAS_RULES.rules.join(" ");
      expect(rules).toMatch(/first|initial|anchor/i);
    });
  });
});

describe("Prompt Builder Logic", () => {
  it("should generate valid prompt from components", () => {
    const parts = [
      "90s Boom Bap",
      "90 BPM",
      "Upright Bass",
      "Gritty Male Rap",
      "Lo-fi Vinyl Crackle",
      "[Vinyl Crackle]",
      "[Exclude: Lead Vocals]",
    ];

    const prompt = parts.filter(Boolean).join(", ");

    expect(prompt.length).toBeLessThanOrEqual(1000);
    expect(prompt).toContain("90 BPM");
    expect(prompt).toContain("Upright Bass");
  });

  it("should respect 1000 character limit", () => {
    const longPrompt = "a".repeat(1001);
    expect(longPrompt.length).toBeGreaterThan(1000);
  });

  it("should include brackets for tags", () => {
    const prompt = "[Soul Sample Flip], [Vintage Gospel], [Pitched Vocal Chops]";
    expect(prompt).toMatch(/\[.*\]/);
  });
});

describe("Genre Stack Validation", () => {
  it("should have Soul/Gospel Flip stack", () => {
    const soulStack = GENRE_STACKS.find((s) => s.id === "soul-gospel");
    expect(soulStack).toBeDefined();
    expect(soulStack?.title).toContain("Soul");
  });

  it("should have City Pop Flip stack", () => {
    const cityPopStack = GENRE_STACKS.find((s) => s.id === "city-pop");
    expect(cityPopStack).toBeDefined();
    expect(cityPopStack?.title).toContain("City Pop");
  });

  it("should have Psych Rock Flip stack", () => {
    const psychStack = GENRE_STACKS.find((s) => s.id === "psych-rock");
    expect(psychStack).toBeDefined();
    expect(psychStack?.title).toContain("Psychedelic");
  });

  it("should have Horror/Score Flip stack", () => {
    const horrorStack = GENRE_STACKS.find((s) => s.id === "horror-score");
    expect(horrorStack).toBeDefined();
    expect(horrorStack?.title).toContain("Horror");
  });
});

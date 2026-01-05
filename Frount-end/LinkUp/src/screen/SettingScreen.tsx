// SettingsScreen.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ThemeOption, useTheme } from "../theme/ThemeProvider";


const themes: ThemeOption[] = ["light", "dark", "system"];

export default function SettingsScreen() {
  const { preference, setPreference, applied } = useTheme();

  return (
    <View
      style={[
        styles.container,
        applied === "dark" ? styles.darkBg : styles.lightBg,
      ]}
    >
      <Text
        style={[
          styles.title,
          applied === "dark" ? styles.darkText : styles.lightText,
        ]}
      >
        Theme Settings
      </Text>

      {themes.map((theme) => (
        <TouchableOpacity
          key={theme}
          style={[
            styles.option,
            preference === theme
              ? applied === "dark"
                ? styles.selectedDark
                : styles.selectedLight
              : null,
          ]}
          onPress={() => setPreference(theme)}
        >
          <Text
            style={[
              styles.optionText,
              applied === "dark" ? styles.darkText : styles.lightText,
            ]}
          >
            {theme.toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-start",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  option: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  optionText: {
    fontSize: 18,
  },
  // light mode styles
  lightBg: {
    backgroundColor: "#fff",
  },
  lightText: {
    color: "#000",
  },
  selectedLight: {
    backgroundColor: "#e5e5e5",
    borderColor: "#000",
  },
  // dark mode styles
  darkBg: {
    backgroundColor: "#121212",
  },
  darkText: {
    color: "#fff",
  },
  selectedDark: {
    backgroundColor: "#333",
    borderColor: "#fff",
  },
});

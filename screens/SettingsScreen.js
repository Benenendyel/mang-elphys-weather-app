import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  Switch,
} from "react-native";

// utils
import { useTheme } from "../utils/theme";

export default function SettingsScreen() {
  const { theme, isDark, setIsDark } = useTheme();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.upperSide}>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ABOUT</Text>
          <View style={styles.card}>
            <View style={styles.appInfo}>
              <Image
                source={require("../assets/Images/webIcon.png")}
                style={styles.appIcon}
              />
              <View style={styles.appText}>
                <Text style={styles.appName}>Mang Elphy's Weather</Text>
                <Text style={styles.appVersion}>Version 1.0.0</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <Text style={styles.appDesc}>
              A simple and elegant weather app built with React Native and
              OpenWeatherMap. Designed to give you a not so accurate, real-time
              weather information with a clean and matcha aesthetic.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>APPEARANCE</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Dark Mode</Text>
              <Switch
                value={isDark}
                onValueChange={setIsDark}
                trackColor={{ false: "#E8E0D4", true: "#5D6D3E" }}
                thumbColor={isDark ? "#F5F0E8" : "#9B8B7A"}
              />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomSide}>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>YOUR FORECASTER</Text>
          <View style={styles.elphyCard}>
            <View style={styles.elphyCircle}>
              <Image
                source={require("../assets/Images/mangElphy.png")}
                style={styles.elphyImage}
              />
            </View>
            <View style={styles.elphyText}>
              <Text style={styles.elphyName}>Mang Elphy</Text>
              <Text style={styles.elphyDesc}>
                Your friendly weather companion. Always here to keep you
                informed!
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 20,
  },

  upperSide: {
    flex: 1,
  },

  section: {
    gap: 8,
    marginBottom: 20,
  },

  sectionLabel: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    fontWeight: "600",
    color: "#9B8B7A",
    letterSpacing: 1,
  },

  card: {
    backgroundColor: "#F5F0E8",
    borderRadius: 8,
    padding: 20,
    gap: 12,
  },

  appInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  appIcon: {
    width: 48,
    height: 48,
    resizeMode: "contain",
  },

  appText: {
    gap: 2,
  },

  appName: {
    fontSize: 18,
    fontFamily: "Playfair-Bold",
    color: "#4B3621",
  },

  appVersion: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    color: "#9B8B7A",
  },

  appDesc: {
    fontSize: 13,
    fontFamily: "Inter-Dynamic",
    color: "#4B3621",
    lineHeight: 20,
  },

  divider: {
    height: 1,
    backgroundColor: "#E8E0D4",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rowLabel: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    color: "#4B3621",
  },

  elphyCard: {
    backgroundColor: "#F5F0E8",
    borderRadius: 8,
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },

  elphyCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E8E0D4",
    justifyContent: "center",
    alignItems: "center",
    overflow: "visible",
  },

  elphyImage: {
    width: 90,
    height: 90,
    resizeMode: "contain",
    marginTop: 11,
  },

  elphyText: {
    flex: 1,
    gap: 4,
  },

  elphyName: {
    fontSize: 18,
    fontFamily: "Playfair-Bold",
    color: "#4B3621",
  },

  elphyDesc: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    color: "#9B8B7A",
    lineHeight: 20,
  },

  footer: {
    textAlign: "center",
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    color: "#9B8B7A",
    marginBottom: 20,
  },
});

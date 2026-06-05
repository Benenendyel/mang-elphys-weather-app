import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";

// utils
import { useTheme } from "../utils/theme";

export default function bottomNavBar({ currentScreen, setCurrentScreen }) {
  const { theme, isDark } = useTheme();

  const tabs = [
    { name: "Home", icon: require("../assets/Images/sun.png") },
    { name: "Outlook", icon: require("../assets/Images/calendar.png") },
    { name: "Saved", icon: require("../assets/Images/bookmark.png") },
    { name: "Settings", icon: require("../assets/Images/gears.png") },
  ];

  return (
    <View
      style={[
        styles.navigationBarContainer,
        { backgroundColor: theme.bottomNav },
      ]}
    >
      {tabs.map((tab) => {
        const isActive = currentScreen === tab.name;
        return (
          <TouchableOpacity
            key={tab.name}
            style={[
              styles.navButton,
              isActive && { backgroundColor: "#3d4c20", borderRadius: 8 },
            ]}
            activeOpacity={0.7}
            onPress={() => setCurrentScreen(tab.name)}
          >
            <Image
              style={[
                styles.navButtonIcon,
                {
                  tintColor: isActive
                    ? "#fff"
                    : isDark
                      ? theme.text
                      : "#4B3621",
                },
              ]}
              source={tab.icon}
            />
            <Text
              style={[
                styles.buttonText,
                { color: isActive ? "#fff" : isDark ? theme.text : "#4B3621" },
              ]}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  navigationBarContainer: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "nowrap",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 20,
    zIndex: 10,
  },
  navButton: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  navButtonIcon: {
    width: 20,
    height: 20,
  },
  buttonText: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    fontWeight: "600",
  },
});

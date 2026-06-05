import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import { useState } from "react";

// utils
import apiFetch from "../utils/api";
import { useTheme } from "../utils/theme";

export default function topNavBar({ currentLocation, onSearch, weather }) {
  const { theme } = useTheme();

  const [searching, setSearching] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleSearchInput = (text) => {
    setSearchText(text);
    if (text.length > 2) {
      apiFetch.searchCities(text).then((data) => setSuggestions(data));
    } else {
      setSuggestions([]);
    }
  };

  return (
    <View
      style={[
        styles.navigationBarContainer,
        { backgroundColor: theme.background },
      ]}
    >
      <View style={styles.leftSideNavigation}>
        <Image
          source={require("../assets/Images/locationIcon.png")}
          style={styles.burgerIcon}
        />
        {searching ? (
          <View style={{ flex: 1 }}>
            <TextInput
              style={[
                styles.searchInput,
                { color: theme.primary, borderBottomColor: theme.primary },
              ]}
              placeholder="Search city..."
              placeholderTextColor={theme.subtext}
              value={searchText}
              onChangeText={handleSearchInput}
              autoFocus
              onBlur={() => {
                setTimeout(() => {
                  setSearching(false);
                  setSearchText("");
                  setSuggestions([]);
                }, 500);
              }}
            />
            <View style={styles.suggestionContainer}>
              {suggestions.map((city, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => {
                    onSearch(`${city.name},${city.country}`);
                    setSuggestions([]);
                    setSearching(false);
                    setSearchText("");
                  }}
                  activeOpacity={0.9}
                >
                  <Text
                    style={[
                      styles.suggestionText,
                      {
                        backgroundColor: theme.card,
                        color: theme.text,
                        borderBottomColor: theme.border,
                      },
                    ]}
                  >
                    {city.name}
                    {city.state ? `, ${city.state}` : ""}, {city.country}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <Text style={[styles.placeWeatherName, { color: theme.primaryDark }]}>
            {weather
              ? `${weather.name.toUpperCase()}, ${weather.sys.country}`
              : currentLocation.toUpperCase()}
          </Text>
        )}
      </View>
      <TouchableOpacity onPress={() => setSearching(!searching)}>
        <Image
          source={require("../assets/Images/searchIcon.png")}
          style={styles.searchIcon}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navigationBarContainer: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "nowrap",
    justifyContent: "space-between",

    paddingVertical: 20,
    paddingHorizontal: 20,
    position: "relative",
    zIndex: 10,
  },

  leftSideNavigation: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  placeWeatherName: {
    fontSize: 18,
    fontFamily: "Playfair-Bold",
    overflow: "hidden",
  },

  burgerIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },

  searchIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },

  searchInput: {
    flex: 1,
    paddingVertical: 0,
    borderBottomWidth: 1,
    outlineStyle: "none",
    fontSize: 18,
    zIndex: 10,
  },

  suggestionContainer: {
    width: "100%",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    paddingTop: 30,
    overflow: "hidden",

    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },

  suggestionText: {
    paddingVertical: 10,
    paddingHorizontal: 10,

    fontFamily: "Inter-Dynamic",
    fontSize: 14,
    borderBottomWidth: 1,
  },
});

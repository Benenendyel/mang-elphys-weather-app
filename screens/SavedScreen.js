import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// utils
import { useTheme } from "../utils/theme";
import apiFetch from "../utils/api";

export default function SavedScreen({ onSearch, setCurrentScreen }) {
  const { theme } = useTheme();
  const [savedCities, setSavedCities] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem("savedCities").then((data) => {
      if (data) setSavedCities(JSON.parse(data));
    });
  }, []);

  const saveCities = (cities) => {
    setSavedCities(cities);
    AsyncStorage.setItem("savedCities", JSON.stringify(cities));
  };

  const addCity = (city) => {
    const label = `${city.name}${city.state ? `, ${city.state}` : ""}, ${city.country}`;
    const query = `${city.name},${city.country}`;
    if (savedCities.find((c) => c.query === query)) return;
    saveCities([...savedCities, { label, query }]);
    setSearchText("");
    setSuggestions([]);
    setSearching(false);
  };

  const removeCity = (query) => {
    saveCities(savedCities.filter((c) => c.query !== query));
  };

  const handleSearchInput = (text) => {
    setSearchText(text);
    if (text.length > 2) {
      apiFetch.searchCities(text).then((data) => setSuggestions(data));
    } else {
      setSuggestions([]);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.headerLabel, { color: theme.subtext }]}>
          LOCATIONS
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.addButton,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
        onPress={() => setSearching(!searching)}
      >
        <Text style={[styles.addText, { color: theme.primary }]}>
          Click to Add City
        </Text>
      </TouchableOpacity>

      {searching && (
        <View style={[styles.searchBox, { backgroundColor: theme.card }]}>
          <TextInput
            style={[
              styles.searchInput,
              { color: theme.text, borderBottomColor: theme.primary },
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
          {suggestions.map((city, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.suggestionRow,
                { borderBottomColor: theme.border },
              ]}
              onPress={() => addCity(city)}
              onTouchStart={() => addCity(city)}
            >
              <Text style={[styles.suggestionText, { color: theme.text }]}>
                {city.name}
                {city.state ? `, ${city.state}` : ""}, {city.country}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <View style={styles.cityList}>
        {savedCities.length === 0 ? (
          <View style={styles.emptyState}>
            <Image
              source={require("../assets/Images/manyElphyEmpty.png")}
              style={styles.emptyImage}
            />
            <Text style={[styles.emptyText, { color: theme.subtext }]}>
              Jeez! Why is it empty here?{"\n"}
            </Text>
          </View>
        ) : (
          savedCities.map((city, index) => (
            <View
              key={index}
              style={[
                styles.cityRow,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <TouchableOpacity
                style={styles.cityInfo}
                onPress={() => {
                  onSearch(city.query);
                  setCurrentScreen("Home");
                }}
              >
                <Image
                  source={require("../assets/Images/locationIcon.png")}
                  style={[styles.cityIcon, { tintColor: theme.primary }]}
                />
                <Text style={[styles.cityName, { color: theme.text }]}>
                  {city.label}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeCity(city.query)}>
                <Text style={[styles.removeBtn, { color: theme.subtext }]}>
                  ✕
                </Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    gap: 4,
  },

  headerLabel: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    fontWeight: "600",
    color: "#9B8B7A",
    letterSpacing: 1,
  },

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 16,
    borderRadius: 8,
    marginTop: 12,
    marginBottom: 12,
  },

  addText: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    fontWeight: "600",
  },

  searchBox: {
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
    gap: 4,
  },

  searchInput: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    borderBottomWidth: 1,
    outlineStyle: "none",
    paddingVertical: 8,
    marginBottom: 8,
  },

  suggestionRow: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },

  suggestionText: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
  },

  cityList: {
    gap: 10,
  },

  cityRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },

  cityInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  cityIcon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },

  cityName: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    flex: 1,
  },
  removeBtn: {
    fontSize: 16,
    paddingHorizontal: 8,
  },

  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
    gap: 16,
  },

  emptyImage: {
    width: 120,
    height: 120,
    resizeMode: "contain",
  },

  emptyText: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    textAlign: "center",
    lineHeight: 22,
  },
});

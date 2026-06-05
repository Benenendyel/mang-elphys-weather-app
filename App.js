import { StyleSheet, View, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// screens
import HomeScreen from "./screens/HomeScreen";
import OutlookScreen from "./screens/OutlookScreen";
import SavedScreen from "./screens/SavedScreen";
import SettingsScreen from "./screens/SettingsScreen";

// components
import TopNavBar from "./components/topNavbar";
import BottomNavBar from "./components/bottomNavbar";

// utils
import fontLoader from "./utils/FontLoader";
import apiFetch from "./utils/api";
import { ThemeProvider, useTheme } from "./utils/theme";

function Main() {
  const { theme } = useTheme();

  const [currentScreen, setCurrentScreen] = useState("Home");
  const [weather, setWeather] = useState(null);
  const [currentLocation, setCurrentLocation] = useState("Manila");
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);

  const loaded = fontLoader();

  useEffect(() => {
    const getWeather = () => {
      apiFetch
        .fetchWeather(currentLocation)
        .then((data) => {
          setWeather(data);
          setError(null);
        })
        .catch((err) => {
          console.log("Fetch error:", err);
          setError("City not found!");
        });
      apiFetch
        .fetchForecast(currentLocation)
        .then((data) => setForecast(data))
        .catch((err) => console.log("Forecast error:", err));
    };
    getWeather();
    const interval = setInterval(getWeather, 600000);
    return () => clearInterval(interval);
  }, [currentLocation]);

  const handleSearch = (cityName) => {
    setWeather(null);
    setForecast(null);
    apiFetch
      .fetchWeather(cityName)
      .then((data) => {
        setWeather(data);
        setCurrentLocation(cityName);
        setError(null);
      })
      .catch((err) => {
        console.log("Fetch error:", err);
        setError("City not found!");
      });
    apiFetch
      .fetchForecast(cityName)
      .then((data) => setForecast(data))
      .catch((err) => console.log("Forecast error:", err));
  };

  if (!loaded) return null;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {(currentScreen === "Home" || currentScreen === "Outlook") && (
        <TopNavBar
          currentLocation={currentLocation}
          onSearch={handleSearch}
          weather={weather}
        />
      )}
      <ScrollView
        style={[styles.content, currentScreen !== "Home" && { paddingTop: 20 }]}
      >
        {currentScreen === "Home" && (
          <HomeScreen weather={weather} error={error} forecast={forecast} />
        )}
        {currentScreen === "Outlook" && (
          <OutlookScreen forecast={forecast} weather={weather} />
        )}
        {currentScreen === "Saved" && (
          <SavedScreen
            onSearch={handleSearch}
            setCurrentScreen={setCurrentScreen}
          />
        )}
        {currentScreen === "Settings" && <SettingsScreen />}
      </ScrollView>
      <BottomNavBar
        currentScreen={currentScreen}
        setCurrentScreen={setCurrentScreen}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <Main />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 20,
  },
});

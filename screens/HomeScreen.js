import { StyleSheet, Text, View, ScrollView } from "react-native";

// utils
import { useTheme } from "../utils/theme";

// components
import WeatherCard from "../components/weatherCard";
import HourlyForecastCard from "../components/hourlyForecastCard";
import WeatherDetailsCard from "../components/weatherDetailsCard";

export default function HomeScreen({ weather, error, forecast }) {
  const { theme } = useTheme();

  if (error) return <WeatherCard condition="Error" temperature="" />;
  if (!weather) return <WeatherCard condition="Loading" temperature="" />;

  const getCondition = (main) => {
    if (main === "Clouds") return "Cloudy";
    if (main === "Clear") return "Clear";
    if (main === "Rain") return "Rainy";
    if (main === "Thunderstorm") return "Thunderstorm";
    return "Clear";
  };

  const condition = getCondition(weather.weather[0].main);

  const formatTime = (dt) => {
    const date = new Date(dt * 1000);
    const hours = date.getHours();
    const ampm = hours >= 12 ? "PM" : "AM";
    const h = hours % 12 || 12;
    return `${h}${ampm}`;
  };

  const nowUtc = Math.floor(Date.now() / 1000);
  const hourlyItems = forecast
    ? forecast.list.filter((item) => item.dt >= nowUtc).slice(0, 6)
    : [];

  return (
    <View style={styles.container}>
      <WeatherCard
        condition={condition}
        temperature={Math.round(weather.main.temp)}
      />

      <View style={styles.section}>
        <View style={styles.hourlyLabelContainer}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            Three-Hour Forecast
          </Text>
          <Text style={[styles.sectionTodayTitle, { color: theme.primary }]}>
            Today
          </Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {hourlyItems.length > 0 ? (
            hourlyItems.map((item, index) => (
              <HourlyForecastCard
                key={index}
                time={index === 0 ? "Now" : formatTime(item.dt)}
                temp={
                  index === 0
                    ? Math.round(weather.main.temp)
                    : Math.round(item.main.temp)
                }
                condition={
                  index === 0 ? weather.weather[0].main : item.weather[0].main
                }
              />
            ))
          ) : (
            <Text style={{ color: theme.subtext, fontFamily: "Inter-Dynamic" }}>
              No forecast available
            </Text>
          )}
        </ScrollView>
      </View>
      <WeatherDetailsCard weather={weather} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
    paddingBottom: 20,
  },

  section: {
    gap: 10,
  },

  hourlyLabelContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  sectionTitle: {
    fontSize: 18,
    fontFamily: "Playfair-Bold",
  },

  sectionTodayTitle: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
  },
});

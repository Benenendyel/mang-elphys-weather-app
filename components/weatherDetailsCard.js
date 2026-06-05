import { StyleSheet, View, Text, Image } from "react-native";

const getHumidityDesc = (humidity) => {
  if (humidity < 30) return "The air is quite dry right now.";
  if (humidity < 60) return "Comfortable humidity levels.";
  if (humidity < 80) return "It's feeling a bit humid.";

  return "Very humid right now.";
};

const getWindDirection = (deg) => {
  const dirs = [
    "North",
    "North-East",
    "East",
    "South-East",
    "South",
    "South-West",
    "West",
    "North-West",
  ];

  return dirs[Math.round(deg / 45) % 8];
};

const getWindDesc = (speed) => {
  if (speed < 5) return "Calm winds.";
  if (speed < 20) return "Gentle breeze.";
  if (speed < 40) return "Moderate wind.";

  return "Strong winds.";
};

const getUVLevel = (clouds, dt) => {
  const hour = new Date(dt * 1000).getHours();
  const isDaytime = hour >= 6 && hour <= 18;

  if (!isDaytime)
    return {
      level: "None",
      desc: "No UV exposure at night.",
    };
  if (clouds > 80)
    return {
      level: "Low",
      desc: "Heavy cloud cover blocking UV.",
    };
  if (clouds > 50)
    return {
      level: "Moderate",
      desc: "Partial cloud cover.",
    };
  if (clouds > 20)
    return {
      level: "High",
      desc: "Mostly clear skies.",
    };

  return { level: "Very High", desc: "Clear skies, protect your skin!" };
};

function StatCard({ icon, label, value, unit, description }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image source={icon} style={styles.cardIcon} />
        <Text style={styles.cardLabel}>{label}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.cardValue}>{value}</Text>
        {unit && <Text style={styles.cardUnit}>{unit}</Text>}
      </View>
      <Text style={styles.cardDesc}>{description}</Text>
    </View>
  );
}

export default function WeatherDetailsCard({ weather }) {
  const humidity = weather.main.humidity;
  const windSpeed = Math.round(weather.wind.speed * 3.6);
  const windDeg = weather.wind.deg;
  const clouds = weather.clouds.all;
  const uv = getUVLevel(clouds, weather.dt);

  return (
    <View style={styles.container}>
      <StatCard
        icon={require("../assets/Images/humidityIcon.png")}
        label="HUMIDITY"
        value={`${humidity}%`}
        description={getHumidityDesc(humidity)}
      />
      <StatCard
        icon={require("../assets/Images/windyIcon.png")}
        label="WIND"
        value={windSpeed}
        unit="km/h"
        description={`${getWindDesc(windSpeed)} from ${getWindDirection(windDeg)}.`}
      />
      <StatCard
        icon={require("../assets/Images/uvIcon.png")}
        label="UV INDEX"
        value={uv.level}
        description={uv.desc}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },

  card: {
    backgroundColor: "#f5f0e8",
    borderRadius: 8,
    padding: 20,
    gap: 10,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },

  cardIcon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
  },

  cardLabel: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    fontWeight: "600",
    color: "#4B3621",
    letterSpacing: 1,
  },

  valueRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
  },

  cardValue: {
    fontSize: 24,
    fontWeight: 600,
    fontFamily: "Inter-Dynamic",
    color: "#5D6D3E",
    lineHeight: 29,
  },

  cardUnit: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    color: "#5D6D3E",
    paddingBottom: 4,
  },

  cardDesc: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    color: "#4B3621",
  },
});

import { StyleSheet, View, Text, Image } from "react-native";

export default function HourlyForecastCard({ time, temp, condition }) {
  const icons = {
    Rain: require("../assets/Images/rainyIcon.png"),
    Clouds: require("../assets/Images/cloudIcon.png"),
    Clear: require("../assets/Images/sunIcon.png"),
    Thunderstorm: require("../assets/Images/thunderIcon.png"),
  };

  return (
    <View style={styles.card}>
      <Text style={styles.time}>{time}</Text>
      <Image source={icons[condition] ?? icons["Clear"]} style={styles.icon} />
      <Text style={styles.temp}>{temp}°</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f5f0e8",
    borderRadius: 8,
    paddingVertical: 16,
    width: 78,
    alignItems: "center",
    marginRight: 10,
    gap: 6,
  },
  time: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    fontWeight: 600,
    color: "#5D6D3E",
  },
  icon: {
    width: 21,
    height: 21,
    resizeMode: "contain",
  },
  temp: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    color: "#5D6D3E",
    fontWeight: "600",
  },
});

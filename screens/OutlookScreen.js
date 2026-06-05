import React from "react";
import { StyleSheet, View, Text, Image, ScrollView } from "react-native";

// utils
import { useTheme } from "../utils/theme";

const getConditionIcon = (main) => {
  const icons = {
    Rain: require("../assets/Images/rainyIcon.png"),
    Clouds: require("../assets/Images/cloudIcon.png"),
    Clear: require("../assets/Images/sunIcon.png"),
    Thunderstorm: require("../assets/Images/thunderIcon.png"),
  };

  return icons[main] ?? icons["Clear"];
};

const formatTime = (unixTime, timezoneOffset) => {
  const date = new Date((unixTime + timezoneOffset) * 1000);
  const hours = date.getUTCHours();
  const ampm = hours >= 12 ? "PM" : "AM";
  const h = hours % 12 || 12;
  const mins = date.getUTCMinutes().toString().padStart(2, "0");

  return `${h}:${mins} ${ampm}`;
};

export default function OutlookScreen({ forecast, weather }) {
  const { theme } = useTheme();

  if (!forecast || !weather)
    return <Text style={{ color: theme.text }}>Loading...</Text>;

  const grouped = {};
  forecast.list.forEach((item) => {
    const day = item.dt_txt.split(" ")[0];
    if (!grouped[day]) grouped[day] = [];
    grouped[day].push(item);
  });

  const days = Object.entries(grouped).map(([date, items]) => {
    const temps = items.map((i) => i.main.temp);
    const high = Math.round(Math.max(...temps));
    const low = Math.round(Math.min(...temps));
    const condition = items[Math.floor(items.length / 2)].weather[0].main;

    return { date, high, low, condition };
  });

  const avgHigh = Math.round(
    days.reduce((sum, d) => sum + d.high, 0) / days.length,
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View
        style={[
          styles.header,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.headerLabel, { color: theme.subtext }]}>
          EXTENDED FORECAST
        </Text>
        <Text style={[styles.headerTitle, { color: theme.primary }]}>
          5-Day{"\n"}Outlook
        </Text>
        <Text style={[styles.headerDesc, { color: theme.text }]}>
          Your upcoming weather forecast for the next 5 days.
        </Text>
        <View style={styles.avgHighContainer}>
          <Text style={[styles.avgHighTemp, { color: theme.primary }]}>
            {avgHigh}°
          </Text>
          <Text style={[styles.avgHighLabel, { color: theme.text }]}>
            Average High
          </Text>
        </View>
      </View>

      <View style={styles.dayList}>
        {days.map((day, index) => (
          <View
            key={index}
            style={[
              styles.dayRow,
              index === 0 && styles.dayRowFirst,
              { borderTopColor: theme.border },
            ]}
          >
            <View style={styles.dayInfo}>
              <Text style={[styles.dayName, { color: theme.text }]}>
                {new Date(day.date + "T00:00:00").toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </Text>
              {index === 0 && (
                <Text style={[styles.todayTag, { color: theme.primary }]}>
                  Today
                </Text>
              )}
            </View>
            <Image
              source={getConditionIcon(day.condition)}
              style={styles.dayIcon}
            />
            <Text style={[styles.dayHigh, { color: theme.primary }]}>
              {day.high}°
            </Text>
            <Text style={[styles.dayLow, { color: theme.subtext }]}>
              / {day.low}°
            </Text>
          </View>
        ))}
      </View>

      <View style={[styles.sunCard, { backgroundColor: theme.sunCard }]}>
        <Image
          source={require("../assets/Images/sunIcon.png")}
          style={[styles.sunIcon, { tintColor: theme.cardAlt }]}
        />
        <Text style={[styles.sunTitle, { color: theme.cardAlt }]}>
          Sun Cycles
        </Text>
        <View style={styles.sunRow}>
          <View>
            <Text style={[styles.sunLabel, { color: theme.cardAlt }]}>
              Sunrise
            </Text>
            <Text style={[styles.sunTime, { color: theme.cardAlt }]}>
              {formatTime(weather.sys.sunrise, weather.timezone)}
            </Text>
          </View>
          <View>
            <Text style={[styles.sunLabel, { color: theme.cardAlt }]}>
              Sunset
            </Text>
            <Text style={[styles.sunTime, { color: theme.cardAlt }]}>
              {formatTime(weather.sys.sunset, weather.timezone)}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingBottom: 20 },
  header: {
    paddingVertical: 24,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderRadius: 16,
    gap: 8,
  },

  headerLabel: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    fontWeight: "600",
    letterSpacing: 1,
  },

  headerTitle: {
    fontSize: 48,
    fontFamily: "Playfair-Bold",
    lineHeight: 52,
  },

  headerDesc: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    marginTop: 4,
  },

  avgHighContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginTop: 8,
  },

  avgHighTemp: {
    fontSize: 48,
    fontFamily: "Inter-Dynamic",
    lineHeight: 52,
  },

  avgHighLabel: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
    paddingBottom: 8,
  },

  dayList: {
    marginTop: 20,
    gap: 0,
  },

  dayRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderTopWidth: 1,
    gap: 12,
  },

  dayRowFirst: {
    borderTopWidth: 0,
  },

  dayInfo: {
    flex: 1,
    gap: 2,
  },

  dayName: {
    fontSize: 14,
    fontFamily: "Inter-Dynamic",
  },

  todayTag: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
  },

  dayIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },

  dayHigh: {
    fontSize: 16,
    fontFamily: "Inter-Dynamic",
    width: 40,
    textAlign: "right",
  },

  dayLow: {
    fontSize: 12,
    fontFamily: "Inter-Dynamic",
    width: 40,
  },

  sunCard: {
    borderRadius: 8,
    padding: 20,
    marginTop: 24,
    marginBottom: 20,
    gap: 12,

    position: "relative",
    overflow: "hidden",
  },

  sunIcon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
    tintColor: "#4B3621",
  },

  sunTitle: {
    fontSize: 18,
    fontFamily: "Playfair-Bold",
    color: "#4B3621",
  },

  sunRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },

  sunLabel: {
    fontSize: 10,
    fontFamily: "Inter-Dynamic",
    color: "#4B3621",
    letterSpacing: 1,
  },

  sunTime: {
    fontSize: 22,
    fontFamily: "Inter-Dynamic",
    color: "#4B3621",
  },
});

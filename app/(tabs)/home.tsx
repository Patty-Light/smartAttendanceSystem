import { StyleSheet, Text, View, Dimensions, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { FontAwesome5, FontAwesome } from '@expo/vector-icons';
import { VictoryPie } from "victory-native";


const chartData = [{
  x: "present",
  y: 80
}]

const { width } = Dimensions.get("window")
const { height } = Dimensions.get("window")

const home = () => {

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour <= 11) {
      return ("Good Morning");
    } else if (hour <= 16) {
      return "Good Afternoon";
    } else if (hour <= 19) {
      return "Good Night";
    } else {
      return "Good Night";
    }
  }

  return (
    <ScrollView>
      <View style={{ backgroundColor: "#1E40AF", height: height * 0.2, padding: 20, gap: 15 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <TouchableOpacity>
            <FontAwesome name="list" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity>
            <FontAwesome5 name="bell" size={24} color="white" />
          </TouchableOpacity>
        </View>
        <View>
          <Text style={styles.subtitle}>{getGreeting()}</Text>
          <Text style={styles.title}>Student Name</Text>
          <View style={{ flexDirection: "row", gap: 15 }}>
            <Text style={styles.subtitle}> ID: st5366464</Text>
            <Text style={styles.subtitle}>Mobile App Development</Text>
          </View>
        </View>
      </View>

      <View style={{ padding: 20 }}>
        <View style={styles.container}>
          <Text>Attendances Overview</Text>
          <View >
            <VictoryPie
              data={chartData}
              innerRadius={60}
              animate={{ duration: 800 }}
            />
          </View>
        </View>

      </View>
    </ScrollView>
  )
}

export default home

const styles = StyleSheet.create({
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#d8dadd",
  },
  container: {
    width: width * 0.8,
    height: height * 0.35,
    borderColor: "#0F172A",
    alignItems: "center",
    padding: 35,
    gap: 18,
    // iOS Shadow
    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,

    // Android Shadow
    elevation: 8,
  },
})
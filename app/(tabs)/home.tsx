import { StyleSheet, Text, View, Dimensions, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import React from 'react'
import { FontAwesome5, FontAwesome, Entypo } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
import Attendance from '@/components/Attendance';


const linkData = [
  {
    id: 1,
    icon: "check-square-o",
    title: "Attendance",
  },
  {
    id: 2,
    icon: "calendar",
    title: "Timetable",
  },
  {
    id: 3,
    icon: "bell",
    title: "Announcements",
  },
  {
    id: 4,
    icon: "user",
    title: "Profile",
  },
]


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
      return "Good Evening";
    } else {
      return "Good Night";
    }
  }

  const renderItem = ({ item }: { item: typeof linkData[0] }) => {
    return (
      <TouchableOpacity style={{ justifyContent: "center", alignItems: "center", backgroundColor: "#5b7ef1", padding : 15, width : width * 0.38, borderRadius: 10 }}>
        <FontAwesome name={item.icon as React.ComponentProps<typeof FontAwesome>["name"]} size={24} color="white" />
        <Text style={{color: "white"}}>{item.title}</Text>
      </TouchableOpacity>
    )
  }



  return (
    <View style={{flex: 1}}>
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
      <ScrollView contentContainerStyle={{ padding: 20, alignItems: "center", gap: 15 }}>
        {/* <View > */}
        

          <View style={styles.container}>
            <Text>Attendances Overview</Text>
            <View style={styles.chart}>
              <Entypo name="pie-chart" size={100} color="#14B8A6" />
              <Text>Overall Attendances</Text>
              <View style={styles.TextView}><Text style={styles.text1}>Good</Text></View>
            </View>
            <View style={styles.chart}>
              <View>
                <Text>Present</Text>
                <Text style={styles.text1}>68</Text>
              </View>
              <View>
                <Text>Late</Text>
                <Text style={styles.text2}>6</Text>
              </View>
              <View>
                <Text>Absent</Text>
                <Text style={styles.text2}>10</Text>
              </View>
            </View>
          </View>

          <LinearGradient
            colors={["#E6F0FA", "#1E40AF"]}
            start={{ x: 0, y: 0 }}   // Top-left
            end={{ x: 1, y: 1 }}
            style={styles.container2}>
            <View style={styles.chart}>
              <View style={styles.textBlock}>
                <Text>Today's Class</Text>
                <Text>9.00 AM - 12.00 PM</Text>
              </View>
              <FontAwesome5 name="bookmark" size={24} color="white" />
            </View>
            <View style={styles.textBlock}>
              <Text>Mobile App Development</Text>
              <Text>Mr Samuel</Text>
            </View>
          </LinearGradient>

          <View style={styles.container3}>
            <Text>Quick Link</Text>
            <FlatList
              data={linkData}
              renderItem={renderItem}
              showsHorizontalScrollIndicator={false}
              horizontal
              scrollEventThrottle={16}
              bounces={false}
              contentContainerStyle={{
                padding: 20,
                gap: 15,
              }}
            />
          </View>

         <View>
          <Attendance/>
         </View>

        {/* </View> */}
      </ScrollView>
    </View>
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
    width: width * 0.9,
    height: height * 0.35,
    borderColor: "#0F172A",
    padding: 25,
    gap: 18,
    // iOS Shadow
    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,

    // Android Shadow
    elevation: 6,
  },
  chart: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  TextView: {
    padding: 10,
    backgroundColor: "#41dcca48"
  },
  text1: {
    color: "#079281",
    fontSize: 16,
    textAlign: "center",
  },
  text2: {
    color: "#EF4444",
    fontSize: 16,
    textAlign: "center",
  },
  container2: {
    width: width * 0.9,
    height: height * 0.2,
    // borderColor: "#0F172A",
    padding: 25,
    borderRadius: 20,
    gap: 18,
    // iOS Shadow
    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,

    // Android Shadow
    elevation: 6,
  },
  textBlock: {
    gap: 8,
  },
  container3: {
    width: width * 0.9,
    gap: 18,
  },
})
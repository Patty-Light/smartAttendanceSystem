import { StyleSheet, Text, View, TouchableOpacity, Dimensions, ScrollView } from 'react-native'
import React from 'react'
import { AntDesign, Feather, MaterialCommunityIcons } from '@expo/vector-icons';


const info = [
  {
    id: 1,
    title: "StudentID",
    subtitle: "HDHD234",
    time: "9:00 AM, tomorrow.",
    icon: "alarm-bell",
    date: "Today, 2:00PM",
  },
  {
    id: 2,
    title: "Email",
    subtitle: "hhfbfh@gmail.com",
    time: "Monday, 25th May.",
    icon: "alarm-bell",
    date: "Yesterday, 4:15 PM",
  },
  {
    id: 3,
    title: "Phone number",
    subtitle: "+2349034146778",
    time: "Thursday, 23th May.",
    icon: "alarm-bell",
    date: "",
  },
  {
    id: 4,
    title: "Course",
    subtitle: "Mobile App development",
    time: "Friday, 20th May.",
    icon: "alarm-bell",
    date: "",
  },
  {
    id: 5,
    title: "Date joined",
    subtitle: " 19 Jan, 2026",
    time: "Monday, 1st April.",
    icon: "alarm-bell",
    date: "",
  },
  {
    id: 6,
    title: "RFID Card ID",
    subtitle: "A4D75D97",
    time: "Tuesday, 26th April.",
    icon: "alarm-bell",
    date: "",
  },
]

const { width } = Dimensions.get("window")

const notification = () => {
  return (
    <View style={{ gap: 10, flex: 1, backgroundColor: "#1E40AF", }}>

      <View style={{ height: width * 0.25, justifyContent: "center" }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, height: width * 0.3, paddingTop: 35 }}>
          <TouchableOpacity>
            <AntDesign name="left-circle" size={24} color="white" />
          </TouchableOpacity>
          <Text style={{ color: "white" }}>My Profile</Text>
          <TouchableOpacity>
            <Feather name="edit-3" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ backgroundColor: "#ebeaea", height: width * 1.35, borderRadius: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderTopLeftRadius: 20, borderTopRightRadius: 20, backgroundColor: "#fff", height: width * 0.13, padding: 15 }}>
          <TouchableOpacity>
            <Text>All</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>General</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>Classes</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text>Events</Text>
          </TouchableOpacity>
        </View>
        <View style={{ gap: 10, padding: 15, }}>
          {
            info.map((item) => (
              <View key={item.id} style={styles.container}>
                <View style={{ backgroundColor: "#5b7ef1", padding: 10, height: width * 0.1, borderRadius: 10 }}>
                  <MaterialCommunityIcons name={item.icon as React.ComponentProps<typeof MaterialCommunityIcons>["name"]} size={40} color="#fff" />
                </View>
                <View style={{ gap: 10 }}>
                  <Text>{item.title}</Text>
                  <Text>{item.subtitle}</Text>
                  <Text>{item.time}</Text>
                  <Text>{item.date}</Text>
                </View>
              </View>
            ))
          }
        </View>
      </ScrollView>

    </View>
  )
}

export default notification

const styles = StyleSheet.create({
  container: {
    borderRadius: 30,
    borderColor: "#0F172A",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    padding: 25,
    backgroundColor: "#fff",
    // iOS Shadow
    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3,

    // Android Shadow
    elevation: 4,
  },
})
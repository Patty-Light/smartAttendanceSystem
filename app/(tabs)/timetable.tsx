import { StyleSheet, Text, View, TouchableOpacity, Dimensions, ScrollView } from 'react-native'
import React from 'react'
import { AntDesign, FontAwesome } from '@expo/vector-icons';
import { Calendar } from "react-native-calendars";




const classList = [
  {
    id: 1,
    course: "Mobile App Development",
    LName: "Mr Samuel",
    time: "9:00 AM - 12:00PM",
    icon: "calendar-check-o",
    status: "Ongoing",
    desk: "Desk 4"
  },
  {
    id: 2,
    course: "UI/UX Design",
    LName: "Mr John",
    time: "12:00 PM - 3:00PM",
    icon: "calendar-check-o",
    status: "Upcoming",
    desk: "Desk 2"
  },
  {
    id: 3,
    course: "Full Stack Development",
    LName: "Mrs Sarah",
    time: "3:00 PM - 6:00PM",
    icon: "calendar-check-o",
    status: "Upcoming",
    desk: "Desk 6"
  },
]

const { width } = Dimensions.get("window")

const timetable = () => {
  return (
    <View style={{ gap: 10, flex: 1, backgroundColor: "#1E40AF" ,  }}>
      <View style={{ height: width * 0.25, justifyContent: "center", borderBottomLeftRadius: 20, borderBottomRightRadius: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, height: width * 0.3, paddingTop: 35 }}>
          <TouchableOpacity>
            <AntDesign name="left-circle" size={24} color="white" />
          </TouchableOpacity>
          <Text style={{ color: "white" }}>My Profile</Text>
          <View></View>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ backgroundColor: "#ebeaea", borderTopLeftRadius: 20,borderTopRightRadius: 20, padding: 20 }}>
        <View style={{ backgroundColor: "#fff" }}>
          <Calendar
            theme={{
              backgroundColor: "#F8FAFC",
              calendarBackground: "#FFFFFF",

              selectedDayBackgroundColor: "#2563EB",
              selectedDayTextColor: "#FFFFFF",

              todayTextColor: "#2563EB",

              arrowColor: "#2563EB",
              monthTextColor: "#111827",

              textDayFontWeight: "600",
              textMonthFontWeight: "bold",
              textDayHeaderFontWeight: "600",
            }}
          />
        </View>

        {
          classList.map((item) => (
            <View style={{ backgroundColor: "blue", padding: 20, flexDirection: 'row', alignItems: "center", gap: 25, marginVertical: 15, borderRadius: 20 }} key={item.id}>
              <View style={{ width: width * 0.01, height: width * 0.26, backgroundColor: "green", borderRadius: 20 }}></View>
              <View style={{ width: width * 0.8, padding: 15 }}>
                <View style={styles.TextContainer4}>

                  <View>
                    <Text style={styles.text}>{item.time}</Text>
                    <Text style={[styles.text, {fontSize: 24}]}>{item.course}</Text>
                  </View>
                  <View style={{padding: 20, backgroundColor: "green"}}>
                    <Text style={styles.text}>{item.status}</Text>
                  </View>

                </View>

                <View style={styles.TextContainer4}>

                  <View>
                    <Text style={styles.text}>{item.LName}</Text>
                    <Text style={styles.text}>{item.desk}</Text>
                  </View>
                  <FontAwesome name={item.icon as React.ComponentProps<typeof FontAwesome>["name"]} size={24} color="#fff" />

                </View>
              </View>
            </View>
          ))
        }

      </ScrollView>
    </View>
  )
}

export default timetable

const styles = StyleSheet.create({
  TextContainer4: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 10
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#d8dadd",
    lineHeight: 33,
  },
})
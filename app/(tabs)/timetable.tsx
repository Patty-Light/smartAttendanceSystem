import { StyleSheet, Text, View, TouchableOpacity, Dimensions, ScrollView } from 'react-native'
import React from 'react'
import { AntDesign, } from '@expo/vector-icons';
import { Calendar } from "react-native-calendars";


const { width } = Dimensions.get("window")

const timetable = () => {
  return (
    <View style={{ gap: 10, flex: 1, backgroundColor: "#1E40AF", }}>
      <View style={{ height: width * 0.25, justifyContent: "center" }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, height: width * 0.3, paddingTop: 35 }}>
          <TouchableOpacity>
            <AntDesign name="left-circle" size={24} color="white" />
          </TouchableOpacity>
          <Text style={{ color: "white" }}>My Profile</Text>
          <View></View>
        </View>
      </View>
      <ScrollView contentContainerStyle={{ backgroundColor: "#ebeaea", height: width * 1.35, borderRadius: 20 }}>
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
      </ScrollView>
    </View>
  )
}

export default timetable

const styles = StyleSheet.create({})
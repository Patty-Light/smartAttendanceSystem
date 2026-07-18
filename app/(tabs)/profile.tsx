import { StyleSheet, Text, View, TouchableOpacity, Dimensions, ScrollView, Image } from 'react-native'
import React from 'react'
import {  AntDesign, Feather  } from '@expo/vector-icons';
import img from "@/assets/images/ONB2.jpg"


const Pinfo = [
  {
    id: 1,
    key: "StudentID",
    value: "HDHD234"
  },
  {
    id: 2,
    key: "Email",
    value: "hhfbfh@gmail.com"
  },
  {
    id: 3,
    key: "Phone number",
    value: "+2349034146778"
  },
  {
    id: 4,
    key: "Course",
    value: "Mobile App development"
  },
  {
    id: 5,
    key: "Date joined",
    value: " 19 Jan, 2026"
  },
  {
    id: 6,
    key: "RFID Card ID",
    value: "A4D75D97"
  },
]

const { width } = Dimensions.get("window")
// const { height } = Dimensions.get("window")

const profile = () => {
  return (
    <View style={{ gap: 15, flex: 1 }}>

      <View style={{ backgroundColor: "#1E40AF", height: width * 0.30, justifyContent: "center" }}>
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

      <ScrollView contentContainerStyle={{ padding: 20, gap: 15 }}>
        <View style={styles.container}>
          <Image source={img} style={styles.profileImg} />
          <Text>Student Name</Text>
          <View style={styles.TextView}>
            <Text>STUDENT</Text>
          </View>
        </View>

        <View style={{borderWidth: 0.5}}>
          {
            Pinfo.map((item) => (
              <View key={item.id} style={styles.detail}>
                <Text>{item.key}</Text>
                <Text>{item.value}</Text>
              </View>
            ))
          }
        </View>
      </ScrollView>

    </View>
  )
}

export default profile

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
    // height: width * 1,
    alignItems: "center",
    // justifyContent: "center",
    // borderColor: "#0f172ae1",
    // padding: 15,zZZ
    borderRadius: 20,
    gap: 10,
    // backgroundColor: "red",
    paddingVertical: 10

  },
  profileImg: {
    width: width * 0.5,
    height: width * 0.45,
    borderRadius: 30,
  },
  TextView: {
    padding: 10,
    backgroundColor: "#41dcca48"
  },
  detail: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 0.5,
  },
})
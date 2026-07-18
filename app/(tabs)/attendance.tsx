import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native'
import React from 'react'
import { AntDesign, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Calendar } from "react-native-calendars";


const { width } = Dimensions.get("window")

const attendance = () => {
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <Calendar />
    </View>
  )
}

export default attendance

const styles = StyleSheet.create({})
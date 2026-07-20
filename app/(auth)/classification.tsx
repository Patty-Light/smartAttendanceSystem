import { StyleSheet, Text, View, StatusBar, TouchableOpacity, Dimensions } from 'react-native'
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
// import { re } from '@/services/auth';


const { width } = Dimensions.get("window")
const { height } = Dimensions.get("window")

const classification = () => {
  return (
    <SafeAreaView style={{ backgroundColor: "#fff", flex: 1, gap: 25, padding: 40 }}>
      <StatusBar barStyle="default" />
      <View
        style={{ padding: 8 }}
      >
        <Text style={styles.title}>Choose Your Role</Text>
        <Text style={styles.subtitle}>Select how you want to continue</Text>
      </View>
      <View style={{ gap: 30 }}>
        <TouchableOpacity style={styles.container} onPress={() =>
          router.push({
            pathname: "/login",
            params: { role: "student" },
          })
        }>
          <View>
            <MaterialCommunityIcons name="account-school" size={95} color="blue" />
          </View>
          <View style={{ gap: 10 }}>
            <Text style={[styles.idText, { fontSize: 18, color: "#090909e9", }]}>I am a Student</Text>
            <Text style={styles.idText}>Access you courses and view your attendances</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.container} onPress={() =>
          router.push({
            pathname: "/register",
            params: { role: "lecturer" },
          })
        }>
          <View >
            <FontAwesome5 name="chalkboard-teacher" size={90} color="blue" />
          </View>
          <View style={{ gap: 10 }}>
            <Text style={[styles.idText, { fontSize: 18, color: "#090909e9", }]}>I am a Lecturer</Text>
            <Text style={styles.idText}>Manage Classes</Text>
          </View>
        </TouchableOpacity>
        <View style={{ flexDirection: "row", justifyContent: "flex-end", }}>
          <TouchableOpacity onPress={() =>
          router.push({
            pathname: "/adminLogin",
            params: { role: "admin" },
          })
        }>
            <Text style={{ fontSize: 12, color: "blue", textDecorationLine: "underline", letterSpacing: 1.5, fontWeight: "bold" }}>Admin</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default classification

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    // textAlign: "center",
    color: "#090909e9",
  },
  subtitle: {
    fontSize: 15,
    fontWeight: "bold",
    // textAlign: "center",
    color: "#25383ccf",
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
  image: {
    width: width * 0.35,
    borderWidth: 2,
    alignItems: "center",
    height: height * 0.12,
  },
  idText: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    color: "#25383ccf",
    lineHeight: 20,

  },
})
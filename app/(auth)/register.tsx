import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions, TextInput, StatusBar, Image, Alert } from 'react-native'
import { Ionicons, Feather } from '@expo/vector-icons'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import img from "@/assets/images/webcapz-logo-1.png"
import Checkbox from 'expo-checkbox';
import { router } from 'expo-router'
import { registerUser } from '@/services/auth'


const { width } = Dimensions.get("window")


const register = () => {
  const [firstname, setfirstname] = useState('')
  const [lastname, setlastname] = useState('')
  const [phoneno, setphoneno] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  const [compassword, setcompassword] = useState('')
  const [showpassword, setshowpassword] = useState(false)
  const [showcompassword, setshowcompassword] = useState(false)
  const [checked, setChecked] = useState(false);

  const handleRegister = async () => {
    try {
      await registerUser({
        firstName: firstname,
        lastName: lastname,
        email,
        password,
        phoneNo: phoneno,
        role: "student",
      });

      Alert.alert("Success", "Account created successfully.");
      router.replace("/login");
    } catch (err: any) {
      Alert.alert("Registration Failed", err.message);
    }
  };


  return (
    <SafeAreaView style={{ padding: 20, }}>
      <StatusBar barStyle="default" />
      <ScrollView contentContainerStyle={{ gap: 20 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: "center", padding: 5 }}>
          <Image source={img} resizeMode='contain' style={{ width: 200, height: 80 }} />
        </View>
        <View>
          <Text style={styles.title}>Create an account</Text>
          <Text style={styles.subtitle}>Sign up to get started </Text>
        </View>

        <View style={styles.nameContainer}>
          <View>
            <Text style={styles.subtitle}> First Name</Text>
            <View style={styles.inputContainer1}>
              <Ionicons name="person-outline" size={20} color={!firstname ? "#94A3B8" : "#1A56DB"} />
              <TextInput
                value={firstname}
                onChangeText={setfirstname}
                placeholder="First-Name" keyboardType="default" style={{ width: width * 0.37 }} />
            </View>
          </View>
          <View >
            <Text style={styles.subtitle}> Last Name</Text>
            <View style={styles.inputContainer1}>
              <Ionicons name="person-outline" size={20} color={!lastname ? "#94A3B8" : "#1A56DB"} />
              <TextInput
                value={lastname}
                onChangeText={setlastname}
                placeholder="Last-Name" style={{ width: width * 0.37 }} />
            </View>
          </View>
        </View>

        <View>
          <Text style={styles.subtitle}> Phone Number</Text>
          <View style={styles.inputContainer1}>
            <Feather name="phone-call" size={20} color={!phoneno ? "#94A3B8" : "#1A56DB"} />
            <TextInput
              value={phoneno}
              onChangeText={setphoneno}
              placeholder="090......." keyboardType="phone-pad" style={styles.textInput} />
          </View>
        </View>

        <View>
          <Text style={styles.subtitle}> Email Address</Text>
          <View style={styles.inputContainer1}>
            <Ionicons name="mail-outline" size={20} color={!email ? "#94A3B8" : "#1A56DB"} />
            <TextInput
              value={email}
              onChangeText={setemail}
              placeholder="E-mail" keyboardType="email-address" style={styles.textInput}
              autoCapitalize='none' />
          </View>

        </View>
        <View>
          <Text style={styles.subtitle}>Password</Text>
          <View style={styles.inputContainer1}>
            <Ionicons name="lock-closed-outline" size={20} color={!password ? "#94A3B8" : "#1A56DB"} />
            <View style={styles.inputContainer11}>
              <TextInput
                value={password}
                onChangeText={setpassword}
                placeholder="Password"
                secureTextEntry={!showpassword}
                style={{ width: width * 0.74 }}
              />
              <TouchableOpacity onPress={() => setshowpassword(!showpassword)}>
                <Ionicons name={showpassword ? "eye" : "eye-off"} size={20} color={!password ? "#94A3B8" : "#1A56DB"} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View >
          <Text style={styles.subtitle}>Confirm Password</Text>
          <View style={styles.inputContainer1}>
            <Ionicons name="lock-closed-outline" size={20} color={!compassword ? "#94A3B8" : "#1A56DB"} />
            <View style={styles.inputContainer11}>
              <TextInput
                value={compassword}
                onChangeText={setcompassword}
                placeholder="Confirm Password"
                secureTextEntry={!showcompassword}
                style={{ width: width * 0.74 }}
              />
              <TouchableOpacity onPress={() => setshowcompassword(!showcompassword)}>
                <Ionicons name={showcompassword ? "eye" : "eye-off"} size={20} color={!compassword ? "#94A3B8" : "#1A56DB"} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

          <View style={{ alignItems: "center", flexDirection: "row", gap: 5, }}>
            <Checkbox
              value={checked}
              onValueChange={setChecked}
              color={checked ? "#1A56DB" : undefined} />
            <TouchableOpacity>
              <Text style={{ color: "#1A56DB", fontSize: 12 }}>Argreement and Policy</Text>
            </TouchableOpacity>
          </View>

          


        <TouchableOpacity style={styles.button} onPress={() => router.replace("/home")}>
          <Text style={[styles.text1, { color: "#fff" }]}>Sign Up</Text>
        </TouchableOpacity>

        {/* <View style={styles.continueCon}>
          <View style={styles.line}></View><Text>Already have an account</Text>
          <View style={styles.line}></View>
        </View> */}

        <View style={{  alignItems: "center", flexDirection: "row" , justifyContent: 'center' }}>
          <Text>Already have an account ? </Text>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text style={{ color: "#1A56DB", fontSize: 15 }}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default register

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    // textAlign: "center",
    color: "#0F172A",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "bold",
    // textAlign: "center",
    color: "#475569",
    marginBottom: 6,
  },
  text1: {
    fontSize: 16,
    color: "#475569",
  },
  nameContainer: {
    flexDirection: "row",
    gap: 10,
    // padding: 5,
  },
  inputContainer1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 0.5,
    padding: 5,
    borderRadius: 20,
    marginTop: 10,
    // paddingHorizontal: 15,
    // backgroundColor: 'red',
  },
  inputContainer11: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: width * 0.80,
    justifyContent: "space-between",
    // backgroundColor: "red",
  },
  textInput: {
    // backgroundColor: "blue",
    width: width * 0.80,
  },
  button: {
    borderRadius: 20,
    backgroundColor: "#1A56DB",
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  continueCon: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    justifyContent: "space-between",
    // marginBottom: 15,
  },
  line: {
    width: width * 0.3,
    borderWidth: 1,
    backgroundColor: "#E2E8F0"
  },
  continueB: {
    borderRadius: 25,
    backgroundColor: "#1A56DB",
    padding: 15,
    alignItems: "center",
    justifyContent: "center",
    width: width * 0.4,
  },
})
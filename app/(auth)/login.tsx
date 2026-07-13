import { StyleSheet, Text, View, StatusBar, Image, TouchableOpacity, Dimensions, TextInput } from 'react-native'
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import img from "@/assets/images/webcapz-logo-1.png";
import { Ionicons } from '@expo/vector-icons';



const { width } = Dimensions.get("window")
const { height } = Dimensions.get("window")

const login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowpassword] = useState(false);

  return (
    <SafeAreaView style={{ backgroundColor: "#fff", flex: 1, padding: 20 }}>
      <StatusBar barStyle="default" />
      <View style={{ gap: 20, }}>
        <Image source={img} resizeMode='contain' style={{ width: 200, height: 80 }} />
        <View style={{marginBottom: 10}}>
          <Text style={styles.title}>Choose Your Role</Text>
          <Text style={styles.subtitle}>Select how you want to continue</Text>
        </View>

        <View style={styles.emailContainer}>
          <Text style={styles.text1}> Email Address</Text>
          <View style={styles.inputContainer1}>
            <Ionicons name="mail-outline" size={20} color='#800000' />
            <TextInput placeholder="E-mail"
              autoCapitalize='none'
              keyboardType="email-address"
              style={{ width: width * 0.80, }}
              value={email}
              onChangeText={setEmail} />
          </View>
        </View>

        <View style={styles.passwordContainer}>
          <Text style={styles.text1}>Password</Text>
          <View style={styles.inputContainer1}>
            <Ionicons name="lock-closed-outline" size={20} color='#800000' />
            <View style={styles.inputContainer11}>
              <TextInput placeholder="Password"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword} />
              <TouchableOpacity onPress={() => { setShowpassword(!showPassword) }}>
                <Ionicons name={(showPassword) ? "eye" : "eye-off"} size={20} color='#800000' />
              </TouchableOpacity>
            </View>
          </View>
        </View>

      </View>
    </SafeAreaView>
  )
}

export default login

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: "bold",
    // textAlign: "center",
    color: "#090909e9",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "bold",
    // textAlign: "center",
    color: "#25383ccf",
    marginBottom: 6,
  },
  text1: {
    fontSize: 18,
  },
  emailContainer: {
    // marginBottom: 15,
  },

  passwordContainer: {
    // marginBottom: 35,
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
})
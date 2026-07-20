import { StyleSheet, Text, View, StatusBar, Image, TouchableOpacity, Dimensions, TextInput , Alert} from 'react-native'
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import img from "@/assets/images/webcapz-logo-1.png";
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { signIn } from '@/services/auth';



const { width } = Dimensions.get("window")
// const { height } = Dimensions.get("window")

const {role} = useLocalSearchParams<{
  role: "student" | "lecturer";
}>();

const login = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowpassword] = useState(false);

  const handleLogin = async () => {
  try {
    const { profile } = await signIn(
      email,
      password,
      role as "student" | "lecturer"
    );

    if (profile.role === "student") {
      router.replace("/(tabs)/home");
    }

    if (profile.role === "teacher") {
      router.replace("/(tabs)/home");
    }
  } catch (err: any) {
    Alert.alert("Login Failed", err.message);
  }
};

  return (
    <SafeAreaView style={{ backgroundColor: "#fff", flex: 1, padding: 20 }}>
      <StatusBar barStyle="default" />
      <View style={{ gap: 20, }}>
        <View style={{ alignItems: "center", padding: 5 }}>
          <Image source={img} resizeMode='contain' style={{ width: 200, height: 80 }} />
        </View>
        <View style={{ marginBottom: 10 }}>
          <Text style={styles.title}>Choose Your Role</Text>
          <Text style={styles.subtitle}>Select how you want to continue</Text>
        </View>

        <View >
          <Text style={styles.text1}> Email Address</Text>
          <View style={styles.inputContainer1}>
            <Ionicons name="mail-outline" size={20} color={!email ? "#94A3B8" : "#1A56DB"} />
            <TextInput placeholder="E-mail"
              autoCapitalize='none'
              keyboardType="email-address"
              style={{ width: width * 0.80, }}
              value={email}
              onChangeText={setEmail} />
          </View>
        </View>

        <View style={{ marginBottom: 10 }}>
          <Text style={styles.text1}>Password</Text>
          <View style={styles.inputContainer1}>
            <Ionicons name="lock-closed-outline" size={20} color={!password ? "#94A3B8" : "#1A56DB"} />
            <View style={styles.inputContainer11}>
              <TextInput placeholder="Password"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword} />
              <TouchableOpacity onPress={() => { setShowpassword(!showPassword) }}>
                <Ionicons name={(showPassword) ? "eye" : "eye-off"} size={20} color={!password ? "#94A3B8" : "#1A56DB"} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={{ alignItems: "flex-end" }}>
          <TouchableOpacity>
            <Text style={{ color: "#1A56DB" }}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => router.push("/attendance")}>
          <Text style={[styles.text1, { color: "#fff" }]}>Login</Text>
        </TouchableOpacity>

        <View style={styles.continueCon}>
          <View style={styles.line}></View>
          <Text style={{ color: "#64748B" }}>Or continue with</Text>
          <View style={styles.line}></View>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <TouchableOpacity style={styles.continueB}>
            <Text style={[styles.text1, { color: "#fff" }]}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.continueB}>
            <Text style={[styles.text1, { color: "#fff" }]}>Facebook</Text>
          </TouchableOpacity>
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
    marginBottom: 30,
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
import { StyleSheet, Text, View, StatusBar, Dimensions, TextInput, TouchableOpacity, Image } from 'react-native'
import React, { useState } from 'react'
import { Ionicons } from '@expo/vector-icons'
import { SafeAreaView } from 'react-native-safe-area-context'
import img from "@/assets/images/webcapz-logo-1.png"


const { width } = Dimensions.get("window")

const adminLogin = () => {

    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowpassword] = useState(false);

    return (
        <SafeAreaView style={{ backgroundColor: "#fff", flex: 1, padding: 20 }}>
            <StatusBar barStyle="default" />
            <View style={{ gap: 20, }}>
                <View style={{ alignItems: "center", padding: 5 }}>
                    <Image source={img} resizeMode='contain' style={{ width: 200, height: 80 }} />
                </View>
                <View style={{ marginBottom: 10 }}>
                    <Text style={styles.title}>Admin Portal</Text>
                    <Text style={styles.subtitle}>Sign in to manage users, devices, and RFID attendance records.</Text>
                </View>

                <View >
                    <Text style={styles.text1}> User Name</Text>
                    <View style={styles.inputContainer1}>
                        <Ionicons name="person" size={20} color={!userName ? "#94A3B8" : "#1A56DB"} />
                        <TextInput placeholder="User Name"
                            autoCorrect={false}
                            style={{ width: width * 0.80, }}
                            value={userName}
                            onChangeText={setUserName} />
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

                <TouchableOpacity style={styles.button}>
                    <Text style={[styles.text1, { color: "#fff" }]}>Submit</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}

export default adminLogin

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
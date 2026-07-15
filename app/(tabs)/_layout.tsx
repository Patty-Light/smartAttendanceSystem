import { Tabs } from "expo-router";
import { Ionicons, FontAwesome, FontAwesome5 } from "@expo/vector-icons";
import { Dimensions, TouchableOpacity, View } from "react-native";
import { StatusBar } from "react-native";

const { height } = Dimensions.get("window")

export default function TabsLayout() {
    return (
            <Tabs screenOptions={{
                tabBarStyle: {
                    height: height * 0.11,
                    paddingTop: 15,
                },
            }}>

                <Tabs.Screen name="home" options={{
                    title: "Home",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="home" size={size} color={color} />
                    ),
                    headerShown: false,

                }} />
                <Tabs.Screen name="attendance" options={{
                    title: "Attendances",
                    tabBarIcon: ({ color }) => (
                        <FontAwesome name="check-square-o" size={24} color={color} />
                    ),
                    headerShown: false,
                }} />
                <Tabs.Screen name="timetable" options={{
                    title: "Time Table",
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome name="calendar-check-o" size={size} color={color} />
                    ),
                    headerShown: false,
                }} />
                <Tabs.Screen name="notification" options={{
                    title: "Notification",
                    tabBarIcon: ({ color, size }) => (
                        <FontAwesome5 name="bell" size={size} color={color} />
                    ),
                    headerShown: false,
                }} />
                <Tabs.Screen name="profile" options={{
                    title: "ME",
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="person-outline" size={24} color={color} />
                    ),
                    headerShown: false
                }} />
            </Tabs>
    );
}

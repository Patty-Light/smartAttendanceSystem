import { StyleSheet, Text, TouchableOpacity, View, FlatList, Dimensions } from 'react-native'
import React from 'react'



const AttendanceData = [
    {
        id: 1,
        date: "19th May 2026",
        time: "10:02 AM",
        status: "Present",
    },
    {
        id: 2,
        date: "16th May 2026",
        time: "10:05",
        status: "Late",
    },
]

const { width } = Dimensions.get("window")

const Attendance = () => {

    // const renderItemAttend = ({ item }: { item: typeof AttendanceData[0] }) => {
    //     return (
    //         <View style={styles.chart}>
    //             <Text>{item.date}</Text>
    //             <Text>{item.time}</Text>
    //             <View style={styles.TextView}><Text>{item.status}</Text></View>
    //         </View>
    //     )
    // }

    return (
        <View style={styles.container}>
            <View style={styles.chart}>
                <Text>Recent Attendance</Text>
                <TouchableOpacity>
                    <Text style={styles.text}>View All</Text>
                </TouchableOpacity>
            </View>

            {
                AttendanceData.map((item) => (
                    <View key={item.id} style={styles.chart}>
                        <Text>{item.date}</Text>
                        <Text>{item.time}</Text>

                        <View style={styles.TextView}>
                            <Text>{item.status}</Text>
                        </View>
                    </View>
                ))
            }
            {/* <FlatList
                data={AttendanceData}
                renderItem={renderItemAttend}
                showsVerticalScrollIndicator={true}
                scrollEventThrottle={16}
                bounces={false}
                contentContainerStyle={{
                    padding: 20,
                    gap: 15,
                }}
            /> */}
        </View>

    )
}

export default Attendance

const styles = StyleSheet.create({
    chart: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    TextView: {
        padding: 10,
        backgroundColor: "#41dcca48",
        borderRadius: 20,
    },
    container: {
        width: width * 0.9,
        gap: 18,
    },

    text: {
        color: "#1E40AF",
        fontSize: 16,
    },
})
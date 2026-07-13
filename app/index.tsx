import { FlatList, Text, View, Image, Dimensions, StyleSheet, StatusBar, TouchableOpacity } from "react-native";
import onboard1 from "@/assets/images/ONB12.png";
import onboard2 from "@/assets/images/ONB2.jpg";
import onboard3 from "@/assets/images/ONB3.png";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRef, useState } from "react";
import { router } from "expo-router";



const { width } = Dimensions.get("window")
const { height } = Dimensions.get("window")

const slide = [
  {
    id: "1",
    title: "Smart Attendance",
    titleSub: "Made Easy",
    subtitle: "Record attendance instantly",
    subsub: "using RFID technology.",
    img: onboard1,
  },
  {
    id: "2",
    title: "Track Attendance",
    titleSub: "in Real Time",
    subtitle: "View attendance history, reports,",
    subsub: "and student's statistics any time.",
    img: onboard2,
  },
  {
    id: "3",
    title: "Built For",
    titleSub: "Smart Learning",
    subtitle: "Designed to improve classroom",
    subsub: "management at WebCapz",
    img: onboard3,
  },
]

export default function Index() {

  const [currentIndex, setCurrentIndex] = useState(0)

  const FlatListRef = useRef<FlatList>(null)

  const nextButton = () => {
    if (currentIndex < slide.length - 1) {
      setCurrentIndex(currentIndex + 1);
      FlatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true })
    } else {
      console.log("Onboarding completed");
      // router.push("/(auth)");
      router.replace("/(auth)/classification")
    }
  }

  // const PrevButton = () => {
  //   if (currentIndex > 0) {
  //     setCurrentIndex(currentIndex - 1);
  //     FlatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
  //   } else {
  //     console.log("This is the first slide")
  //   }
  // }

  const skip = ()=>{
    console.log("skip completed");
    router.replace("/(auth)/classification")
  }

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    if (index !== currentIndex) {
      setCurrentIndex(index);
    }
  }

  const renderBody = ({ item }: { item: typeof slide[0] }) => {
    return (
      <LinearGradient
        colors={["#FFFFFF", "#E6F0FA"]}
        start={{ x: 0, y: 0 }}   // Top-left
        end={{ x: 1, y: 1 }}
        style={{
          marginHorizontal: 15,
          marginVertical: 30,
          gap: 20,
          padding: 15,
        }}>
        <Image source={item.img} style={styles.ONB} resizeMode="cover" />
        <View style={{marginBottom: 10, gap:20}}>
          <View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.title}>{item.titleSub}</Text>
          </View>
          <View>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
            <Text style={styles.subtitle}>{item.subsub}</Text>
          </View>
        </View>
        {/* pagination(dot) */}
        <View style={styles.paginationContainer}>
          {slide.map((_, index) => (
            <TouchableOpacity
              key={index}
              onPress={() =>
                FlatListRef.current?.scrollToIndex({
                  index,
                  animated: true,
                })
              }
              style={[
                styles.paginationDot,
                currentIndex === index &&
                styles.paginationDotActive,
              ]}
            >
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.ButtonContainer}>
          <TouchableOpacity onPress={skip}>
            <Text style={[styles.subtitle, {color: "#1A56DB"}]}>Skip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={nextButton}>
            <Text style={[styles.subtitle, {color: "#fff"}]}>
              {
                currentIndex === 2 ? "Get Started" : "Next"
              }

            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    )
  }

  return (
    <SafeAreaView style={{ backgroundColor: "#fff", flex: 1 }}>
      <StatusBar barStyle="default" />
      <FlatList
        ref={FlatListRef}
        data={slide}
        renderItem={renderBody}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        horizontal
        onScroll={handleScroll}
        scrollEventThrottle={16}
        bounces={false}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  ONB: {
    width: width * 0.85,
    height: height * 0.45,
    borderRadius: 30,
    marginBottom: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    color: "#090909e9",
  },
  subtitle: {
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "center",
    color: "#25383ccf",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 50,
  },
  paginationDot: {
    height: 12,
    width: 32,
    borderRadius: 4,
    backgroundColor: "#A3B8CC"
  },
  paginationDotActive: {
    width: 24,
    backgroundColor: "#1A56DB"
  },
  ButtonContainer:{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  button: {
    width: width* 0.5,
    height: height* 0.05,
    borderRadius: 15,
    backgroundColor: "#1A56DB",
    justifyContent: "center",
    // iOS Shadow
    shadowColor: "#2563EB",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,

    // Android Shadow
    elevation: 8,

  },
  text: {
    color: "#0A192F"
  }
})
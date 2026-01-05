import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css";
import { Image, StyleSheet, Text, View, Dimensions } from "react-native";
import CircleShepe from "../componets/CircleShepe";
import { useEffect } from "react";
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withTiming, 
  withSequence,
  withDelay,
  Easing,
  ZoomIn,
  FadeIn
} from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useTheme } from "../theme/ThemeProvider";
import { useWebSocketPing } from "../../soket/useWebSocketPing";

type props = NativeStackNavigationProp<RootStack, "SplashScreen">;

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const navigation = useNavigation<props>();
  const { applied } = useTheme();
 useWebSocketPing(60*1000);//4 min

  // Multiple animations for modern feel
  const logoScale = useSharedValue(0.8);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const gradientMove = useSharedValue(0);

  useEffect(() => {
    // Sequence animations for better flow
    logoScale.value = withSequence(
      withTiming(1.1, { duration: 800, easing: Easing.bezier(0.25, 0.1, 0.25, 1) }),
      withTiming(1, { duration: 300 })
    );
    
    logoOpacity.value = withTiming(1, { duration: 600 });
    textOpacity.value = withDelay(1000, withTiming(1, { duration: 800 }));
    gradientMove.value = withTiming(1, { duration: 2000 });

    // const timer = setTimeout(() => {
    //   navigation.navigate("SignUpScreen");
    // }, 3000);

    // return () => clearTimeout(timer);
  }, [navigation]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  const gradientStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: gradientMove.value * -50 }],
  }));

  const logo = applied === "dark" 
    ? require("../../assets/logo-bgR.png")
    : require("../../assets/logo-bgR.png");

  return (
    <SafeAreaView style={[styles.container, applied === 'dark' ? styles.darkContainer : styles.lightContainer]}>
      <StatusBar hidden={true} />

      {/* Modern gradient background circles */}
      <Animated.View style={[styles.backgroundGradient, gradientStyle]}>
        <CircleShepe 
          width={300} 
          hight={300} 
          fillColor={applied === 'dark' ? "#1a3a2a" : "#e8f5e8"} 
          boderRedius={999} 
          top={-100} 
          left={-80} 
        />
        <CircleShepe 
          width={240} 
          hight={240} 
          fillColor={applied === 'dark' ? "#2d4a3a" : "#d4edda"} 
          boderRedius={999} 
          top={-140} 
          left={width - 160} 
        />
        <CircleShepe 
          width={200} 
          hight={200} 
          fillColor={applied === 'dark' ? "#3a5a4a" : "#c8e6c9"} 
          boderRedius={999} 
          top={height - 200} 
          left={-60} 
        />
        <CircleShepe 
          width={160} 
          hight={160} 
          fillColor={applied === 'dark' ? "#4a6a5a" : "#b8e6b8"} 
          boderRedius={999} 
          top={height - 400} 
          right={-40} 
        />
      </Animated.View>

      {/* Main content */}
      <View style={styles.content}>
        <Animated.View 
          style={[logoStyle, styles.logoContainer]}
          entering={ZoomIn.duration(1000)}
        >
          <Image
            source={logo}
            resizeMode="contain"
            style={styles.logo}
          />
        </Animated.View>

      </View>

     
      <Animated.View 
        style={[styles.bottomContainer, textStyle]}
        entering={FadeIn.delay(1200)}
      >
        <View style={styles.infoCard}>
          <Text style={[styles.companyName, styles.lightText]}>
            Powered by {process.env.EXPO_PUBLIC_APP_OWNER}
          </Text>
          <View/>
          <Text style={[styles.appVersion, applied === 'dark' ? styles.darkSubtext : styles.lightSubtext]}>
            v{process.env.EXPO_PUBLIC_APP_VERSION}
          </Text>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  lightContainer: {
    backgroundColor: '#ffffff',
  },
  darkContainer: {
    backgroundColor: '#0a0a0a',
  },
  backgroundGradient: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    marginBottom: 30,
  },
  logo: {
    width: 140,
    height: 140,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 12,
  },
  textContainer: {
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 42,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -1.5,
    marginBottom: 12,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  appSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    fontWeight: '600',
    marginBottom: 30,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
 
  bottomContainer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  infoCard: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 35,
    alignItems: 'center',
    marginBottom: 12,
  
  },
 
  
  companyName: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 11,
    fontWeight: '600',
  },
 
 
 
  
  lightText: {
    color: '#1a1a1a',
  },
  darkText: {
    color: '#ffffff',
  },
  lightSubtext: {
    color: '#666666',
  },
  darkSubtext: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
});
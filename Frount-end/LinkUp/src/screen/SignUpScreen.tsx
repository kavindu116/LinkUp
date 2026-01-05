import { Text, View, StyleSheet, KeyboardAvoidingView, Platform, StatusBar, Image, Pressable, ScrollView, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css"
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import { useTheme } from "../theme/ThemeProvider";
import { FloatingLabelInput } from "react-native-floating-label-input";
import { useState } from "react";
import { RootStack } from "../../App";

const { width, height } = Dimensions.get('window');
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from "@react-navigation/native";
import { useUserRegistration } from "../componets/userContext";
import { ValidateFristName, ValidateLasttName } from "../Util/Validation";

type SignUpProps = NativeStackNavigationProp<RootStack, "SignUpScreen">;

export default function SignUpScreen() {
  const { applied } = useTheme();
  const logo = applied === "dark" ? require("../../assets/logo-bgR.png") : require("../../assets/logo-bgR.png");
  const navigation = useNavigation<SignUpProps>();

  const { userData, setUserData } = useUserRegistration();
  const [fristName, setFristNane] = useState();
  const [lastName, setLastName] = useState();


  return (

    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardAvoidView}
    >
      <SafeAreaView style={styles.container}>
        <StatusBar hidden={true} />
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.V1}>
            <Image
              source={logo}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={[styles.text1, applied === 'dark' && styles.text1Dark]}>
              Create your account and Start the Conversation Today..!
            </Text>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <FloatingLabelInput
                label={'Enter Your First Name'}
                value={userData.frist_name}
                containerStyles={styles.input}
                customLabelStyles={{
                  colorFocused: '#87ceeb',
                  colorBlurred: '#94a3b8',
                }}
                inputStyles={{ color: applied === 'dark' ? '#fff' : '#000' }}
                darkTheme={applied === 'dark'}

                onChangeText={(text) => {
                  setUserData((previous) => ({
                    ...previous,
                    frist_name: text,
                  }));
                }}
              />
            </View>


            <View style={styles.inputContainer}>
              <FloatingLabelInput
                label={'Enter Your Last Name'}
                value={userData.lastName}
                containerStyles={styles.input}
                customLabelStyles={{
                  colorFocused: '#87ceeb',
                  colorBlurred: '#94a3b8',
                }}
                inputStyles={{ color: applied === 'dark' ? '#fff' : '#000' }}
                darkTheme={applied === 'dark'}

                onChangeText={(text) => {
                  setUserData((previous) => ({
                    ...previous,
                    lastName: text,
                  }));
                }}
              />
            </View>


          </View>

        </ScrollView>




        <Pressable style={styles.press1} onPress={() => {
          let validFristName = ValidateFristName(userData.frist_name);
          let validLastName = ValidateLasttName(userData.lastName);

          if (validFristName) {
            Toast.show({
              type: ALERT_TYPE.WARNING,
              title: "Warning!",
              textBody: validFristName,
            });
          } else if (validLastName) {
            Toast.show({
              type: ALERT_TYPE.WARNING,
              title: "Warning!",
              textBody: validLastName,
            });
          } else {
            navigation.replace("ContactScreen")
          }


        }}>
          <Text style={styles.bt1}>Next</Text>
        </Pressable>

        <View style={styles.n1}>
          <Text style={styles.n1Text}>Alredy Have An Accout In Link Up?</Text>
          <Pressable onPress={() => navigation.replace("LogInScreen")}>
            <Text style={styles.n1SignUpText}>Sign In</Text>
          </Pressable>
        </View>

      </SafeAreaView>

    </KeyboardAvoidingView>

  );
}

const styles = StyleSheet.create({

  press1: {
    justifyContent: "center",
    alignItems: "center",
    height: 65,
    width: 350,
    backgroundColor: "#87ceeb",
    marginLeft: 15,
    borderRadius: 20
  },
  keyboardAvoidView: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    paddingVertical: height * 0.02,
  },
  V1: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.04,
  },
  logo: {
    height: height * 0.12,
    width: width * 0.45,
    marginBottom: height * 0.02,
  },
  text1: {
    fontWeight: '600',
    color: '#475569',
    fontSize: width * 0.045,
    textAlign: 'center',
    lineHeight: height * 0.03,
  },
  text1Dark: {
    color: '#e2e8f0',
  },
  formContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: height * 0.03,
  },
  inputContainer: {
    width: '100%',
    marginBottom: height * 0.02,
  },
  input: {
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    height: height * 0.07,
    backgroundColor: 'transparent',
  },
  b1: {
    backgroundColor: '#87ceeb',
    borderRadius: 12,
    height: height * 0.065,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
    marginTop: height * 0.02,
  },
  b1Pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  b1Disabled: {
    opacity: 0.5,
  },
  bt1: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: width * 0.045,
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: height * 0.025,
  },
  signInText: {
    color: '#64748b',
    fontSize: width * 0.035,
  },
  signInTextDark: {
    color: '#cbd5e1',
  },
  signInLink: {
    color: '#87ceeb',
    fontWeight: '600',
    fontSize: width * 0.035,
  },
  footer: {
    width: '100%',
    marginTop: height * 0.02,
  },
  footerText: {
    color: '#64748b',
    fontSize: width * 0.03,
    textAlign: 'center',
  },
  footerTextDark: {
    color: '#94a3b8',
  },

  n1: {
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',

    width: 'auto',
    height: 50,
    marginBottom: 10
  },
  n1Text: {
    fontSize: 16,
    fontWeight: '700',
    color: '#666',
    marginBottom: 12,
    letterSpacing: 0.5,

  },
  n1SignUpText: {

    fontSize: 16,
    fontWeight: '700',
    color: '#38bdf8',
    marginBottom: 12,
    letterSpacing: 0.5,
    marginLeft: 10,
  }

});


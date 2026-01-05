import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import SplashScreen from './src/screen/SplashScreen';
import SignInScreen from './src/screen/SignUpScreen';
import SignUpScreen from './src/screen/SignUpScreen';
import HomeScreen from './src/screen/HomeScreen';
import ProfileScreen from './src/screen/ProfileScreeen';
import Settingcreen from './src/screen/SettingScreen';
import { ThemeProvider } from './src/theme/ThemeProvider';
import ContactScreen from './src/screen/ContactList';
import AvatarScreen from './src/screen/AvetarScreen';
import { UserRegistrationProvider } from './src/componets/userContext';
import { AlertNotificationRoot } from 'react-native-alert-notification';
import HomeTabs from './src/screen/HomeTabs';
import ChatScreen from './src/screen/ChatScreen';
import IndividualChatScreen from './src/screen/IndividualChat';
import { WebSocketProvider } from './soket/WebSocketProvider';
import NewChatScreen from './src/screen/NewChatScreen';
import NewContactScreen from './src/screen/NewContactScreen';
import { use, useContext } from 'react';
import { useWebSocketPing } from './soket/useWebSocketPing';
import { AuthContext, AuthProvider } from './src/componets/AuthProvider';
import SignOut from './src/screen/SignOut';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LogInScreen from './src/screen/LogInScreen';



export type RootStack = {
  SplashScreen: undefined,
  LogInScreen: undefined,
  ContactScreen: undefined,
  AvatarScreen: undefined,
  SignUpScreen: undefined,
  HomeScreen: undefined,
  ProfileScreen: undefined,
  SettingScreen: undefined,
  NewChatScreen: undefined,
  IndividualChatScreen: {
    chatId: number,
    friendName: string,
    lastSeenTime: string,
    profileImage: string,
  },
  NewContactScreen: undefined,
  SignOut: undefined,
}


const stack = createNativeStackNavigator<RootStack>();

// function WebSocketPingManager() {
//   useWebSocketPing(4000 * 60);
//   return null;
// }

function ChatApp() {
  const auth = useContext(AuthContext);
 
  return (
    <WebSocketProvider userId={auth ? Number(auth.userId) : 0}>
      <ThemeProvider>
        <UserRegistrationProvider>
          <NavigationContainer>

            <stack.Navigator screenOptions={{ animation: 'fade' }}>

              {auth?.isLoading ? (

                <stack.Screen name="SplashScreen" component={SplashScreen} options={{ headerShown: false }} />
              ) : (auth?.userId === null ? (
                <stack.Group>
                  <stack.Screen name="LogInScreen" component={LogInScreen} options={{ headerShown: false }} />
                  <stack.Screen name="SignUpScreen" component={SignUpScreen} options={{ headerShown: false }} />
                  <stack.Screen name="ContactScreen" component={ContactScreen} options={{ headerShown: false }} />
                  <stack.Screen name="AvatarScreen" component={AvatarScreen} options={{ headerShown: false }} />

                </stack.Group>
              ) : (
                <stack.Group>

                  <stack.Screen name="HomeScreen" component={HomeTabs} options={{ headerShown: false }} />
                  <stack.Screen name="ProfileScreen" component={ProfileScreen} />
                  <stack.Screen name="IndividualChatScreen" component={IndividualChatScreen} />
                  <stack.Screen name="SettingScreen" component={Settingcreen} />
                  <stack.Screen name="NewChatScreen" component={NewChatScreen} />
                  <stack.Screen name="NewContactScreen" component={NewContactScreen} />
                  <stack.Screen name="SignOut" component={SignOut} />
                </stack.Group>
              ))}
            </stack.Navigator>
          </NavigationContainer>
        </UserRegistrationProvider>
      </ThemeProvider>
    </WebSocketProvider>
  );
}

export default function App() {


  return (

    <AlertNotificationRoot>
      <AuthProvider>
        <ChatApp />
       

      </AuthProvider>
    </AlertNotificationRoot>
  );
}



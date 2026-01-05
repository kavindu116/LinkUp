import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaView } from "react-native-safe-area-context";
import ChatScreen from "./ChatScreen";
import StatusScreen from "./StatusScreen";
import CalllScreen from "./CallScreen";
import { Ionicons } from "@expo/vector-icons";

const Tabs = createBottomTabNavigator();

export default function  HomeTabs() {
    return (
        <Tabs.Navigator screenOptions={({route})=>({
            tabBarIcon:({color})=>{
                let IconName = "chatbubble-ellipses";
                if(route.name === "Chat") IconName = "chatbubble-ellipses";
                else if(route.name ==="Status") IconName ="time";
                else if(route.name === "Call") IconName ="call";
                return<Ionicons name={IconName as any} size={28} color={color}/>;
            },
            tabBarLabelStyle:{fontSize:14,fontWeight:'800'},
            tabBarActiveTintColor:"#5eead4",
            tabBarInactiveTintColor:"#9ca3af",
            tabBarStyle:{
                padding:8,
                backgroundColor:"#ffff",
                
            }
        })}>
            <Tabs.Screen name="Chat" component={ChatScreen} options={{headerShown:false}}/>
            <Tabs.Screen name="Status" component={StatusScreen} />
            <Tabs.Screen name="Call" component={CalllScreen} />
        </Tabs.Navigator>
    );
}

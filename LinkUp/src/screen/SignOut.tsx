import { use, useContext } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "../componets/AuthProvider";

export default function SignOut() {

const auth = useContext(AuthContext);

  return (
    <SafeAreaView style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <Pressable onPress={()=>{
            if(auth) auth.signOut();
        }} style={{padding:12,backgroundColor:'#25D366',borderRadius:8}}    >
            <Text style={{color:'#fff'}}>Sign Out</Text>

        </Pressable>
    </SafeAreaView>
  );
}   
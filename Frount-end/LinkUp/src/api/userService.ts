import { useContext } from "react";
import { UserRegistrationData, useUserRegistration } from "../componets/userContext";
import { AuthContext } from "../componets/AuthProvider";



const API = process.env.EXPO_PUBLIC_APP_URL + "/LinkUp"

export const createNewAccount = async (userRegistrationData: UserRegistrationData) => {
    let formData = new FormData();
    formData.append("fristName", userRegistrationData.frist_name);
    formData.append("lastName", userRegistrationData.lastName);
    formData.append("countruCode", userRegistrationData.countryCode);
    formData.append("contactNumber", userRegistrationData.contactNo);
    formData.append("profileImage", {
        uri: userRegistrationData.profileImage,
        name: "profileIamge", type: "image/png"
    } as any);

    const response = await fetch(API + "/UserRegistration", {
        method: "POST",
        body: formData,
    });

    if (response.ok) {
        const json = await response.json();
        return json;
    } else {
        return "OPPS! Account Creation Faild!"
    }


}
export const uploadProfileImage = async (userId:string,imageUri: string) => {

    

    let fromData = new FormData();
    fromData.append("userId", userId);
    fromData.append("profileImage", {
        uri: imageUri,
        name: "profile.png",
        type: "image/png"
    } as any);
    const respose = await fetch(API + "/profileController", {
        method: "POST",
        body: fromData
    });

    if (respose.ok) {
        return await respose.json();
    } else {
        console.warn("profile image uploadFaild!")
    }
}


export const logIn = async (phoneNumber: string, countryCode: string) => {
  try {
    console.log("Phone:", phoneNumber);
    console.log("Country Code:", countryCode);

    const response = await fetch(`${API}/logInController`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contactNumber: phoneNumber, countryCode:countryCode }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const json = await response.json();
    return json;
  } catch (error) {
    console.error("Login error:", error);
    return { error: "OPPS! logIn Failed!" };
  }
};



// export function createNewAccount(){
//     const{userData,setUserData} = useUserRegistration();
//     console.log (userData);
// }
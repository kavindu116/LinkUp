import { ActivityIndicator, Dimensions, FlatList, Image, Pressable, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from 'expo-image-picker';
import { useContext, useState } from "react";
import { useUserRegistration } from "../componets/userContext";
import { validateProfileImage } from "../Util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { createNewAccount } from "../api/userService";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../componets/AuthProvider";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { width, height } = Dimensions.get('window');

type AvatarProps = NativeStackNavigationProp<RootStack, "AvatarScreen">;

export default function AvatarScreen() {
    const navigation = useNavigation<AvatarProps>();
    const [loading, setLoading] = useState(false);
    const { userData, setUserData } = useUserRegistration();
    const [image, setImage] = useState<string | null>(null);


    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            setUserData((previous) => ({
                ...previous,
                profileImage: result.assets[0].uri,
            }));
        }
    }

    const avatars = [
        require("../../assets/avatar/avatear_1.png"),
        require("../../assets/avatar/avatar_2.png"),
        require("../../assets/avatar/avatar_3.png"),
        require("../../assets/avatar/avatar_4.png"),
        require("../../assets/avatar/avatar_5.png"),
        require("../../assets/avatar/avatar_6.png"),
        require("../../assets/avatar/avatar_7.png"),
        require("../../assets/avatar/avatar_8.png"),
    ];


const auth = useContext(AuthContext);


    return (
        <SafeAreaView style={styles.container}>
            <StatusBar hidden={true} />
            <View style={styles.content}>
                <View style={styles.logoContainer}>
                    <Image
                        source={require("../../assets/logo.png")}
                        style={styles.logo}
                    />
                </View>

                <View style={styles.mainContent}>
                    <Text style={styles.title}>Choose a Profile Image</Text>


                    <View style={styles.imageSection}>
                        <Pressable onPress={pickImage} style={styles.imagePicker}>
                            {image ? (
                                <Image source={{ uri: image }} style={styles.selectedImage} />
                            ) : (
                                <View style={styles.placeholder}>
                                    <Text style={styles.plusIcon}>+</Text>
                                    <Text style={styles.placeholderText}>Add Image</Text>
                                </View>
                            )}
                        </Pressable>

                        <Text style={styles.avatarTitle}>Or Select An Avatar</Text>

                        <FlatList
                            data={avatars}
                            horizontal
                            keyExtractor={(_, index) => index.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.avatarItem}
                                    onPress={() => {
                                        setImage(Image.resolveAssetSource(item).uri);
                                        setUserData((previous) => ({
                                            ...previous,
                                            profileImage: Image.resolveAssetSource(item).uri,
                                        }));

                                    }}
                                >
                                    <Image source={item} style={styles.avatarImage} />
                                </TouchableOpacity>
                            )}
                            contentContainerStyle={styles.avatarList}
                            showsHorizontalScrollIndicator={false}
                        />
                    </View>


                </View>
                <View style={styles.buttonContainer}>
                    <Pressable disabled={loading ? true : false}

                        style={styles.nextButton}
                        onPress={async () => {

                            const validProfileImage = validateProfileImage(
                                userData.profileImage ? { uri: userData.profileImage, type: "", fileSize: 0 } : null

                            );

                            if (validProfileImage) {
                                Toast.show({
                                    type: ALERT_TYPE.WARNING,
                                    title: "Warning!",
                                    textBody: validProfileImage,
                                });
                            } else {

                                try {
                                    setLoading(true);
                                    const response = await createNewAccount(userData);

                                    if (response.status) {

                                        const id = response.userId;
                                        console.log("New User ID:", id);
                                       await AsyncStorage.setItem("userId1", String(id));
                                        if(auth){
                                           
                                            await auth.signUp(String(id));
                                            //navigation.replace("HomeScreen");

                                        }
                                        

                                        
                                    } else {
                                        Toast.show({
                                            type: ALERT_TYPE.WARNING,
                                            title: "Warning!",
                                            textBody: response.message,
                                        });
                                    }
                                } catch (error) {
                                    console.log(error);
                                } finally {
                                    setLoading(false);
                                }


                            }


                        }}
                    >

                        {
                            loading ? (<ActivityIndicator size={'large'} />) : (
                                <Text style={styles.nextButtonText}>
                                    Create Account
                                </Text>
                            )

                        }


                    </Pressable>
                </View>
            </View>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: width * 0.05,
    },
    logoContainer: {
        marginTop: height * 0.02,
        marginBottom: height * 0.04,
    },
    logo: {
        height: height * 0.1,
        width: width * 0.4,
        resizeMode: 'contain',
    },
    mainContent: {
        alignItems: 'center',
        width: '100%',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 5,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#7f8c8d',
        marginBottom: height * 0.05,
        textAlign: 'center',
    },
    imageSection: {
        width: '100%',
        alignItems: 'center',
    },
    imagePicker: {
        width: width * 0.4,
        height: width * 0.4,
        borderRadius: width * 0.2,
        backgroundColor: '#ecf0f1',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: height * 0.05,
        borderWidth: 2,
        borderColor: '#bdc3c7',
        borderStyle: 'dashed',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    selectedImage: {
        width: '100%',
        height: '100%',
        borderRadius: width * 0.2,
    },
    placeholder: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    plusIcon: {
        fontSize: 36,
        color: '#3498db',
        fontWeight: '300',
        marginBottom: 5,
    },
    placeholderText: {
        fontSize: 14,
        color: '#7f8c8d',
        fontWeight: '500',
    },
    avatarTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: height * 0.03,
        textAlign: 'center',
    },
    avatarList: {
        paddingHorizontal: 10,
        paddingBottom: 20,
    },
    avatarItem: {
        marginHorizontal: 8,
        padding: 5,
        borderRadius: 50,
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 2.22,
        elevation: 3,
    },
    avatarImage: {
        width: 70,
        height: 70,
        borderRadius: 35,
    },
    buttonContainer: {
        marginBottom: height * 0.03,
    },
    nextButton: {
        backgroundColor: '#87ceeb',
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: '#2196f3',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
        width: 360,
    },

    nextButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
        letterSpacing: 0.5,
    },
});
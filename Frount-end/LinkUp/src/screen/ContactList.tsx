import { Dimensions, Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../../global.css"
import { StatusBar } from "expo-status-bar";
import AntDesign from '@expo/vector-icons/AntDesign';
import Feather from '@expo/vector-icons/Feather';
import { useState } from "react";
import CountryPicker, { Country, CountryCode, getCallingCode } from "react-native-country-picker-modal";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useUserRegistration } from "../componets/userContext";
import { ALERT_TYPE, AlertNotificationRoot, Toast } from "react-native-alert-notification";
import { ValidateContryCode, validatePhoneNumber } from "../Util/Validation";

const { width, height } = Dimensions.get('window');
type ContactProps = NativeStackNavigationProp<RootStack, "ContactScreen">;

export default function ContactScreen() {
    const [countryCode, setCountryCode] = useState<CountryCode>("LK");
    const [country, setCountry] = useState<Country | null>(null);
    const [showCountryPicker, setShowCountryPicker] = useState<boolean>(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    const navigation = useNavigation<ContactProps>();

    const isButtonDisabled = !phoneNumber.trim();

    const handleNext = () => {
        if (!isButtonDisabled) {
            navigation.replace("AvatarScreen");
        }
    };

    const { userData, setUserData } = useUserRegistration();
    const [callingCode, setCallingCode] = useState("+94");

    const [fristName,setFristName] = useState();
    const [lastName,setLastName] = useState();
    const [phoneNo, setPhoneNo] = useState("");

    return (
        <SafeAreaView style={styles.safeArea}>

            <StatusBar style="dark" />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {/* Header Section */}
                    <View style={styles.header}>
                        <Image
                            source={require("../../assets/logo-bgR.png")}
                            style={styles.logo}
                        />
                        <Text style={styles.title}>Connect with Friends</Text>
                        <Text style={styles.subtitle}>Enter your phone number to get started</Text>
                    </View>

                    {/* Description Section */}
                    <View style={styles.descriptionContainer}>
                        <Feather name="shield" size={20} color="#4CAF50" />
                        <Text style={styles.descriptionText}>
                            Your contacts stay private and secure. We only use them to help you connect with friends.
                        </Text>
                    </View>

                    {/* Phone Input Section */}
                    <View style={styles.phoneSection}>
                        <Text style={styles.sectionLabel}>PHONE NUMBER</Text>


                        <View style={[styles.countryPickerContent, styles.countryPickerButton]}>
                            <CountryPicker
                                visible={showCountryPicker}
                                withFilter
                                withFlag
                                withCountryNameButton
                                withCallingCode
                                withEmoji
                                countryCode={countryCode}
                                onSelect={(item) => {
                                    setCountry(item);
                                    setCountryCode(item.cca2 as CountryCode);
                                    setShowCountryPicker(false);

                                }}
                                onClose={() => setShowCountryPicker(false)}
                                containerButtonStyle={styles.countryPickerContainer}
                            />
                            <AntDesign name="caret-down" size={12} color="#666" />
                        </View>





                        <View style={[
                            styles.phoneInputContainer,
                            isFocused && styles.inputFocused
                        ]}>
                            <View style={styles.countryCodeDisplay}>
                                <TextInput style={styles.countryCodeDisplayText}
                                    value={country ? `+${country.callingCode}` : callingCode}
                                    editable={false}
                                    onChangeText={(text) => {
                                        setCallingCode(text);
                                    }}
                                />


                            </View>
                            <TextInput
                                style={styles.phoneInput}
                                inputMode="tel"
                                placeholder="Enter your phone number"
                                placeholderTextColor="#999"
                                value={phoneNo}
                                onChangeText={(text) => {
                                    setPhoneNo(text);
                                }}
                                keyboardType="phone-pad"
                                returnKeyType="done"
                                onFocus={() => setIsFocused(true)}
                                onBlur={() => setIsFocused(false)}
                                maxLength={15}


                            />
                            {phoneNumber ? (
                                <TouchableOpacity
                                    style={styles.clearButton}
                                    onPress={() => setPhoneNumber("")}
                                >
                                    <AntDesign name="close-circle" size={16} color="#999" />
                                </TouchableOpacity>
                            ) : null}
                        </View>
                    </View>

                    
                    <View style={styles.buttonContainer}>
                        <Pressable

                            onPress={() => {

                                const EnterdcontryCode = ValidateContryCode(callingCode);
                                const validPhoneNo = validatePhoneNumber(phoneNo);

                                if (EnterdcontryCode) {
                                    Toast.show({
                                        type: ALERT_TYPE.WARNING,
                                        title: "Warning!",
                                        textBody: EnterdcontryCode,
                                    });
                                } else if (validPhoneNo) {
                                    Toast.show({
                                        type: ALERT_TYPE.WARNING,
                                        title: "Warning!",
                                        textBody: validPhoneNo,
                                    });
                                } else {
                                    setUserData((previous) => ({
                                        ...previous,
                                        countryCode: country ? `+${country.callingCode}` : callingCode,
                                        contactNo: phoneNo
                                    }));

                                    navigation.replace("AvatarScreen");
                                }


                            }}

                            style={styles.nextButton}>
                            <Text style={styles.nextButtonText}>
                                Next
                            </Text>

                        </Pressable>
                    </View>


                </ScrollView>
            </KeyboardAvoidingView>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: width * 0.06,
        paddingTop: height * 0.03,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: height * 0.04,
        marginTop: height * 0.01,
    },
    logo: {
        height: height * 0.1,
        width: width * 0.4,
        marginBottom: height * 0.03,
        resizeMode: 'contain',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1a1a1a',
        textAlign: 'center',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        fontWeight: '400',
    },
    descriptionContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#f0f9ff',
        padding: 16,
        borderRadius: 16,
        marginBottom: height * 0.05,
        borderWidth: 1,
        borderColor: '#e1f5fe',
    },
    descriptionText: {
        fontSize: 14,
        lineHeight: 20,
        color: '#0277bd',
        textAlign: 'left',
        marginLeft: 12,
        flex: 1,
        fontWeight: '500',
    },
    phoneSection: {
        marginBottom: height * 0.05,
    },
    sectionLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#666',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    countryPickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#f0f0f0',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    countryPickerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
    },
    countryPickerText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '600',
    },
    callingCodeText: {
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
        marginRight: 'auto',
        marginLeft: 8,
    },
    countryPickerContainer: {
        // Container style for country picker
    },
    phoneInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#f0f0f0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        overflow: 'hidden',
    },
    countryCodeDisplay: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        backgroundColor: '#f8f9fa',
        borderRightWidth: 1,
        borderRightColor: '#eee',
    },
    countryCodeDisplayText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        minWidth: 40,
        height: 40
    },
    phoneInput: {
        flex: 1,
        padding: 16,
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
    },
    clearButton: {
        padding: 8,
        marginRight: 8,
    },
    inputFocused: {
        borderColor: '#2196f3',
        shadowColor: '#2196f3',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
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
    },

    nextButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: 'white',
        letterSpacing: 0.5,
    },

});
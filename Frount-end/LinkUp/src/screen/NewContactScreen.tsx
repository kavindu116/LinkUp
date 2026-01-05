import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableWithoutFeedback,
    Keyboard,
    Dimensions
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { Ionicons, Feather, AntDesign } from "@expo/vector-icons";
import CountryPicker, { Country, CountryCode, getCallingCode } from "react-native-country-picker-modal";
import { ValidateContryCode, ValidateFristName, ValidateLasttName, validatePhoneNumber } from "../Util/Validation";
import { ALERT_TYPE, Toast } from "react-native-alert-notification";
import { useSendNewContact } from "../../soket/useSendNewContacts";

type NewContactScreenProp = NativeStackNavigationProp<RootStack, "NewContactScreen">
const { width, height } = Dimensions.get('window');
export default function NewContactScreen() {
    const navigation = useNavigation<NewContactScreenProp>();

    const [countryCode, setCountryCode] = useState<CountryCode>("LK");
    const [country, setCountry] = useState<Country | null>(null);
    const [showCountryPicker, setShowCountryPicker] = useState<boolean>(false);
    const [isFocused, setIsFocused] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [callingCode, setCallingCode] = useState("+94");

    const newContact = useSendNewContact();
    const sendNewContact = newContact.sendNewContact;
    const responseText = newContact.responseText;


    const sendData = () => {
        sendNewContact({
            id: 0,
            fname: firstName,
            lname: lastName,
            CountryCode: callingCode,
            ContactNumber: phoneNumber,
            createdAt: "",
            updatedAt: "",
            status: "",
        })

        setFirstName("");
        setLastName("");
        setCallingCode("+94");
        setPhoneNumber("");

    }


    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: true,
            title: "NewContactScreen",
            headerTitleStyle: {
                fontWeight: 'bold',
                fontSize: 18,
            },
            headerLeft: () => (
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="black" />
                </TouchableOpacity>
            ),
        });
    }, [navigation]);



    const onSelectCountry = (country: Country) => {
        setCountry(country);
        setCountryCode(country.cca2);
        setShowCountryPicker(false);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <SafeAreaView style={styles.container}>

                    <ScrollView
                        contentContainerStyle={styles.scrollContainer}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >

                        {/* First Name Field */}
                        <View style={styles.inputSection}>
                            <Text style={styles.inputLabel}>First Name</Text>
                            <View style={styles.inputContainer}>
                                <Feather name="user" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.textInput}
                                    value={firstName}
                                    onChangeText={setFirstName}
                                    placeholder="Enter first name"
                                    placeholderTextColor="#999"
                                    returnKeyType="next"
                                />
                            </View>
                        </View>

                        {/* Last Name Field */}
                        <View style={styles.inputSection}>
                            <Text style={styles.inputLabel}>Last Name</Text>
                            <View style={styles.inputContainer}>
                                <Feather name="user" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.textInput}
                                    value={lastName}
                                    onChangeText={setLastName}
                                    placeholder="Enter last name"
                                    placeholderTextColor="#999"
                                    returnKeyType="next"
                                />
                            </View>
                        </View>

                        {/* Country Selector */}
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

                        {/* Phone Number Field */}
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
                                value={phoneNumber}
                                onChangeText={(text) => {
                                    setPhoneNumber(text);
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

                        {/* Save Button */}
                        <View style={styles.saveButtonContainer}>
                            <TouchableOpacity
                                style={styles.saveButton}
                                onPress={() => {
                                    const fristNameValid = ValidateFristName(firstName);
                                    const lastNameValid = ValidateLasttName(lastName);
                                    const callingCodeValid = ValidateContryCode(callingCode);
                                    const contactNumberValid = validatePhoneNumber(phoneNumber);

                                    if (fristNameValid) {
                                        Toast.show({
                                            type: ALERT_TYPE.WARNING,
                                            title: "Warning",
                                            textBody: fristNameValid
                                        })
                                    } else if (lastNameValid) {
                                        Toast.show({
                                            type: ALERT_TYPE.WARNING,
                                            title: "Warning",
                                            textBody: lastNameValid
                                        })
                                    } else if (callingCodeValid) {
                                        Toast.show({
                                            type: ALERT_TYPE.WARNING,
                                            title: "Warning",
                                            textBody: callingCodeValid
                                        })
                                    } else if (contactNumberValid) {
                                        Toast.show({
                                            type: ALERT_TYPE.WARNING,
                                            title: "Warning",
                                            textBody: contactNumberValid
                                        })
                                    } else { 
                                        sendData()
                                  
                                }
                                }}

                            >
                                <Text style={styles.saveButtonText}>Save Contact</Text>
                            </TouchableOpacity>
                        </View>





                    </ScrollView>
                </SafeAreaView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({

    phoneInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 25,
        borderWidth: 2,
        borderColor: '#f0f0f0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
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

    countryPickerContainer: {
        maxHeight: 20,
    },
    countryPickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 25,
        borderWidth: 2,
        borderColor: '#f0f0f0',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        height: 65,
    },
    countryPickerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      
    },
    countryPickerText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '600',
    },

    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: width * 0.06,
        paddingTop: height * 0.03,
        paddingBottom: 40,
    },
    backButton: {
        padding: 8,
        marginLeft: 8,
    },
    inputSection: {
        marginBottom: 24,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 25,
        backgroundColor: '#FFF',
        paddingHorizontal: 16,
    },
    inputIcon: {
        marginRight: 12,
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        color: '#000',
        paddingVertical: 16,
    },
    countrySelector: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 8,
        padding: 16,
        backgroundColor: '#FFF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    countryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    countryFlag: {
        fontSize: 20,
        marginRight: 12,
    },
    countryText: {
        fontSize: 16,
        color: '#000',
        fontWeight: '400',
    },
    // phoneInputContainer: {
    //     flexDirection: 'row',
    //     borderWidth: 1,
    //     borderColor: '#E0E0E0',
    //     borderRadius: 8,
    //     backgroundColor: '#FFF',
    //     overflow: 'hidden',
    // },
    countryCodeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderRightWidth: 1,
        borderRightColor: '#E0E0E0',
        backgroundColor: '#F8F8F8',
        minWidth: 100,
    },
    phoneIcon: {
        marginRight: 8,
    },
    countryCodeText: {
        fontSize: 16,
        color: '#000',
        fontWeight: '400',
    },
    phoneInputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    // phoneInput: {
    //     flex: 1,
    //     fontSize: 16,
    //     color: '#000',
    //     paddingVertical: 16,
    // },
    saveButtonContainer: {
        marginTop: 30,
        marginBottom: 30,
    },
    saveButton: {
        backgroundColor: '#87ceeb',
        paddingVertical: 16,
        borderRadius: 25,
        alignItems: 'center',
    },
    saveButtonDisabled: {
        backgroundColor: '#C7D7FE',
    },
    saveButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '600',
    },
    hiddenCountryPicker: {
        display: 'none',
    },
});
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { FlatList, Image, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { User } from "../../soket/chat";
import { useUserList } from "../../soket/useUserList";



type NewChatScreenProp = NativeStackNavigationProp<RootStack, "NewChatScreen">

export default function NewChatScreen() {

    const [search, setSearch] = useState("");
    const users1 = useUserList();

    const navigation = useNavigation<NewChatScreenProp>();
    useLayoutEffect(() => {
        navigation.setOptions({
            title: "",
            headerLeft: () => (
                <View style={styles.headerContainer}>
                    <TouchableOpacity style={styles.backButton} onPress={() => { navigation.goBack() }}>
                        <Ionicons name="arrow-back" size={24} color="black" />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.headerText}>Select Contacts</Text>
                        <Text style={styles.headerSubText}>{users1.length} contacts</Text>
                    </View>
                </View>
            ),

            headerRight: () => (
                <View></View>
            ),
        });


    }, [navigation, users1]);







    const filterdUser = [...users1].filter((friend) => {

        //  console.log(chats.friendId);
        return (
            friend.fname.toLowerCase().includes(search.toLowerCase()) ||
            friend.lname.toLowerCase().includes(search.toLowerCase())
        );
    }).sort((a, b) => a.fname.localeCompare(b.fname));

    const renderItem = ({ item }: { item: User }) => (
        <TouchableOpacity
            onPress={() => {
                //console.log(item.id)
                navigation.navigate("IndividualChatScreen", {
                    chatId: item.id,
                    friendName: item.fname + " " + item.lname,
                    lastSeenTime: item.updatedAt,
                    profileImage: item.profileImage ? item.profileImage : `https://ui-avatars.com/api/?name=${item.fname}+${item.lname}&background=random`,

                });
            }
            }
        >
            <View style={styles.renderContainer}>

                <View>
                    <TouchableOpacity style={styles.touchableOpacity2}>
                        {item.profileImage ? (
                            <Image
                                source={{
                                    uri: item?.profileImage
                                            ? `${item.profileImage}?t=${new Date().getTime()}`
                                            : undefined,
                                }}
                                style={styles.profileImage} />

                        ) : (
                            <View style={styles.p2}>
                                {/* <Text style={{ fontSize: 18, color: 'white', fontWeight: 'bold' }}>
                                    {item.fname.trim().charAt(0).toUpperCase()}
                                    {item.lname.trim().charAt(0).toUpperCase()}
                                </Text> */}
                                <Image
                                    source={{
                                        uri: `https://ui-avatars.com/api/?name=${item.fname}+${item.lname}&background=random`,
                                    }}
                                    style={styles.profileImage}
                                />
                            </View>
                        )}

                    </TouchableOpacity>
                </View>
                <View style={styles.view}>
                    <Text style={styles.nameText}>{item.fname} {item.lname}</Text>
                    <Text style={styles.statusText}>

                        Hey there! I am using ChatApp.
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={["right", "bottom", "left"]}>
            <StatusBar hidden={false} translucent={true} />
            <View style={{ flex: 1 }}>
                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
                    <TextInput
                        placeholder="Search"
                        style={styles.searchInput}
                        onChangeText={(text) => setSearch(text)}
                        value={search}
                        placeholderTextColor="#999"
                    />
                </View>
                <View style={styles.iconContainer}>
                    <TouchableOpacity style={styles.touchableOpacity} onPress={() => navigation.navigate("NewContactScreen")}>
                        <View style={styles.headerContainer1}>
                            <Feather name="user-plus" size={24} color="white" />
                        </View>
                        <Text style={styles.newContactText}>New Contact</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.container}>
                    <FlatList
                        data={filterdUser}
                        renderItem={renderItem}
                        keyExtractor={(_, index) => index.toString()}
                    />
                </View>

            </View>
        </SafeAreaView>

    );

}

const styles = StyleSheet.create({
    profileImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginTop: 0,
    },

    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    backButton: {
        padding: 8,
        marginRight: 8,
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    headerSubText: {
        fontSize: 14,
        color: 'gray',
    },
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f6f6f6',
        margin: 10,
        marginTop: 10,
        paddingHorizontal: 16,
        borderRadius: 25,
        height: 50,
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    touchableOpacity: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        marginLeft: 15,

        borderRadius: 30,
        backgroundColor: '#f6f6f6',
        flex: 1,
        margin: 10,
    },
    headerContainer1: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#5eead4',

    },
    newContactText: {
        marginLeft: 10,
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
        fontStyle: 'italic',
    },
    renderContainer: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        justifyContent: 'flex-start',
        alignItems: 'center',
        flexDirection: 'row',

    },
    touchableOpacity2: {
        marginRight: 15,
        borderRadius: 25,
        width: 50,
        height: 50,

        justifyContent: 'center',
        alignItems: 'center',
    },
    p2: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
    },
    view: {
        flex: 1,
    },
    nameText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
    statusText: {
        fontSize: 14,
        color: 'gray',
        marginTop: 2,
    },


});
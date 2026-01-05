import { useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp, NativeStackScreenProps } from "@react-navigation/native-stack";
import { FlatList, Image, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStack } from "../../App";
import { useLayoutEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useSingleChat } from "../../soket/useSingleChat";
import { Chat } from "../../soket/chat";
import { formatChatTime } from "../Util/DateFormatter";
import { useSendChat } from "../../soket/useSendChat";

type Message = {
    id: number;
    text: string;
    sender: "me" | "friend";
    time: string;
    status?: "send" | "delivered" | "read";
}

type IndividualChatProps = NativeStackScreenProps<RootStack, "IndividualChatScreen">

export default function IndividualChatScreen({ route, navigation }: IndividualChatProps) {
    // const navigation = useNavigation<IndividualChatProps>();
    const [input, setInput] = useState("");
    const { chatId, friendName, lastSeenTime, profileImage } = route.params
    const singleChat = useSingleChat(chatId);
    const messages = singleChat.messages;
    const friend = singleChat.friend;
    const sendMessages = useSendChat();


    useLayoutEffect(() => {
       
        navigation.setOptions({

            title: "",
            headerLeft: () => (
                <View style={styles.headerContainer}>
                    <TouchableOpacity style={styles.backButton} onPress={() => { navigation.goBack() }}>
                        <Ionicons name="arrow-back" size={24} color="black" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Image
                            source={{ uri: profileImage }}
                            style={styles.avatar}
                        />
                    </TouchableOpacity>

                    <View style={styles.headerTextContainer}>
                        <Text style={styles.name}>
                            {friend?.fname.toString()} {friend?.lname.toString()}
                            
                            </Text>
                        <Text style={styles.lastSeen}>{
                            friend?.status === "ONLINE"
                                ? "online"
                                : `last Seen ${formatChatTime(
                                    friend?.updatedAt ?? ""
                                )}`}
                        </Text>
                    </View>
                </View>
            ),
            headerRight: () => (
                <TouchableOpacity style={styles.menuButton}>
                    <Ionicons name="ellipsis-vertical" size={24} color="black" />
                </TouchableOpacity>
            ),
        });
    }, [navigation, friend]);

    const renderItem = ({ item }: { item: Chat }) => {
        const isMe = item.from.id !== chatId;

        return (
            <View style={[
                styles.messageContainer,
                isMe ? styles.myMessageContainer : styles.friendMessageContainer
            ]}>
                <Text style={styles.messageText}>{item.message}</Text>
                <View style={styles.timeContainer}>
                    <Text style={styles.timeText}>{formatChatTime(item.createdAt)}</Text>
                    {isMe && (
                        <Ionicons

                            name={item.status === "READ" ? "checkmark-done-sharp" : item.status === "SEND" ? "checkmark" : "checkmark-done-sharp"}

                            size={20}
                            color={item.status === "DELEVERD" ? "#999" : item.status === "SEND" ? "#999" : "#22d3ee"}
                            style={styles.statusIcon}
                        />
                    )}
                </View>
            </View>
        );
    };


    const handleSendChat = () => {
        if (!input.trim()) {
            return;
        }

        sendMessages(chatId, input);
        setInput("");
    }




    return (
        <SafeAreaView style={styles.container} edges={['right', 'bottom', 'left']}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 90}
            >
                <View style={styles.chatContainer}>
                    <FlatList
                        data={messages}
                        renderItem={renderItem}
                        //keyExtractor={(item) => item.friendId.toString()}
                        keyExtractor={(_, index) => index.toString()}
                        contentContainerStyle={styles.messagesList}
                        showsVerticalScrollIndicator={false}
                        inverted
                    />

                    <View style={styles.inputContainer}>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                value={input}
                                onChangeText={setInput}
                                multiline
                                placeholder="Type a message"
                                placeholderTextColor="#999"
                                style={styles.textInput}
                            />
                            <TouchableOpacity style={styles.sendButton} onPress={handleSendChat}>
                                <Ionicons name="send" size={28} color="#14b8a6" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    keyboardView: {
        flex: 1,
    },
    chatContainer: {
        flex: 1,
        justifyContent: 'space-between',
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
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    headerTextContainer: {
        marginLeft: 12,
    },
    name: {
        fontWeight: "bold",
        fontSize: 17,
        color: '#000000',
    },
    lastSeen: {
        fontSize: 11,
        color: '#666666',
        marginTop: 2,
        fontStyle: 'italic',
    },
    menuButton: {
        padding: 8,
    },
    messagesList: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        flexGrow: 1,
        justifyContent: 'flex-end',
    },
    messageContainer: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 20,
        marginVertical: 4,
        alignSelf: 'flex-start',
    },
    friendMessageContainer: {
        backgroundColor: '#9ca3af',
        borderTopLeftRadius: 0,
    },
    myMessageContainer: {
        backgroundColor: '#14b8a6',
        alignSelf: 'flex-end',
        borderTopRightRadius: 0,
    },
    messageText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ffff',
        lineHeight: 20,
    },
    timeContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginTop: 4,

    },
    timeText: {
        fontSize: 12,
        fontStyle: 'italic',
        color: '#ffff',
        marginRight: 4,
    },
    statusIcon: {
        marginLeft: 2,
    },
    inputContainer: {
        backgroundColor: '#ffff',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        maxHeight: 80,
        color: '#000000',
        paddingVertical: 4,
    },
    sendButton: {
        padding: 4,
        marginLeft: 8,
    },
});
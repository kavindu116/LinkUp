import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FlatList, Image, Text, TextInput, TouchableOpacity, View, StyleSheet, StatusBar, Modal, Pressable } from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useContext, useLayoutEffect, useState } from "react";
import { Entypo, FontAwesome6, Ionicons } from "@expo/vector-icons";
import { useChatList } from "../../soket/UseChatList";
import { formatChatTime } from "../Util/DateFormatter";
import { Chat } from "../../soket/chat";
import { useWebSocketPing } from "../../soket/useWebSocketPing";
import { AuthContext } from "../componets/AuthProvider";

type HomeScreenProps = NativeStackNavigationProp<RootStack, "HomeScreen">

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenProps>();
  const [search, setSearch] = useState("");
  const chatList = useChatList();
  const [isModelVisible, setModelVisible] = useState(false);
  const auth = useContext(AuthContext);
  useWebSocketPing(60000);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: "LinkUp",
      headerTitleStyle: {
        fontWeight: 'bold',
        fontSize: 24,
        color: '#2c3e50',
      },
      headerStyle: {
        backgroundColor: '#f8f9fa',
      },
      headerRight: () => (
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="camera-outline" size={24} color="#2dd4bf" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon} onPress={() => setModelVisible(true)}>
            <Ionicons name="ellipsis-vertical" size={24} color="#2dd4bf" />
          </TouchableOpacity>

          <Modal
            animationType="fade"
            transparent={true}
            visible={isModelVisible}
            onRequestClose={() => setModelVisible(false)}
          >
            <Pressable style={styles.modalOverlay} onPress={() => setModelVisible(false)}>
              <Pressable onPress={(e) => e.stopPropagation()} style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Menu</Text>
                    <TouchableOpacity onPress={() => setModelVisible(false)} style={styles.closeButton}>
                      <Ionicons name="close" size={20} color="#7f8c8d" />
                    </TouchableOpacity>
                  </View>
                  
                  <TouchableOpacity 
                    style={styles.menuItem} 
                    onPress={() => {
                      navigation.navigate("SettingScreen");
                      setModelVisible(false);
                    }}
                  >
                    <Ionicons name="settings-outline" size={20} color="#3498db" />
                    <Text style={styles.menuText}>Settings</Text>
                    <Ionicons name="chevron-forward" size={16} color="#bdc3c7" />
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.menuItem}
                    onPress={() => {
                      navigation.navigate("ProfileScreen");
                      setModelVisible(false);
                    }}
                  >
                    <Ionicons name="person-outline" size={20} color="#3498db" />
                    <Text style={styles.menuText}>Profile</Text>
                    <Ionicons name="chevron-forward" size={16} color="#bdc3c7" />
                  </TouchableOpacity>

                  <View style={styles.divider} />

                  <TouchableOpacity 
                    style={[styles.menuItem, styles.signOutItem]}
                    onPress={() => {
                      if (auth) auth.signOut();
                      setModelVisible(false);
                    }}
                  >
                    <Ionicons name="log-out-outline" size={20} color="#e74c3c" />
                    <Text style={[styles.menuText, styles.signOutText]}>Sign Out</Text>
                  </TouchableOpacity>
                </View>
              </Pressable>
            </Pressable>
          </Modal>
        </View>
      ),
    });
  }, [navigation, isModelVisible]);

  const filterChats = [...chatList].filter((chats) => {
    return (
      chats.friendName.toLowerCase().includes(search.toLowerCase()) ||
      chats.lastMessage.toLowerCase().includes(search.toLowerCase())
    );
  }).sort((a, b) => new Date(b.lastTimeStamp).getTime() - new Date(a.lastTimeStamp).getTime());

  const renderItem = ({ item }: { item: Chat }) => (
    <TouchableOpacity 
      style={styles.chatItem}
      onPress={() => {
        navigation.navigate("IndividualChatScreen", {
          chatId: item.friendId,
          friendName: item.friendName,
          lastSeenTime: formatChatTime(item.lastTimeStamp),
          profileImage: item.profileImage
            ? `${item.profileImage}?t=${new Date().getTime()}`
            : `https://ui-avatars.com/api/?name=${item.friendName.replace(" ", "+")}&background=random`,
        });
      }}
    >
      <View style={styles.avatarContainer}>
        {item.profileImage ? (
          <Image  style={styles.profileImage}
          source={{
                uri: item?.profileImage
                    ? `${item.profileImage}?t=${new Date().getTime()}`
                    : undefined,
              }}
          />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Image
              source={{
                uri: `https://ui-avatars.com/api/?name=${item.friendName.replace(" ", "+")}&background=3498db&color=ffffff`,
              }}
              style={styles.profileImage}
            />
          </View>
        )}
        {item.isOnline && <View style={styles.onlineIndicator} />}
      </View>
      
      <View style={styles.chatContent}>
        <View style={styles.chatHeader}>
          <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">
            {item.friendName}
          </Text>
          <Text style={styles.time}>{formatChatTime(item.lastTimeStamp)}</Text>
        </View>
        <View style={styles.chatFooter}>
          <Text style={styles.lastMessage} numberOfLines={1} ellipsizeMode="tail">
            {item.lastMessage}
          </Text>
          {item.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      
      {/* Search Section */}
      <View style={styles.searchContainer}>
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={20} color="#7f8c8d" style={styles.searchIcon} />
          <TextInput
            placeholder="Search conversations..."
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholderTextColor="#95a5a6"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")} style={styles.clearButton}>
              <Ionicons name="close-circle" size={18} color="#bdc3c7" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Chat List */}
      <FlatList
        data={filterChats}
        renderItem={renderItem}
        keyExtractor={(item) => item.friendId.toString()}
        style={styles.chatList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.chatListContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="chatbubbles-outline" size={64} color="#bdc3c7" />
            <Text style={styles.emptyStateTitle}>No conversations</Text>
            <Text style={styles.emptyStateText}>
              {search ? "No matches found" : "Start a new chat to get connected"}
            </Text>
          </View>
        }
      />

      {/* Floating Action Button */}
      <View style={styles.fabContainer}>
        <TouchableOpacity 
          style={styles.fab} 
          onPress={() => navigation.navigate("NewChatScreen")}
        >
          <Ionicons name="chatbubble-ellipses" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginLeft: 16,
    padding: 4,
  },
  
  // Search Styles
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8f9fa',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#2c3e50',
  },
  clearButton: {
    padding: 4,
  },

  // Chat List Styles
  chatList: {
    flex: 1,
  },
  chatListContent: {
    paddingBottom: 20,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  profileImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  avatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#27ae60',
    borderWidth: 2,
    borderColor: 'white',
  },
  chatContent: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2c3e50',
    flex: 1,
  },
  time: {
    fontSize: 13,
    color: '#95a5a6',
    fontWeight: '500',
  },
  chatFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    fontSize: 15,
    color: '#7f8c8d',
    flex: 1,
    marginRight: 8,
  },
  unreadBadge: {
    backgroundColor: '#e74c3c',
    borderRadius: 12,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 60,
    paddingRight: 16,
  },
  modalContainer: {
    width: 280,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  closeButton: {
    padding: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingVertical: 14,
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
    marginLeft: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#ecf0f1',
    marginHorizontal: 16,
  },
  signOutItem: {
    borderTopWidth: 1,
    borderTopColor: '#ecf0f1',
  },
  signOutText: {
    color: '#e74c3c',
  },

  // Empty State
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 16,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 40,
  },

  // FAB Styles
  fabContainer: {
    position: 'absolute',
    bottom: 24,
    right: 24,
  },
  fab: {
    backgroundColor: '#5eead4',
    borderRadius: 28,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2980b9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
});
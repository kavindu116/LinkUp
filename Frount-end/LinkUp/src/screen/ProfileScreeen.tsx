import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Text, View, Image, TouchableOpacity, StyleSheet } from "react-native";
import { RootStack } from "../../App";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useContext, useState } from "react";
import * as ImagePicker from 'expo-image-picker';
import { useUserProfile } from "../../soket/useUserProfile";
import { uploadProfileImage } from "../api/userService";
import { AuthContext } from "../componets/AuthProvider";

type ProfileScreenProp = NativeStackNavigationProp<RootStack, "ProfileScreen">;

export default function ProfileScreen() {
  const navigation = useNavigation<ProfileScreenProp>();
  const [image, setImage] = useState<string | null>(null);
  const userProfileData = useUserProfile();
  const auth = useContext(AuthContext);


  const pickImage = async () => {

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      const userId = String(auth?.userId);


      uploadProfileImage(userId, result.assets[0].uri);


    }
  }



  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        {/* Profile Image Section */}
        <TouchableOpacity style={styles.avatarContainer} onPress={pickImage}>
          {/* <Image
            style={styles.avatar}
            source={image ? { uri: image } : { image?{uri:userProfileData?.profileImage}}}
          /> */}

          {image ? (
            <Image
              style={styles.avatar}
              source={{ uri: image }}
            />
          ) : (
            // <Image
            //   style={styles.avatar}
            //   source={{uri:userProfileData?.profileImage }}
            // />
            <Image
              style={styles.avatar}
              source={{
                uri: image
                  ? image
                  : userProfileData?.profileImage
                    ? `${userProfileData.profileImage}?t=${new Date().getTime()}`
                    : undefined,
              }}
            />

          )}

          <View style={styles.cameraIcon}>
            <Feather name="camera" size={20} color="#666" />
          </View>
        </TouchableOpacity>

        {/* Edit Profile Button */}
        <View style={styles.editButtonContainer}>
          <TouchableOpacity style={styles.editButton}>
            <Feather name="edit-3" size={16} color="#007AFF" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Information */}
        <View style={styles.infoContainer}>
          {/* Name Field */}
          <View style={styles.infoItem}>
            <View style={styles.infoHeader}>
              <View style={styles.iconContainer}>
                <Feather name="user" size={20} color="#666" />
              </View>
              <Text style={styles.infoLabel}>Name</Text>
            </View>
            <Text style={styles.infoValue}>{userProfileData?.fname + " " + userProfileData?.lname}</Text>
          </View>



          {/* Phone Field */}
          <View style={styles.infoItem}>
            <View style={styles.infoHeader}>
              <View style={styles.iconContainer}>
                <Feather name="phone" size={20} color="#666" />
              </View>
              <Text style={styles.infoLabel}>Phone</Text>
            </View>
            <Text style={styles.infoValue}>{userProfileData?.CountryCode} {userProfileData?.ContactNumber}</Text>
          </View>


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
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#007AFF',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 5,
    right: '35%',
    backgroundColor: 'white',
    padding: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  editButtonContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  editButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  infoContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  infoItem: {
    marginBottom: 20,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 32,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginLeft: 8,
  },
  infoValue: {
    fontSize: 16,
    color: '#1a1a1a',
    fontWeight: '600',
    marginLeft: 40,
  },
  actionsContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  actionText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1a1a1a',
    fontWeight: '500',
  },
  chevron: {
    marginLeft: 'auto',
  },
  logoutButton: {
    borderBottomWidth: 0,
  },
  logoutText: {
    color: '#FF3B30',
  },
});
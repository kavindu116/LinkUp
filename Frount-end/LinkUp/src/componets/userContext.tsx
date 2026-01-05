import React, { Children, createContext, ReactNode, useContext, useState } from "react";

export interface UserRegistrationData {
    frist_name: string;
    lastName: string;
    contactNo: string;
    countryCode: string;
    profileImage: string | null;
}

interface UserRegistrationContextType {
    userData: UserRegistrationData,
    setUserData: React.Dispatch<React.SetStateAction<UserRegistrationData>>
}

const UserRegistrationContext = createContext<
    UserRegistrationContextType | undefined
>(undefined);

export const UserRegistrationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [userData, setUserData] = useState<UserRegistrationData>({
        frist_name: "",
        lastName: "",
        contactNo: "",
        countryCode: "",
        profileImage: null,
    });

    return (
        <UserRegistrationContext.Provider value={{ userData, setUserData }}>
            {children}
        </UserRegistrationContext.Provider>
    );
};

export const useUserRegistration = (): UserRegistrationContextType => {
    const ctx = useContext(UserRegistrationContext);

    if (!ctx) {
        throw new Error(
            "User Registration must be used within a UserRegistrationProvider"
        );
    }
    return ctx;
}
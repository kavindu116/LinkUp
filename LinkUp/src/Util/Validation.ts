export const ValidateFristName = (name: string): string | null => {
    if (!name || name.trim().length === 0) {
        return "Frist Name is required!"
    }
    return null
};

export const ValidateLasttName = (name: string): string | null => {
    if (!name || name.trim().length === 0) {
        return "Last Name is required!"
    }
    return null
};


export const ValidateContryCode = (countryCode: string): string | null => {
    const regex = /^\+[1-9]\d{0,3}$/;
    if (!countryCode) {
        return "Country Code is Requried"
    }

    if (!regex.test(countryCode)) {
        return "Enter a valid Country Code";

    }

    return null;

};

export const validatePhoneNumber = (phoneNo: string): string | null => {
    const regex = /^[1-9][0-9]{6,14}$/;
    if (!phoneNo) {
        return "Contact Number is Requried!"
    }
    if (!regex.test(phoneNo)) {
        return "Enter a Valid Phone Number"
    }

    return null;
}

export const validateProfileImage = (image: { uri: string; type?: string; fileSize?: number } | null): string | null => {
  
    if (!image) {
        return "Profile Image is requried"
    }

    if (image.type && !["image/jpeg", "image/jpg", "image.png"].includes(image.type)) {
        return "Select a Valid image type (JPEG, JPg or PNG)"
    }

    if (image.fileSize && image.fileSize > 10 * 1024 * 1024) {
        return "profile image must less than 10MB"
    }
    return null;
}
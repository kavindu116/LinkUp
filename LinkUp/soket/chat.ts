export interface User{
    id:number;
    fname:string;
    lname:string;
    CountryCode:string;
    ContactNumber:string;
    profileImage?:string;
    createdAt:string;
    updatedAt:string;
    status:string;
}

export interface Chat{
    isOnline: any;
    friendId:number;
    friendName:string,
    // friendFristName:string;
    // friendLasttName:string;
    lastMessage:string;
    lastTimeStamp:string,
    unreadCount:number,
    profileImage:string,
    from:User;
    to:User;
    createdAt:string;
    updatedAt:string;
    status:string;
    message:string;
}

export interface WSRequest{
    type:string;
    fromUserId?:number;
    toUserId?:number;
    message?:string;
}

export interface WSResponse{
    type:string;
    payload:any;
}
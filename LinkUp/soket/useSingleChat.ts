import { useEffect, useState } from "react";
import { useWebSocket } from "./WebSocketProvider";
import { Chat, User, WSResponse } from "./chat";


export function useSingleChat(friendId: number) {
    const { socket, sendMessage } = useWebSocket();
    const [messages, setMessage] = useState<Chat[]>([]);
    const [friend, setFriend] = useState<User>();


    useEffect(() => {
        if (!socket) {
            return;
        }

        sendMessage({ type: "get_single_chat", friendId });
        sendMessage({ type: "get_friend_Data", friendId });

        const onMessage = (event: MessageEvent) => {
            const respose: WSResponse = JSON.parse(event.data);
            //console.log(respose.type)
            if (respose.type === "single_chat") {
                setMessage(respose.payload);
                // console.log(respose.payload.to.id);
            }

            if (respose.type === "friend_data") {
                //console.log(respose.payload);
                //setMessage((prev)=>[respose.payload, ...prev]);
                setFriend(respose.payload);
                // console.log(friend?.id);
                ///return friend;
            }


            if (respose.type === "new_message" && respose.payload.to.id === friendId) {
                // console.log(respose.payload);
                setMessage((prev) => [respose.payload, ...prev]);
            }
        };

        socket.addEventListener("message", onMessage);

        return () => {
            socket.removeEventListener("message", onMessage);
        }

    }, [socket, friendId]);

    return {messages:messages, friend:friend};
}
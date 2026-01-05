import { useEffect } from "react";
import { useWebSocket } from "./WebSocketProvider";

export function useWebSocketPing(interval: number) {

    const { socket, isConnected, sendMessage } = useWebSocket();

    useEffect(() => {
        if (!socket || !isConnected) {
            return;
        }

        const pingTime = setInterval(()=>{
            sendMessage({ type: "PING"});
        },interval);

        const onmessage = (event: MessageEvent)=>{
            const response = JSON.parse(event.data);
            if(response.type === "PONG"){
            console.log("WebSocket : PONG");
            }
        };

        socket.addEventListener("message", onmessage);
        


        return () => {
            clearInterval(pingTime);
            socket.removeEventListener("message", onmessage);
        };

    }, [socket, isConnected, sendMessage, interval]);

}
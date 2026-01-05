/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package socket;

import Entity.Chat;
import Entity.Status;
import Entity.User;
import Util.HibernateUtil;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import com.google.gson.internal.LinkedTreeMap;

import java.util.Date;
import java.util.List;
import java.util.Map;
import javax.json.Json;
import javax.websocket.OnClose;
import javax.websocket.OnError;
import javax.websocket.OnMessage;
import javax.websocket.OnOpen;
import javax.websocket.Session;
import javax.websocket.server.ServerEndpoint;
import soket.ChatService;
import soket.UserServive;

@ServerEndpoint(value = "/chat1")
public class ChatEndPoint {

    private static final Gson GSON = new Gson();
    private int userId;

    @OnOpen
    public void onOpen(Session session) {
        String query = session.getQueryString();
        if (query != null && query.startsWith("userId=")) {
            userId = Integer.parseInt(query.substring("userId=".length()));
            System.out.println(userId);
            ChatService.register(userId, session);
            UserServive.updateLogInStatus(userId);
            UserServive.updateFriendChatStatus(userId);
            
//            ChatService.sendToUser(userId,
//                    ChatService.friendListEnvelope(ChatService.getFriendChatsForUser(userId)));
        } else {
            System.out.println("error");
        }
    }

    @OnClose
    public void onClose(Session session) {
        if (userId > 0) { // userId != null
            ChatService.unregister(userId);
            UserServive.updateLogOutStatus(userId);
        }
    }

    @OnError
    public void onError(Session session, Throwable throwable) {
        throwable.printStackTrace();
        if (userId > 0) { // userId != null
           UserServive.updateLogOutStatus(userId);
        }
    }

    @OnMessage
    public void onMessage(String message, Session session) {
        try {
            Map<String, Object> map = ChatEndPoint.GSON.fromJson(message, Map.class);
            String type = (String) map.get("type");
            switch (type) {
                
                case "PING":{
                    JsonObject responseObject = new JsonObject();
                    responseObject.addProperty("type", "PONG");
                    ChatService.sendToUser(userId, responseObject);
                    break;
                }
                case "send_chat": {
                    int fromId = (int) map.get("fromId");
                    int toId = (int) map.get("toId");
                    String chatText = (String) map.get("message");
                    org.hibernate.Session s = HibernateUtil.getSessionFactory().openSession();
                    User fromUser = (User) s.get(User.class, fromId);
                    User toUser = (User) s.get(User.class, toId);

                    if (fromUser != null && toUser != null) {
                        Chat chat = new Chat(chatText, fromUser, toUser, Status.READ);
                        chat.setCreatedAt(new Date());
                        chat.setUpdatedAt(new Date());
                        ChatService.deliverChat(chat);
                    }
                    break;
                }
                case "get_chat_list": {
                   /// System.out.println("get_chat_list");
                    ChatService.register(userId, session);
                    ChatService.sendToUser(userId,
                            ChatService.friendListEnvelope(ChatService.getFriendChatsForUser(userId)));
                    break;
                }
                case "get_single_chat": {
                    int friendId = (int) (double) map.get("friendId");
                    List<Chat> chats = ChatService.getChatHistory(userId, friendId);
                    Map<String, Object> envelop = ChatService.singleChatEnvelop(chats);
                    ChatService.sendToUser(userId, envelop);
                    ChatService.sendToUser(userId, ChatService
                    .friendListEnvelope(ChatService.getFriendChatsForUser(userId)));

                    break;
                }
                case "send_message": {
                    int friendId = (int) (double) map.get("toUserId");
                    String chat = String.valueOf(map.get("message"));
                    System.out.println(friendId+" "+chat);
                     ChatService.saveNewChat(userId,friendId,chat);
                    
                    //update both side homechat list
                    break;
                }
               
                case "get_friend_Data":{
                     int friendId = (int) (double) map.get("friendId");
                    Map<String,Object> envelop = UserServive.getFriendData(friendId);
                    ChatService.sendToUser(userId, envelop);
                     break;
                }
                 case "get_all_users":{
                     Map<String,Object> envelop = UserServive.getAllUsers(userId);
                     ChatService.sendToUser(userId, envelop);
                    break;
                }
                 case "save_new_contact":{
                     System.out.println("save");
                     LinkedTreeMap userObj = (LinkedTreeMap) map.get("user");
//                     System.out.println(String.valueOf(userObj.get("fname")));
//                     System.out.println(userObj);
                     User user = new User(
                     String.valueOf(userObj.get("fname")),
                     String.valueOf(userObj.get("lname")),
                     String.valueOf(userObj.get("CountryCode")),
                     String.valueOf(userObj.get("ContactNumber")));
                     Map<String,Object> envelop = UserServive.saveNewContact(userId,user);
                     ChatService.sendToUser(userId, envelop);
                     
                     Map<String,Object> e = UserServive.getAllUsers(userId);
                     ChatService.sendToUser(userId, e);
                    break;
                 }
                 case "set_user_profile":
                     Map<String,Object> envelop = UserServive.getMyProfiledata(userId);
                     ChatService.sendToUser(userId, envelop);
                    break;
                default:
                    //throw new AssertionError();
                    System.out.println("Ignore unknown client type" + type);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}

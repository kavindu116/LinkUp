package soket;

import Entity.Chat;
import Entity.FriendList;
import Entity.Status;
import Entity.User;
import Util.HibernateUtil;
import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import java.io.File;

import java.io.IOException;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import javax.websocket.Session;
import org.hibernate.Criteria;
import org.hibernate.Transaction;
import org.hibernate.criterion.Criterion;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import soket.ChatSummary;

public class ChatService {

    private static final ConcurrentHashMap<Integer, Session> SESSIONS = new ConcurrentHashMap<>();
    private static final Gson GSON = new GsonBuilder().setDateFormat("yyyy-MM-dd'T'HH:mm:ss").create();
    public static final String URL = "https://togdm-111-223-187-75.a.free.pinggy.link"; // ngrok proxy url

    public static void register(int userId, Session session) {
        SESSIONS.put(userId, session);
    }
    public static void unregister(int userId) {
        SESSIONS.remove(userId);
    }

    public static void sendToUser(int userId, Object payload) {
        Session ws = SESSIONS.get(userId);
        if (ws != null && ws.isOpen()) {
            try {
                System.out.println(GSON.toJson(payload));
                ws.getBasicRemote().sendText(GSON.toJson(payload));
            } catch (IOException e) {
                e.printStackTrace();
            }
        }
    }

    public static List<ChatSummary> getFriendChatsForUser(int userId) {
        org.hibernate.Session session = HibernateUtil.getSessionFactory().openSession();
        try {
            Criteria friendListCriteria = session.createCriteria(FriendList.class);
            friendListCriteria.add(Restrictions.eq("user_id.id", userId));
            friendListCriteria.add(Restrictions.eq("status", Status.ACTIVE));
            List<FriendList> friendList = friendListCriteria.list();// my friends list

            Map<Integer, ChatSummary> map = new LinkedHashMap<>();
            for (FriendList fl : friendList) {
                User myFriend = fl.getFriend_id();
                Criteria c1 = session.createCriteria(Chat.class);
                Criterion rest1 = Restrictions.and(Restrictions.eq("from.id", userId),
                        Restrictions.eq("to.id", myFriend.getId()));
                Criterion rest2 = Restrictions.and(Restrictions.eq("from.id", myFriend.getId()),
                        Restrictions.eq("to.id", userId));
                Criterion rest3 = Restrictions.or(rest1, rest2);
                c1.add(rest3);
                c1.addOrder(Order.desc("updatedAt"));

                List<Chat> chats = c1.list();
                if (!chats.isEmpty()) {
                    int unread = 0;
                    for (Chat c : chats) {
                        if (c.getFrom().getId() == myFriend.getId() && c.getTo().getId() == userId
                                && c.getStatus().equals(Status.DELEVERD)) {
                            unread += 1;
                        }
                    }

                    if (!map.containsKey(myFriend.getId())) {

                        String profileImage = ProfileService.getProfileUrl(myFriend.getId());

                        map.put(myFriend.getId(), new ChatSummary(
                                myFriend.getId(),
                                myFriend.getFname() + " " + myFriend.getLname(),
                                chats.get(0).getMessage(),
                                chats.get(0).getUpdatedAt(),
                                unread,
                                profileImage
                        ));
                        // Base path where images are stored (same logic as in your servlet)
//                        String basePath = "C:\\Users\\Shaik Sameer\\OneDrive\\Documents\\NetBeansProjects\\ChatApp-Sir\\web\\profile-image";
//
//                        String imagePath = basePath + File.separator + myFriend.getId() + File.separator + "profile1.png";
//                        System.out.println(imagePath);
//                        File imageFile = new File(imagePath);
//
//                        String profileImageUrl;
//                        if (imageFile.exists()) {
//                            // File exists → use profile image
//                            profileImageUrl = URL + "/ChatApp-Sir/profile-image/" + myFriend.getId() + "/profile1.png";
//                        } else {
//                            // File missing → use default image
//                            profileImageUrl = "";
//                        }
//                        
//                         map.put(myFriend.getId(), new ChatSummary(
//                               myFriend.getId(),
//                                myFriend.getFname() + " " + myFriend.getLname(),
//                               chats.get(0).getMessage(),
//                                chats.get(0).getUpdatedAt(),
//                               unread,
//                               profileImageUrl
//                               
//                        ));

                    }
                }
            }

            return new ArrayList<>(map.values());
        } finally {
            session.close();
        }
    }

    public static void deliverChat(Chat chat) {
        org.hibernate.Session session = HibernateUtil.getSessionFactory().openSession();
        Transaction tr = session.beginTransaction();
        session.persist(chat);
        tr.commit();
        session.close();

        Map<String, Object> envelope = new HashMap<>();
        envelope.put("type", "chat");
        envelope.put("payload", chat);

        sendToUser(chat.getTo().getId(), envelope);
        sendToUser(chat.getFrom().getId(), envelope);

        sendToUser(chat.getTo().getId(), friendListEnvelope(getFriendChatsForUser(chat.getTo().getId())));
        sendToUser(chat.getFrom().getId(), friendListEnvelope(getFriendChatsForUser(chat.getFrom().getId())));
    }

    public static Map<String, Object> friendListEnvelope(List<ChatSummary> list) {
        Map<String, Object> envelope = new HashMap<>();
        envelope.put("type", "friend_list");
        envelope.put("payload", list);
        return envelope;
    }

    public static List<Chat> getChatHistory(int userId, int friendId) {

        System.out.println("ok");
        org.hibernate.Session session = HibernateUtil.getSessionFactory().openSession();
        try {
            Criteria c = session.createCriteria(Chat.class);
            c.add(Restrictions.or(
                    Restrictions.and(
                            Restrictions.eq("from.id", userId),
                            Restrictions.eq("to.id", friendId)
                    ),
                    Restrictions.and(
                            Restrictions.eq("from.id", friendId),
                            Restrictions.eq("to.id", userId)
                    )
            ));
            c.addOrder(Order.desc("createdAt"));
            List<Chat> list = c.list();

            Transaction tr = session.beginTransaction();
            for (Chat chat : list) {
                if (chat.getFrom().getId() == friendId && chat.getTo().getId() == userId
                        && chat.getStatus() == Status.DELEVERD) {
                    System.out.println(chat.getStatus());
                    chat.setStatus(Status.READ);
                    session.update(chat);
                }
            }
            tr.commit();
            return list;
        } finally {
            session.close();
        }
    }

    public static Map<String, Object> singleChatEnvelop(List<Chat> chats) {
        Map<String, Object> envelop = new HashMap<>();
        envelop.put("type", "single_chat");
        envelop.put("payload", chats);
        return envelop;
    }

    public static void saveNewChat(int userId, int friendId, String messasge) {
        org.hibernate.Session session = HibernateUtil.getSessionFactory().openSession();
        Transaction tr = session.beginTransaction();
        User me = (User) session.get(User.class, userId);
        User friend = (User) session.get(User.class, friendId);

        //see if i have a friend
        Criteria c1 = session.createCriteria(FriendList.class);
        c1.add(Restrictions.and(Restrictions.eq("user_id", me),
                Restrictions.eq("friend_id", friend)));
        
        FriendList fl1 = (FriendList) c1.uniqueResult();
        
        if(fl1 == null){
           FriendList friend1 = new FriendList();
           friend1.setFriend_id(friend);
           friend1.setUser_id(me);
           friend1.setStatus(Status.ACTIVE);
           session.save(friend1);
        }
        
        Criteria c2 = session.createCriteria(FriendList.class);
        c2.add(Restrictions.and(Restrictions.eq("user_id", friend),
                Restrictions.eq("friend_id", me)));
        
        FriendList fl2 = (FriendList) c2.uniqueResult();
        
        if(fl2 == null){
           FriendList friend1 = new FriendList();
           friend1.setFriend_id(me);
           friend1.setUser_id(friend);
           friend1.setStatus(Status.ACTIVE);
           session.save(friend1);
        }

        Chat chat = new Chat();
        chat.setFrom(me);
        chat.setTo(friend);
        chat.setMessage(messasge);
        chat.setCreatedAt(new Date());
        chat.setUpdatedAt(new Date());
        chat.setFiles("FILE:");
        session.save(chat);
        tr.commit();
        session.close();

        Map<String, Object> envelop = new HashMap<>();
        envelop.put("type", "new_message");
        envelop.put("payload", chat);

        //update both side single chat
        ChatService.sendToUser(chat.getFrom().getId(), envelop);
        ChatService.sendToUser(chat.getTo().getId(), envelop);

        //update both side home screen
        List<ChatSummary> fromList = ChatService.getFriendChatsForUser(chat.getFrom().getId());
        List<ChatSummary> toList = ChatService.getFriendChatsForUser(chat.getTo().getId());

        Map<String, Object> fromMap = ChatService.friendListEnvelope(fromList);//from
        Map<String, Object> toMap = ChatService.friendListEnvelope(toList);//to

        ChatService.sendToUser(chat.getFrom().getId(), fromMap);
        ChatService.sendToUser(chat.getTo().getId(), toMap);
    }
}

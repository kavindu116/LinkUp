package soket;

import Entity.Chat;
import Entity.FriendList;
import Entity.Status;
import Entity.User;
import Util.HibernateUtil;
import com.google.gson.JsonObject;
import dto.UserDTO;
import java.io.IOException;
import java.net.HttpURLConnection;
import java.net.URI;
import java.net.URISyntaxException;
import java.net.URL;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.hibernate.Criteria;
import org.hibernate.HibernateException;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Criterion;
import org.hibernate.criterion.Restrictions;

public class UserServive {

    private static void updateStatus(Status status, int userId) {
        Session s = HibernateUtil.getSessionFactory().openSession();
        User me = (User) s.get(User.class, userId);
        me.setStatus(status);
        me.setUpdatedAt(new Date());
        s.update(me);
        s.beginTransaction().commit();
    }

    public static void updateLogInStatus(int userId) {
        updateStatus(Status.ONLINE, userId);
    }

    public static void updateLogOutStatus(int userId) {
        updateStatus(Status.OFFLINE, userId);
    }

    public static void updateFriendChatStatus(int userId) {
        System.out.println(userId);
        Session s = HibernateUtil.getSessionFactory().openSession();
        Criteria c1 = s.createCriteria(FriendList.class);
        c1.add(Restrictions.eq("user_id.id", userId));
        c1.add(Restrictions.eq("status", Status.ACTIVE));

        List<FriendList> myfriends = c1.list();

        Transaction tr = s.beginTransaction();

        for (FriendList myfriend : myfriends) {
            User me = myfriend.getUser_id();
            User friend = myfriend.getFriend_id();

            if (me.getStatus().equals(Status.ONLINE)) {
                Criteria c2 = s.createCriteria(Chat.class);
                Criterion rest1 = Restrictions.and(Restrictions.eq("from", friend),
                        Restrictions.eq("to", me), Restrictions.eq("status", Status.SEND));

                c2.add(rest1);
                List<Chat> chats = c2.list();

                for (Chat chat : chats) {
                    chat.setStatus(Status.DELEVERD);
                    chat.setUpdatedAt(new Date());
                    s.update(chat);
                }
            }
        }
        tr.commit();
        s.close();

    }

    public static Map<String, Object> getFriendData(int friendId) {//single chat headerData

        Session s = HibernateUtil.getSessionFactory().openSession();
        User friend = (User) s.get(User.class, friendId);

        Map<String, Object> envelop = new HashMap<>();
        envelop.put("type", "friend_data");
        envelop.put("payload", friend);
        return envelop;

    }

    public static Map<String, Object> getAllUsers(int userId) {
        try {
            Session s = HibernateUtil.getSessionFactory().openSession();

            Map<String, Object> map = new HashMap<>();

            List<UserDTO> userDTOs = new ArrayList<>();

            Criteria c1 = s.createCriteria(FriendList.class);
            c1.add(Restrictions.eq("user_id.id", userId));

            c1.add(Restrictions.eq("status", Status.ACTIVE));
            List<FriendList> myFriendList = c1.list();

            for (FriendList myfrind : myFriendList) {

                User user = myfrind.getFriend_id();

                UserDTO dto = new UserDTO();
                dto.setId(user.getId());
                dto.setFname(user.getFname());
                dto.setLname(user.getLname());
                dto.setDispayName(myfrind.getDisplayName());
                dto.setCountryCode(user.getCountryCode());
                dto.setContactNumber(user.getContactNumber());
                dto.setProfileImage(ProfileService.getProfileUrl(user.getId()));
                dto.setCreatedAt(user.getCreatedAt());
                dto.setUpdatedAt(user.getUpdatedAt());
                dto.setStatus(myfrind.getStatus());

                userDTOs.add(dto);

            }
            s.close();
            map.put("type", "all_users");
            map.put("payload", userDTOs);

            return map;

        } catch (HibernateException e) {
            throw new RuntimeException();
        }

    }

    public static Map<String, Object> saveNewContact(int myId, User user) {
        Session s = HibernateUtil.getSessionFactory().openSession();
        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", Boolean.FALSE);

        Criteria c1 = s.createCriteria(User.class);
        c1.add(Restrictions.and(Restrictions.eq("CountryCode", user.getCountryCode()),
                Restrictions.eq("ContactNumber", user.getContactNumber())));
        User u1 = (User) c1.uniqueResult();
        if (u1 == null) {
            responseObject.addProperty("message", "This User not In Chat app");
        } else {
            User me = (User) s.get(User.class, myId);

            Criteria c2 = s.createCriteria(FriendList.class);
            c2.add(Restrictions.and(Restrictions.eq("user_id", me),
                    Restrictions.eq("friend_id", u1)));

            FriendList friendList = (FriendList) c2.uniqueResult();
            responseObject.addProperty("status", Boolean.TRUE);

            if (friendList == null) {
                FriendList fl1 = new FriendList(me, u1, user.getFname() + " " + user.getLname());
                s.save(fl1);
                responseObject.addProperty("message", "This User Added to friend List");

            } else {
                friendList.setDisplayName(user.getFname() + " " + user.getLname());
                s.update(friendList);
                responseObject.addProperty("message", "This User Alredy in friend List");
            }

        }

        s.beginTransaction().commit();
        s.close();
        Map<String, Object> map = new HashMap<>();
        map.put("type", "new_friend_contact");
        map.put("payload", responseObject);

        return map;
    }

    public static Map<String, Object> getMyProfiledata(int userId) {
        Session s = HibernateUtil.getSessionFactory().openSession();
        User user = (User) s.get(User.class, userId);
        UserDTO dto = new UserDTO();
        dto.setFname(user.getFname());
        dto.setLname(user.getLname());
        dto.setCountryCode(user.getCountryCode());
        dto.setContactNumber(user.getContactNumber());
        dto.setProfileImage(ProfileService.getProfileUrl(userId));
        
        s.close();
        Map<String,Object> map = new HashMap<>();
        map.put("type", "user_profile");
        map.put("payload", dto);
        return map;
        
    }
}

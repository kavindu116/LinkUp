package controller;

import Entity.User;
import Util.HibernateUtil;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;

@WebServlet(name = "logInController", urlPatterns = {"/logInController"})
public class logInController extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        Gson gson = new Gson();
        JsonObject signIn = gson.fromJson(request.getReader(), JsonObject.class);

        String phoneNo = signIn.get("contactNumber").getAsString();
        String contryCode = signIn.get("countryCode").getAsString();

        System.out.println(phoneNo);
        System.out.println(contryCode);

        Session s = HibernateUtil.getSessionFactory().openSession();
       
        Criteria c1 = s.createCriteria(User.class);
        c1.add(Restrictions.eq("ContactNumber", phoneNo));
        c1.add(Restrictions.eq("CountryCode", contryCode));
        User user = (User) c1.uniqueResult();
        JsonObject responseObject = new JsonObject();

        responseObject.addProperty("status", Boolean.FALSE);
        if (user == null) {
            responseObject.addProperty("message", "Canot find User.please SignUp Frist.");
        } else {
            User userdata = (User) s.get(User.class, user.getId());
            int userId = userdata.getId();

            responseObject.addProperty("status", Boolean.TRUE);
            responseObject.addProperty("userId", userId);
        }

        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));

    }

}

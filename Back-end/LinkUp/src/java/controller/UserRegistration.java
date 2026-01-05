
package controller;

import Entity.User;
import Util.HibernateUtil;
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Date;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.Part;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import soket.ProfileService;

@MultipartConfig
@WebServlet(name = "UserRegistration", urlPatterns = {"/UserRegistration"})
public class UserRegistration extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
       System.out.println("ok");
        String fristname = request.getParameter("fristName");
        String lastName = request.getParameter("lastName");
        String countryCode = request.getParameter("countruCode");
        String contactNumber = request.getParameter("contactNumber");
      Part profileImage = request.getPart("profileImage");
        System.out.println(fristname);
        Gson gson = new Gson();

        JsonObject responseObject = new JsonObject();
        responseObject.addProperty("status", Boolean.FALSE);

        if (fristname.isEmpty()) {
            responseObject.addProperty("message", "Frist Name can not be Empty");
        } else if (lastName.isEmpty()) {
            responseObject.addProperty("message", "Last Name can not be Empty");
        } else if (countryCode.isEmpty()) {
            responseObject.addProperty("message", "Contry Code can not be Empty");
        } else if (contactNumber.isEmpty()) {
            responseObject.addProperty("message", "Contact Number can not be Empty");
//        } else if (profileImage == null) {
//            responseObject.addProperty("message", "please Select a profile Image");
      } else {
            Session s = HibernateUtil.getSessionFactory().openSession();
            Criteria c = s.createCriteria(User.class);
            c.add(Restrictions.eq("ContactNumber", contactNumber));
            c.add(Restrictions.eq("CountryCode", countryCode));

            User user = (User) c.uniqueResult();

            if (user != null) {
                responseObject.addProperty("message", "This Contact number is alredy exsists.");
            } else {
                user = new User();
                user.setFname(fristname);
                user.setLname(lastName);
                user.setCountryCode(countryCode);
                user.setContactNumber(contactNumber);
                user.setCreatedAt(new Date());
                user.setUpdatedAt(new Date());
                int id = (int) s.save(user);
                s.beginTransaction().commit();

                s.close();

                responseObject.add("user", gson.toJsonTree(user));

                new ProfileService().saveProfile(request, id);

                responseObject.addProperty("status", Boolean.TRUE);
                responseObject.addProperty("userId", id);
            }

        }
        response.setContentType("application/json");
        response.getWriter().write(gson.toJson(responseObject));

    }

  
}

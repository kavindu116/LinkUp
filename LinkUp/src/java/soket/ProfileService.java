
package soket;

import java.io.File;
import java.io.IOException;
import java.net.HttpURLConnection;
import java.net.URI;
import java.net.URISyntaxException;
import java.net.URL;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import javax.servlet.ServletException;
import javax.servlet.annotation.MultipartConfig;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.Part;

@MultipartConfig
public class ProfileService {
    //work with serverlets
    public boolean saveProfile(HttpServletRequest request,int userId) throws IOException, ServletException{
      
        Part profileImage = request.getPart("profileImage");
        
         //image uploding
                String appPath = request.getServletContext().getRealPath(""); //  = C:\Users\Shaik Sameer\OneDrive\Documents\NetBeansProjects\SmartTrade\build\web|#]

                String newPath = appPath.replace("build\\web", "web\\profile-image"); // = C:\Users\Shaik Sameer\OneDrive\Documents\NetBeansProjects\SmartTrade\web\product-images

                File profileFolder = new File(newPath, String.valueOf(userId));
                if(!profileFolder.exists()){
                     profileFolder.mkdir();
                }
               

                File file1 = new File(profileFolder, "profile1.png");
                Files.copy(profileImage.getInputStream(), file1.toPath(), StandardCopyOption.REPLACE_EXISTING);
                //image uploding
        
        return true;
        
    }
    //work with websoket
    public static String  getProfileUrl(int userId){
        try {
             URL url = new URI("http://localhost:8080/LinkUp/profile-image/"+userId+"/profile1.png").toURL();
                HttpURLConnection connection = (HttpURLConnection) url.openConnection();
                connection.setRequestMethod("HEAD");
                int responseCode = connection.getResponseCode();
                connection.connect();

                String profile;
                
                if (responseCode == HttpURLConnection.HTTP_OK) {
                    System.out.println("Yes");
                    profile = ChatService.URL+"/LinkUp/profile-image/"+userId+"/profile1.png";
                } else {
                    profile  = "";
                    System.out.println("No");

                }
                return profile;
        } catch (IOException|URISyntaxException e) {
            return "";
        }
    }
}

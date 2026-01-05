
package Entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.EnumType;
import javax.persistence.Enumerated;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "user")       
public class User extends BaseEntity{
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;
    
    @Column(name = "fname",length = 45,nullable = false)
    private String fname;
    
    @Column(name = "lname",length = 45,nullable = false)
    private String lname;
    
    @Column(name = "country_code",length = 5,nullable = false)
    private String CountryCode;
    
    @Column(name = "contact_number",length = 45,nullable = false)
    private String ContactNumber;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status",length = 45)
    private Status status = Status.ONLINE;

    public User(String fname, String lname, String CountryCode, String ContactNumber) {
        this.fname = fname;
        this.lname = lname;
        this.CountryCode = CountryCode;
        this.ContactNumber = ContactNumber;
    }
    
    

    public User() {
    }
    
    

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getFname() {
        return fname;
    }

    public void setFname(String fname) {
        this.fname = fname;
    }

    public String getLname() {
        return lname;
    }

    public void setLname(String lname) {
        this.lname = lname;
    }

    public String getCountryCode() {
        return CountryCode;
    }

    public void setCountryCode(String CountryCode) {
        this.CountryCode = CountryCode;
    }

    public String getContactNumber() {
        return ContactNumber;
    }

    public void setContactNumber(String ContactNumber) {
        this.ContactNumber = ContactNumber;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }
}

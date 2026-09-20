package com.tight.coupling;

public class UserDatabase {

    public String getUserDetails() {
        //irirectly access db here
        return "User Details From Database";
    }
}

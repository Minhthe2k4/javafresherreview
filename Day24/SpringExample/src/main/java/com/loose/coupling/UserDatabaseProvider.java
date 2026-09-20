package com.loose.coupling;

public class UserDatabaseProvider implements UserDataProvider {


    @Override
    public String getUserDetails() {
        //irirectly access db here
        return "User Details From Database";
    }
}

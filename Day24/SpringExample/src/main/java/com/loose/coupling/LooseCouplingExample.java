package com.loose.coupling;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class LooseCouplingExample {

    static void main() {
        UserDataProvider databaseProvdier = new UserDatabaseProvider();
        UserManager userManagerWithDB = new UserManager(databaseProvdier);
        System.out.println(userManagerWithDB.getUserInfo());


        UserDataProvider webServiceProvider = new WebServiceDataProvider();
        UserManager userManagerWithWebService = new UserManager(webServiceProvider);
        System.out.println(userManagerWithWebService.getUserInfo());

        UserDataProvider newDatabase = new NewDatabaseProvider();
        UserManager userManagerWithNewDB = new UserManager(newDatabase);
        System.out.println(userManagerWithNewDB.getUserInfo());





    }
}

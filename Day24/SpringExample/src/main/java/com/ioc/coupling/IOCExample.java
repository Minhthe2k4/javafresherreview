package com.ioc.coupling;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class IOCExample {

    static void main() {


        ApplicationContext context = new ClassPathXmlApplicationContext("applicationIOCLooseCouplingExample.xml");


        UserManager userManagerForNewDatabaseProvider = (UserManager) context.getBean("userManagerForNewDatabaseProvider");
        System.out.println(userManagerForNewDatabaseProvider.getUserInfo());

        UserManager userManagerForUserDatabaseProvider = (UserManager) context.getBean("userManagerForUserDatabaseProvider");
        System.out.println(userManagerForUserDatabaseProvider.getUserInfo());

        UserManager userManagerForWebServiceDataProvider = (UserManager) context.getBean("userManagerForWebServiceDataProvider");
        System.out.println(userManagerForWebServiceDataProvider.getUserInfo());



    }
}

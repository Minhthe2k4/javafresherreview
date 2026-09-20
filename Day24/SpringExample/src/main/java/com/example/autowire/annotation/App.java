package com.example.autowire.annotation;

import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class App {
    static void main() {
//        when using xml file - old method
//        ApplicationContext context = new ClassPathXmlApplicationContext("applicationComponentScanDemo.xml");
//        Employee employee = (Employee) context.getBean("employee");
//        System.out.println(employee.toString());


        ApplicationContext context = new AnnotationConfigApplicationContext(AppConfig.class);
        Employee employee = (Employee) context.getBean("employee");
        System.out.println(employee.toString());

        Manager manager = (Manager) context.getBean("manager");
        System.out.println(manager.toString());

    }
}

package com.example.componentscan;

import com.example.autowire.constructor.Car;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class App {
    static void main() {

        ApplicationContext context = new ClassPathXmlApplicationContext("applicationComponentScanDemo.xml");
        Employee employee = (Employee) context.getBean("employee1");
        System.out.println(employee.toString());
    }
}

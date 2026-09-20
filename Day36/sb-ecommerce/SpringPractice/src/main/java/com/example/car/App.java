package com.example.car;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class App {
    public static void main(String[] args) {
        ApplicationContext context = new ClassPathXmlApplicationContext("carContext.xml");
        Car car = context.getBean("myCar", Car.class);
        car.drive();
    }
}

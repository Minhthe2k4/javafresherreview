package com.example.autowire.name;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class App {
    static void main() {
        ApplicationContext context = new ClassPathXmlApplicationContext("autowireByName.xml");
        Car car = (Car) context.getBean("myCar");
        car.displayDetails();
    }
}

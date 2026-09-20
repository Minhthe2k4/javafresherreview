package com.example.student;

import org.springframework.context.ApplicationContext;
import org.springframework.context.support.ClassPathXmlApplicationContext;

public class App {
    public static void main(String[] args) {
        ApplicationContext context = new ClassPathXmlApplicationContext("studentContext.xml");
        Student student = context.getBean("myStudent", Student.class);
        System.out.println(student);
    }
}

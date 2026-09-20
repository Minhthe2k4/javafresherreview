package org.example;

import java.util.ArrayList;
import java.util.Collections;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    public static void main(String[] args) {
//        Greeting greeting = () -> System.out.println("Hello java");
//
//        greeting.sayHello();

//        Calculator calculator = (a, b) -> System.out.println(a + b);
//
//        calculator.add(5, 6);

//          Printer printer = (msg) -> System.out.println(msg);
//
//          printer.print("Hello ca nha");
//

//        ArrayList<String> names = new ArrayList<>();
//        names.add("An");
//        names.add("Binh");
//        names.add("Cuong");
//
//        names.forEach(name -> System.out.println(name));

//        names.forEach(System.out::println);

//        ArrayList<Integer> numbers =  new ArrayList<>();
//        numbers.add(10);
//        numbers.add(5);
//        numbers.add(20);
//        numbers.add(15);
//
//
//
//        Collections.sort(numbers, ((o1, o2) -> o1 - o2));
//
//        numbers.forEach(number -> System.out.println(number));

        ArrayList<Student> students = new ArrayList<>();
        students.add(new Student("An", 20, 3.5));
        students.add(new Student("Binh", 22, 3.8));
        students.add(new Student("Cuong", 19, 3.2));


//        Collections.sort(students, (s1, s2) -> Double.compare(s1.getGpa(), s2.getGpa()));

        Collections.sort(students, (s1, s2) -> Double.compare(s2.getGpa(), s1.getGpa()));



        students.forEach(student -> System.out.println(student));
    }
}
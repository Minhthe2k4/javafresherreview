package org.example;

import java.util.ArrayList;
import java.util.List;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {

//    public static void printList(List<?> list) {
//        System.out.println(list);
//    }
    public static void main(String[] args) {
//        Box<String> box = new Box<>("Java Core");
//        System.out.println(box.getValue());
//        Box.printData(box.getValue());

//        Box<Integer> number = new Box<>(100);
//        System.out.println(number.getValue());
//        Box.printData(number.getValue());

//        Pair<String, Integer> value = new Pair<String, Integer>("Trung", 9);
//        System.out.println("Name: " + value.getName());
//        System.out.println("GPA: " + value.getScore());

//        ArrayList<Integer> integers = new ArrayList<>();
//        integers.add(15);
//        printList(integers);
//
//
//        ArrayList<String> strings = new ArrayList<>();
//        strings.add("Hello chung may");
//        printList(strings);


        Repository<Student> repository = new Repository<>();
        repository.add(new Student("The", 21, 9.2));
        repository.add(new Student("Trung", 23, 9.3));

        repository.displayAll();
    }
}
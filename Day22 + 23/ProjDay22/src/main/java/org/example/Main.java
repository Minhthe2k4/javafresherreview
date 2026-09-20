package org.example;

import org.w3c.dom.ls.LSOutput;

import java.util.*;
import java.util.stream.Collectors;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        //Stream API is a powerful feature in Java that allows you to process collections of data in a functional style.
        //It helps to write more concise and readable code by providing a set of methods to perform operations like filtering, mapping, and reducing data.
        //.stream(): change a collection into a stream
        //.filter(): filter elements based on a condition
        //.map(): transform elements into another form
        //.collect(): collect the results into a new collection
        //.count(): count the number of elements in the stream
        //.findFirst(): find the first element in the stream that
        // matches a condition
        //.anyMatch(): check if any element in the stream matches a condition
        // => check the existence of an element in the
        // stream that satisfies a given condition => true or false
        //.allMatch(): check if all elements in the stream match
        // a condition => true or false
        //.max(): find the maximum element in the stream based on a comparator
        //.min(): find the minimum element in the stream based on a comparator
        //.mapToInt(): transform elements into an IntStream
        //.average(): calculate the average of elements in an IntStream
        //.foreach()
        //.sorted(): sort the elements in the stream -> ascending sort
        //.sorted(Collections.reverseOrder())
        // based on a comparator
        //.limit(num): take the first num elements in the stream
        //.skip(num): skip the first num elements in the stream
        //.distinct(): remove duplicate elements from the stream
        //.noneMatch()

        //.reduce(): perform a reduction operation
        // on the elements in the stream -> combine elements into
        // a single result

        //groupingBy(): group based on conditions
//       Ex:  Map<Integer,List<Student>> result =
//                students.stream()
//                        .collect(
//                                Collectors.groupingBy(
//                                        Student::getAge
//                                ));


        //partitioningBy(): divide into two groups
        //first group: satisfy the conditions
        //second group: not include in the conditions

//        Map<Boolean,List<Student>> result =
//                students.stream()
//                        .collect(
//                                Collectors.partitioningBy(
//                                        student->student.getGpa()>=8
//                                ));


        ArrayList<Integer> numbers = new ArrayList<>();
        numbers.add(10);
        numbers.add(15);
        numbers.add(8);
        numbers.add(20);
        numbers.add(20);
        numbers.add(5);

//        numbers.stream()
//                .sorted()
//                .forEach(num -> System.out.println(num));


//        numbers.stream()
//                .sorted(Collections.reverseOrder())
//                .forEach(System.out::println);


//        numbers.stream()
//                .limit(3)
//                .forEach(System.out::println);

//        numbers.stream()
//                .skip(2)
//                .forEach(System.out::println);

//        numbers.stream()
//                .distinct()
//                .forEach(System.out::println);

//        Optional<Integer> number = numbers.stream()
//                .filter(num -> num > 10)
//                .findFirst();
//
//        System.out.println(number);

//        Optional<Integer> result = numbers.stream()
//                .reduce((a, b) -> a + b);
//
//        System.out.println(result);

        ArrayList<Student> students = new ArrayList<>();
        students.add(new Student("The", 20, 9.7));
        students.add(new Student("Thanh", 27, 9.6));
        students.add(new Student("Trung", 10, 4.7));
        students.add(new Student("Phu", 29, 8.5));
        students.add(new Student("Thuan", 30, 10.0));

//        students.stream()
//                .sorted((s1, s2) -> Double.compare(s2.getGpa(), s1.getGpa()))
//                .forEach(System.out::println);

//        students.stream()
//                .sorted((s1, s2) -> Double.compare(s2.getGpa(), s1.getGpa()))
//                .limit(3)
//                .forEach(System.out::println);

//        Map<Integer, List<Student>> stu = students.stream()
//                .collect(
//                        Collectors.groupingBy(student -> student.getAge())
//                );
//
//        stu.forEach((key, value) -> {
//            System.out.println(key + "tuoi");
//            System.out.println(value);
//        });

//        Map<Boolean, List<Student>> stu = students.stream()
//                .collect(
//                        Collectors.partitioningBy(student -> student.getGpa() >= 8)
//                );
//
//        stu.forEach((key, value) -> {
//            System.out.println(key);
//            System.out.println(value);
//        });









    }
}

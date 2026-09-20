package org.example;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    public static void main(String[] args) {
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
        //.sorted(): sort the elements in the stream
        // based on a comparator
        //.limit(num): limit the number of elements in the stream
        //.skip(num): skip the first num elements in the stream
        //.distinct(): remove duplicate elements from the stream
        //.reduce(): perform a reduction operation
        // on the elements in the stream -> combine elements into
        // a single result


        //TIP Press <shortcut actionId="ShowIntentionActions"/> with your caret at the highlighted text
        // to see how IntelliJ IDEA suggests fixing it.
        ArrayList<Integer> numbers = new ArrayList<>();
        numbers.add(10);
        numbers.add(15);
        numbers.add(20);
        numbers.add(25);

//        numbers.stream()
//                .filter(number -> number % 2 == 0)
//                .forEach(System.out::println);
//
//        System.out.println("-------------------");
//        long count = numbers.stream()
//                .filter(number -> number > 20)
//                .count();
//
//        System.out.println(count);
//
//        System.out.println("-------------------");
//        List<Integer> result = numbers.stream()
//                .filter(number -> number > 20)
//                .collect(Collectors.toList());
//
//        for(Integer number : result) {
//            System.out.println(number);
//        }

//        System.out.println("-------------------");
//        numbers.stream()
//                .map(number -> number * 2)
//                .forEach(System.out::println);

//        System.out.println("-------------------");
//        Boolean result = numbers.stream()
//                .anyMatch(number -> number == 30);
//        System.out.println(result);

//        Integer max = numbers.stream()
//                .max((s1, s2) -> s1.compareTo(s2))
//                .get();
//        System.out.println(max);

//        Integer min = numbers.stream()
//                .min((s1, s2) -> s1.compareTo(s2))
//                .get();
//        System.out.println(min);


        ArrayList<Students> students = new ArrayList<>();
        students.add(new Students("John", 20, 3.5));
        students.add(new Students("Alice", 22, 9.8));
        students.add(new Students("Bob", 19, 3.2));

//        students.stream()
//                .filter(student -> student.getGpa() >= 8.0)
//                .forEach(student -> System.out.println(student.getName() + " - GPA: " + student.getGpa()));

//        Students bestGPA = students.stream()
//                .max((student1, student2) -> Double.compare(student1.getGpa(), student2.getGpa()))
//                .orElse(null);

//        System.out.println("Student with the best GPA: " + bestGPA.getName() + " - GPA: " + bestGPA.getGpa());

//        double avg = students.stream()
//                .mapToDouble(student -> student.getGpa())
//                .average()
//                .orElse(0.0);
//
//        System.out.println("Average GPA: " + avg);








    }
}
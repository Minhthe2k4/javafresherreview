package org.example;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

public class Main {

    static Scanner scanner = new Scanner(System.in);


//    static void Menu() {
//        System.out.println("1. Them student");
//        System.out.println("2. Them teacher");
//        System.out.println("3. Hien thi tat ca");
//        System.out.println("4. Thoat");
//    }
//
//    static void addStudent(ArrayList<Person> person) {
//        System.out.println("Student Name: ");
//        String name = scanner.nextLine();
//        System.out.println("Student Age: ");
//        int age = scanner.nextInt();
//        System.out.println("GPA: ");
//        double gpa = scanner.nextDouble();
//        scanner.nextLine();
//
//        person.add(new Student(name, age, gpa));
//        System.out.println("Them thanh cong!");
//    }
//
//
//    static void addTeacher(ArrayList<Person> person) {
//        System.out.println("Teacher Name: ");
//        String name = scanner.nextLine();
//        System.out.println("Teacher Age: ");
//        int age = scanner.nextInt();
//        System.out.println("Salary: ");
//        Long salary = scanner.nextLong();
//        scanner.nextLine();
//
//        person.add(new Teacher(name, age, salary));
//        System.out.println("Them thanh cong!");
//    }
//
//
//    static void printList(ArrayList<Person> person) {
//        for(Person p: person) {
//                p.displayInfo();
//                System.out.println("===========================");
//        }
//    }



    public static void main(String[] args) {
        //Kiem tra kieu Object: instanceof
//        Object obj = new String("Hello");
//        if (obj instanceof String) {
//            System.out.println("obj is a String");
//        } else {
//            System.out.println("obj is not a String");
//        }


        //Downcasting: Ép kiểu Object về kiểu cụ thể
//        Person person = new Student("Alice", 20, "Computer Science");
//        if (person instanceof Student) {
//            Student student = (Student) person; // Downcasting
//            System.out.println("Student Name: " + student.getName());
//            System.out.println("Student Age: " + student.getAge());
//            System.out.println("Student Major: " + student.getMajor());
//        } else {
//            System.out.println("person is not a Student");
//        }


        //Bai 1/2/3/4/5/6/7/8/9
        //Bai 6
//        ArrayList<Person> person = new ArrayList<>();
//        person.add(new Student("The", 22, 8.5));
//        person.add(new Student("Trung", 27, 9.7));
//
//        person.add(new Teacher("Thanh", 24, 850000L));
//        person.add(new Teacher("Phan", 27, 980000L));
//
//
//        //Bai 7
//        int countStudent = 0, countTeacher = 0;
//        for (Person p : person) {
//            if (p instanceof Student) {
//                countStudent++;
//            } else if(p instanceof  Teacher) {
//                countTeacher++;
//            }
//        }
//
//        System.out.println("So luong sinh vien: " + countStudent);
//        System.out.println("So luong giao vien: " + countTeacher);
//
//
//        //Bai 8
//        //Khong an toan neu vi tri dung dau la teacher
//        //Student maxGpaStudent = (Student) person.get(0);
//        Student maxGpaStudent = null;
//
//
//        for (Person p : person) {
//            if (p instanceof Student) {
////                if (((Student) p).getGpa() > maxGpaStudent.getGpa()) {
////                    maxGpaStudent = ((Student) p);
////                }
//
//                Student student = (Student) p;
//                if (maxGpaStudent == null || student.getGpa() > maxGpaStudent.getGpa()) {
//                    maxGpaStudent = student;
//                }
//            }
//        }
//
//            System.out.println("Thong tin sinh vien co GPA cao nhat: ");
//        if(maxGpaStudent != null) {
//            System.out.println("Name: " + maxGpaStudent.getName());
//            System.out.println("Age: " + maxGpaStudent.getAge());
//            System.out.println("GPA: " + maxGpaStudent.getGpa());
//        } else {
//            System.out.println("Khong co sinh vien nao trong danh sach");
//        }
//            //Bai 9
//            Long totalSalary = 0L;
//            for (Person p : person) {
//                if (p instanceof Teacher) {
//                    totalSalary += ((Teacher) p).getSalary();
//                }
//            }
//
//            System.out.println("Tong luong cac giao vien la: " + totalSalary);
//
//            //Bai 10
//            while (true) {
//                Menu();
//                System.out.print("Chon lua chon: ");
//                int choice = scanner.nextInt();
//                scanner.nextLine();
//
//                switch (choice) {
//                    case 1:
//                        addStudent(person);
//                        break;
//                    case 2:
//                        addTeacher(person);
//                        break;
//                    case 3:
//                        printList(person);
//                        break;
//                    case 4:
//                        System.exit(0);
//                    default:
//                        System.out.println("Gia tri khong hop le, vui long nhap lai");
//                }
//            }

        ArrayList<Animal> animals = new ArrayList<>();
        animals.add(new Dog("Cho au My", 3));
        animals.add(new Dog("Cho Brazil", 6));
        animals.add(new Cat("Meo cam", 2));
        animals.add(new Cat("Meo mun", 4));

        int countDog = 0, countCat = 0;
        for(Animal animal: animals) {
            if(animal instanceof Dog) {
                countDog++;
            } else if(animal instanceof Cat) {
                countCat++;
            }
        }

        System.out.println("So luong cho: " + countDog);
        System.out.println("So luong meo: " + countCat);

        for(Animal animal: animals) {
            animal.makeSound();
        }



    }
}
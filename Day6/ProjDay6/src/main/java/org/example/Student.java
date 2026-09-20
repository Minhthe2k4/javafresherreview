package org.example;

public class Student {
    //Bai 1
//    private String name;
//    private String age;
//    static int count = 0;
//
//    public Student(){
//        count++;
//    }

    //Bai 6
//    final String studentCode = "2022605199";


    //Bai 7
//    private String name = "The";
//    private int age = 20;
//    private double gpa = 8.5;
//
//    @Override
//    public String toString() {
//        return "Student{" +
//                "name='" + name + '\'' +
//                ", age=" + age +
//                ", gpa=" + gpa +
//                '}';
//    }


    //Bai 9
//    private String name;
//    private int age;
//
//    public Student(String name, int age) {
//        this.name = name;
//        this.age = age;
//    }
//
//    @Override
//    public boolean equals(Object object) {
//        Student other = (Student) object;
//        return this.name.equals(other.name);
//    }


    //Bai 14
    private String name;
    private double gpa;

    public Student(String name, double gpa) {
        this.name = name;
        this.gpa = gpa;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public double getGpa() {
        return gpa;
    }

    public void setGpa(double gpa) {
        this.gpa = gpa;
    }

    @Override
    public String toString() {
        return "Student{" +
                "name='" + name + '\'' +
                ", gpa=" + gpa +
                '}';
    }
}

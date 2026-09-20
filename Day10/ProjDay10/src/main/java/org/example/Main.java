package org.example;


import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.lang.reflect.Array;
import java.lang.reflect.Field;
import java.security.spec.ECField;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {

    public static int GTLN(ArrayList<Integer> numbers) {
        int max = numbers.get(0);

        for(Integer num: numbers) {
            if(num > max) {
                max = num;
            }
        }
        return max;
    }


    public static boolean soNguyenTo(int n) {
        if(n < 2) return false;
        else {
            for(int i = 2; i * i <= n; i++) {
                if(n % i == 0) {
                    return false;
                }
            }
        }
        return true;
    }
    public static void main(String[] args) {
        //Bai 1
//        try {
//            FileWriter fileWriter = new FileWriter("hello.txt");
//            fileWriter.write("Hello Java");
//            fileWriter.close();
//            System.out.println("Da ghi vao file thanh cong");
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //Bai 2
//        try {
//            Scanner scanner = new Scanner(System.in);
//            FileWriter fileWriter = new FileWriter("names.txt");
//            System.out.print("Nhap ho ten: ");
//            fileWriter.write(scanner.nextLine());
//            fileWriter.close();
//
//            System.out.println("Ghi file thanh cong");
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //Bai 3
//        try {
//            Scanner scanner = new Scanner(System.in);
//            FileWriter fileWriter = new FileWriter("numbers.txt");
//            for (int i = 0; i < 5; i++) {
//                System.out.println("Nhap so thu " + (i + 1) + ": ");
//                fileWriter.write(scanner.nextLine());
//                fileWriter.write("\n");
//            }
//            fileWriter.close();
//            System.out.println("Ghi thanh cong");
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //Bai 4
//        try {
//            File file = new File("names.txt");
//            Scanner scanner = new Scanner(file);
//            while(scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                System.out.println(line);
//            }
//
//            scanner.close();
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //Bai 5
//        try {
//            File file = new File("numbers.txt");
//            Scanner scanner = new Scanner(file);
//            int count = 0;
//            while(scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                System.out.println(line);
//                count++;
//            }
//            scanner.close();
//            System.out.println("So dong trong file la: " + count);
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }



        //Bai 6
//        try {
//            File file = new File("words.txt");
//            Scanner scanner = new Scanner(file);
//
//            int count = 0;
//            while(scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                //String[] words = line.split(" "); Khong nen dung kieu nay => co the string k tuan theo " "
//                String[] words = line.split("\\s+").trim(); //Xoa khoang trang o dau va cuoi dong, sau do split theo khoang trang
//
//                for(String w: words) {
//                    count++;
//                }
//            }
//
//            System.out.println("Tong so tu co trong file la: " + count);
//
//
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //Bai 7
//        ArrayList<Student> students = new ArrayList<>();
//
//        Student s1 = new Student("An", 20, 8.5);
//        Student s2 = new Student("Binh", 21, 9.0);
//        Student s3 = new Student("Cuong", 22, 7.5);
//
//        students.add(s1);
//        students.add(s2);
//        students.add(s3);
//
//        try {
//            FileWriter fileWriter = new FileWriter("students.txt");
//
//            for(Student student: students) {
//                fileWriter.write(student.getName() + ", " + student.getAge() + ", " + student.getGpa());
//                fileWriter.write("\n");
//            }
//
//            fileWriter.close();
//            System.out.println("Ghi file thanh cong");
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //Bai 8
//        try {
//            File file = new File("students.txt");
//            Scanner scanner = new Scanner(file);
//
//            System.out.println("Thong tin cac sinh vien: ");
//            while(scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                String[] contents = line.split(", ");
//                System.out.println("Ho va ten: " + contents[0]);
//                System.out.println("Tuoi: " + contents[1]);
//                System.out.println("GPA: " + contents[2]);
//            }
//
//            scanner.close();
//            System.out.println("Da doc xong file");
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //P2 - Bai 5
//        try {
//            File file = new File("names2.txt");
//            Scanner scanner = new Scanner(file);
//
//            int count = 0;
//            while(scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                char[] chars = line.toCharArray();
//
//                for(char ch: chars) {
//                    count++;
//                }
//            }
//            scanner.close();
//            System.out.println("So luong ky tu trong file la: " + count);
//
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }

        //P2 - Bai 6
//        try {
//            File file = new File("numbers.txt");
//            Scanner scanner = new Scanner(file);
//
//            int total = 0;
//            while(scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                int newLine = Integer.parseInt(line);
//
//                total += newLine;
//            }
//
//            scanner.close();
//            System.out.println("Tong cua cac so trong file la: " + total);
//
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }

        //P2 - Bai 7
//        try {
//            File file = new File("numbers.txt");
//            Scanner scanner = new Scanner(file);
//
//            ArrayList<Integer> numbers = new ArrayList<>();
//
//            while (scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                int newLine = Integer.parseInt(line);
//                numbers.add(newLine);
//            }
//            scanner.close();
//
//            int maxNumber = GTLN(numbers);
//            System.out.println("Gia tri lon nhat la: " + maxNumber);
//
//
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //P2 - Bai 8
//            try {
//            File file = new File("numbers.txt");
//            Scanner scanner = new Scanner(file);
//
//            ArrayList<Integer> numbers = new ArrayList<>();
//
//            while (scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                int newLine = Integer.parseInt(line);
//                numbers.add(newLine);
//            }
//            scanner.close();
//
//            System.out.println("Danh sach cac so nguyen to la: ");
//            for(Integer num: numbers) {
//                if(soNguyenTo(num)) {
//                    System.out.println(num);
//                }
//            }
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //Bai 9: Khong hieu de

        //P2 - Bai 10
//        try {
//            File file = new File("java.txt");
//            Scanner scanner = new Scanner(file);
//
//
//            Scanner sc = new Scanner(System.in);
//            System.out.println("Nhap tu can tra cuu so lan xuat hien: ");
//            String foundWord = sc.nextLine();
//
//            int count = 0;
//            while(scanner.hasNextLine()) {
//                String line = scanner.nextLine();
//                String[] words = line.split(" ");
//
//                for (String w : words) {
//                    if (w.equalsIgnoreCase(foundWord)) {
//                        count++;
//                    }
//                }
//            }
//            scanner.close();
//
//            System.out.println("So lan xuat hien cua tu " + foundWord + " la: " + count);
//
//
//        } catch (Exception e) {
//            System.out.println(e.getMessage());
//        }


        //P2 - Bai 14


    }
}
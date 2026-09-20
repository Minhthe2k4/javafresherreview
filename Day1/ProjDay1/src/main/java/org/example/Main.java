package org.example;

import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {

//    static int add(int a, int b) {
//        return a + b;
//    }
//
//    static int subtract(int a, int b) {
//        return a - b;
//    }
//
//    static int multiply(int a, int b) {
//        return a * b;
//    }
//
//    static double divide(int a, int b) {
//        if (b == 0) {
//            return Double.NaN;
//        } else {
//            return (double) a/b;
//        }
//    }

//    static boolean isPrime(int n) {
//        if (n < 2) {
//            return false;
//        } else {
//            for (int i = 2; i <= Math.sqrt(n); i++) {
//                if (n % i == 0) {
//                    return false;
//                }
//            }
//        }
//        return true;
//    }

//    static long factorial(int n) {
//        if (n == 0 || n == 1) return 1;
//        else return n * factorial(n - 1);
//    }

//    static boolean soHoanHao(int n) {
//        int sum = 0;
//
//        for (int i = 1; i < n; i++) {
//            if(n % i == 0) {
//                sum = sum + i;
//            }
//        }
//
//        if(sum == n) {
//            return true;
//        } else {
//            return false;
//        }

//    public static int reverseNumber(int n) {
//        int reversed = 0;
//
//        while (n != 0) {
//            int digit = n % 10;
//            reversed = reversed * 10 + digit;
//            n = n /10;
//        }
//
//        return reversed;
//    }

    public static int fibonacci(int n) {
        if (n == 0) return 0;
        else if (n == 1) return 1;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }




    public static void main(String[] args) {
        //Bai 1
//        String name = "Nguyen minh the";
//        int age = 22;
//        double gpa = 3.5;
//        System.out.println("Name: " + name + "\n" + "Age: " + age + "\n" + "GPA: " + gpa);

        //Bai 2
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap so a: ");
//        int a = sc.nextInt();
//        System.out.print("Nhap so b: ");
//        int b = sc.nextInt();
//
//        System.out.println("Sum: " + (a + b));
//        System.out.println("Subtract: " + (a - b));
//        System.out.println("Multiply: " + (a * b));
//        if (b != 0) {
//            System.out.println("Divide: " + ((double)a / b));
//        } else {
//            System.out.println("Cannot divide by zero");
//        }

        //Bai 4
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhập điểm thi: ");
//        double score = sc.nextDouble();
//        if(score >= 8.0) {
//            System.out.println("Học sinh giỏi");
//        } else if (score >= 6.5) {
//            System.out.println("Học sinh khá");
//        } else if (score >= 5.0) {
//            System.out.println("Học sinh trung bình");
//        } else {
//            System.out.println("Học sinh yếu");
//        }

        //Bai 7
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap nam can xet: ");
//        int year = sc.nextInt();
//        if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) {
//            System.out.println(year + " là năm nhuận");
//        } else {
//            System.out.println(year + " không phải là năm nhuận");
//        }

        //Bai 10:
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap so nguyen duong n: ");
//        int n = sc.nextInt();
//        if (n < 0) {
//            System.out.println("Vui long nhap so nguyen duong");
//        } else {
//            int sum = 0;
//            for (int i = 1; i <= n; i++) {
//                sum = sum + i;
//            }
//            System.out.println("Tong cac so tu 1 den " + n + " la: " + sum);
//        }

        //Bai 11:
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap bang cuu chuong can in: ");
//        int n = sc.nextInt();
//        if(n < 0) {
//            System.out.println("Vui long nhap so nguyen duong");
//            return;
//        }
//        System.out.println("Bang cuu chuong " + n + ":");
//        for(int i = 1; i <= 10; i++) {
//            System.out.println(n + " x " + i + " = " + (n * i));
//        }

          //Bai 12:
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap n: ");
//        int n = sc.nextInt();
//        if (n < 2) {
//            System.out.println("n khong phai la so nguyen to");
//        } else {
//            boolean isSnt = true;
//            for (int i = 2; i <= Math.sqrt(n); i++) {
//                if(n % i == 0) {
//                    isSnt = false;
//                    break;
//                }
//            }
//            if(isSnt) {
//                System.out.println(n + " la so nguyen to");
//            } else {
//                System.out.println(n + " khong phai la so nguyen to");
//            }
//        }
        // Bai 13:
//        int a = 3, b = 5;
//        int sum = add(a, b);
//        int subtract = subtract(a, b);
//        int multiply = multiply(a, b);
//        double divide = divide(a, b);
//        System.out.println("Sum: " + sum);
//        System.out.println("Subtract: " + subtract);
//        System.out.println("Multiply: " + multiply);
//        System.out.println("Divide: " + divide);

        //Bai 14:
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap n: ");
//        int n = sc.nextInt();
//        if (isPrime(n)) {
//            System.out.println(n + " la so nguyen to");
//        } else {
//            System.out.println(n + " khong phai la so nguyen to");
//        }

        //Bai 15:
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhap n: ");
//        int n = sc.nextInt();
//
//        if(n < 0) {
//            System.out.println("Vui long nhap so nguyen duong");
//        } else {
//            long result = factorial(n);
//            System.out.println(n + "! = " + result);
//        }
//
//        Scanner sc = new Scanner(System.in);
//        System.out.println("Nhap n: ");
//        int n = sc.nextInt();
//        if(soHoanHao(n)) {
//            System.out.println(n + " la so hoan hao");
//        } else {
//            System.out.println(n + " khong phai la so hoan hao");
//        }

//        Scanner sc = new Scanner(System.in);
//        System.out.println("Nhap so can dao nguoc: ");
//        int n = sc.nextInt();
//        int soDaoNguoc = reverseNumber(n);
//        System.out.println("So dau nguoc cua " + n + " la: " + soDaoNguoc);
//
        Scanner sc = new Scanner(System.in);
        System.out.println("Nhap n: ");
        int n = sc.nextInt();

        for (int i = 0; i <= n; i++) {
            System.out.print(fibonacci(i) + " ");
        }
    }
}
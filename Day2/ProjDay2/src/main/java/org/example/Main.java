package org.example;


import java.util.Arrays;
import java.util.Scanner;

public class Main {

//    public static boolean soNguyenTo(int n) {
//        if(n < 2) {
//            return false;
//        }
//
//        for(int i = 2; i <= n/2; i++) {
//            if(n % i == 0) {
//                return false;
//            }
//        }
//        return true;
//    }

//    public static void soLonThuHai(int [] arr) {
//        int max = arr[0];
//        int secondMax = arr[1];
//
//
//        for (int i = 1; i < arr.length; i++) {
//            if(arr[i] > max) max = arr[i];
//        }
//
//        for (int j : arr) {
//            if (j > secondMax && j != max) {
//                secondMax = j;
//            }
//        }
//
//        System.out.println("Max = " + max);
//        System.out.println("Second max = " + secondMax);
//    }

//    public static int demNguyenAm(String s) {
//        int count = 0;
//        char[] nguyenAm = {'a', 'e', 'i', 'o', 'u'};
//        s = s.toLowerCase();
//        char[] sArr = s.toCharArray();
//        for(int i = 0; i < s.length(); i++) {
//            for (int j = 0; j < nguyenAm.length; j++) {
//                if (sArr[i] == nguyenAm[j]) {
//                    count++;
//
//                }
//            }
//        }
//        return count;
//    }
    public static void main(String[] args) {
//        Scanner sc = new Scanner(System.in);
//        System.out.print("Nhập số lượng phần tử: ");
//        int n = sc.nextInt();
//
//        int[] arr = new int[n];
//
//        System.out.println("Nhập các phần tử:");
//
//        for(int i = 0; i < arr.length; i++) {
//            System.out.print("Nhập phần tử thứ " + (i + 1) + ": ");
//            arr[i] = sc.nextInt();
//        }
//
//        int sum = 0;
//
//        for (int i = 0; i < arr.length; i++) {
//            sum = sum + arr[i];
//        }
//
//        System.out.println("Tổng phần tử là: " + sum);

//        int [] arr = {2, 4, 1, 10, 9};
//
//        int max = arr[0];
//
//        for(int i = 1; i < arr.length; i++) {
//            if (arr[i] > max) {
//                max = arr[i];
//            }
//        }
//
//        System.out.println("Max = " +  max);

//        int [] arr = {2, 4, 5, 7, 10, 11};
//        int count = 0;
//
//        for(int i = 0; i < arr.length; i++) {
//            if (soNguyenTo(arr[i])) {
//                count++;
//            }
//        }
//
//        System.out.println("Có " + count + " số nguyên tố");

//        int [] arr = {2, 4, 5, 7, 11};
//        soLonThuHai(arr);

//        String chuoi = "Hello World";
//        int count = demNguyenAm(chuoi);
//        System.out.println("Số nguyên âm: " + count);
//    }

        Student students = new Student("Nguyễn Minh Thế", 22, 8.05);
        System.out.println("Thông tin sinh viên: ");
        students.displayInfo();
    }
}
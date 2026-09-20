package org.example;

public class Calculator {

    public Calculator() {

    }

    static int add(int a, int b) {
        return a + b;
    }

    static int subtract(int a, int b) {
        return a - b;
    }

    static int multiply(int a, int b) {
        return a * b;
    }

    static int divide(int a, int b) throws Exception {
        if (b == 0) {
            throw new Exception("Không hợp lệ");
        } else {
            return a / b;
        }
    }
}

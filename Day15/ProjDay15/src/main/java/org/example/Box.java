package org.example;

public class Box <T> {
    private T value;

    public Box(T value) {
        this.value = value;
    }

    public T getValue() {
        return value;
    }

    public void setValue(T value) {
        this.value = value;
    }

    public static <T> void printData(T data) {
        System.out.println("Gia tri la: " + data);
    }
}

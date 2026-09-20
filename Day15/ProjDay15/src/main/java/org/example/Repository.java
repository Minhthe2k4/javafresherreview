package org.example;

import java.lang.classfile.instruction.ReturnInstruction;
import java.lang.reflect.Array;
import java.util.ArrayList;

public class Repository <T> {

    ArrayList<T> items = new ArrayList<>();

    void add(T item) {
        items.add(item);
    }

    public void displayAll() {
        for(T item : items) {
            System.out.println(item);
        }
    }
}

package org.example;

import java.lang.classfile.constantpool.DoubleEntry;

public class Product {
    private Integer id = 2342;
    private String name = "SKU";
    private Double price = 256789.0;

    @Override
    public String toString() {
        return "Product{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", price=" + price +
                '}';
    }
}

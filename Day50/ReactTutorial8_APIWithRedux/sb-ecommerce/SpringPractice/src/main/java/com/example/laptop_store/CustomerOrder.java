package com.example.laptop_store;

import org.springframework.stereotype.Component;

@Component
public class CustomerOrder {

    private final Laptop laptop;
    private final HardDrive hardDrive;


    public CustomerOrder(Laptop laptop, HardDrive hardDrive) {
        this.laptop = laptop;
        this.hardDrive = hardDrive;
    }

    public void info() {
        System.out.println("Thong tin may tinh: " + laptop.toString());
        System.out.println("Thong tin phan cung: " + hardDrive.toString());
    }
}

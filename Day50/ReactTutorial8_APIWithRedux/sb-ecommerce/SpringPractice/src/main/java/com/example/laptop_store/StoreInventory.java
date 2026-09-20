package com.example.laptop_store;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class StoreInventory {


    private List<Laptop> laptops;

    @Autowired
    public void setLaptops(List<Laptop> laptops) {
        this.laptops = laptops;
    }

    public void listLaptop() {
        laptops.forEach(System.out::println);
    }
}

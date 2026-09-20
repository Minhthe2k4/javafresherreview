package com.example.laptop_store;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class HardDrive {

    @Value("250")
    private String capacity;

    @Value("Toshiba")
    private String type;

    public String getCapacity() {
        return capacity;
    }

    public void setCapacity(String capacity) {
        this.capacity = capacity;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    @Override
    public String toString() {
        return "HardDrive{" +
                "capacity='" + capacity + '\'' +
                ", type='" + type + '\'' +
                '}';
    }
}


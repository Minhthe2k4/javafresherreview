package com.example.car;

public class Engine {

    private Integer horsePower;

    public Integer getHorsePower() {
        return horsePower;
    }

    public void setHorsePower(Integer horsePower) {
        this.horsePower = horsePower;
    }

    void startEngine() {
        System.out.println("Start at: " + horsePower);
    }
}

package org.example;

//Bai 2 + 5
public class Bird extends Animal implements Flyable{

    public Bird(String name, int age) {
        super(name, age);
    }

    @Override
    public void makeSound() {
        System.out.println("Tieng keu: Chick chick");
    }

    @Override
    public void fly() {
        System.out.println(name + " is flying");
    }
}

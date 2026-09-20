package org.example;

public class Cat extends Animal{
    public Cat(String name, int age) {
        super(name, age);
    }

    @Override
    public void makeSound() {
        System.out.println("Tieng keu cua " + name + " la: Meow Meow");
    }
}

package org.example;

public class Dog extends Animal{
    public Dog(String name, int age) {
        super(name, age);
    }

    @Override
    public void makeSound() {
        System.out.println("Tieng keu cua " + name + " la: Woof Woof");
    }
}

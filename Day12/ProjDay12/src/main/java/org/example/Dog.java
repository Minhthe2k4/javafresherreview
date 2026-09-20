package org.example;

//Bai 2
public class Dog extends Animal{

    public Dog(String name, int age) {
        super(name, age);
    }

    @Override
    public void makeSound() {
        System.out.println("Tieng keu: Go go");
    };
}

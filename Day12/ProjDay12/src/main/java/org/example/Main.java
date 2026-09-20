package org.example;


import java.util.ArrayList;
import java.util.function.DoubleFunction;

public class Main {
    public static void main(String[] args) {
        ArrayList<Animal> animals = new ArrayList<>();
        Dog dog1 = new Dog("Micky", 2);
        Dog dog2 = new Dog("Jeason", 3);
        animals.add(dog1);
        animals.add(dog2);

        Cat cat1 = new Cat("White", 3);
        Cat cat2 = new Cat("Pink", 4);
        animals.add(cat1);
        animals.add(cat2);

        Bird bird1 = new Bird("Jone", 2);
        Bird bird2 = new Bird("Heheh", 9);
        animals.add(bird1);
        animals.add(bird2);


        System.out.println("Thong tin cac loai: ");
        for(Animal animal: animals) {
            animal.displayInfo();
            animal.makeSound();
            System.out.println("==============================");
        }


        ArrayList<Flyable> flyables = new ArrayList<>();
        flyables.add(bird1);
        flyables.add(bird2);
        flyables.add(new Plane());
        flyables.add(new Plane());


        for(Flyable flyable : flyables) {
            flyable.fly();
        }
    }
}
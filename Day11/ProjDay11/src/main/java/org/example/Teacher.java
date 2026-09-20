package org.example;

public class Teacher extends Person{
    protected Long salary;

    public Teacher(String name, int age, Long salary) {
        super(name, age);
        this.salary = salary;
    }

    public Long getSalary() {
        return salary;
    }

    public void setSalary(Long salary) {
        this.salary = salary;
    }

    @Override
    public void displayInfo() {
        super.displayInfo();
        System.out.println("Salary: " + salary);
    }
}

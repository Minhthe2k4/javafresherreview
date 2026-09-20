package com.example.laptop_store;

import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;

public class App {
    static void main() {
        ApplicationContext context = new AnnotationConfigApplicationContext(AppConfig.class);
        
        System.out.println("--- Thông tin đơn hàng (Constructor Injection) ---");
        CustomerOrder customerOrder = (CustomerOrder) context.getBean("customerOrder");
        customerOrder.info();
        
        System.out.println("\n--- Thông tin kho hàng (Setter Injection) ---");
        StoreInventory inventory = context.getBean(StoreInventory.class);
        inventory.listLaptop();
    }
}

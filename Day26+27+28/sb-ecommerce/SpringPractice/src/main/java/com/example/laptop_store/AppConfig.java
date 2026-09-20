package com.example.laptop_store;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.ImportResource;

@Configuration
@ComponentScan(basePackages = "com.example.laptop_store")
@ImportResource("classpath:computerContext.xml")
public class AppConfig {
}

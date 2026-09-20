package com.example.autowire.annotation;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;

//When you this class, don't need to use XML file anymore
@Configuration
@ComponentScan(basePackages = "com.example.autowire.annotation")
public class AppConfig {
}

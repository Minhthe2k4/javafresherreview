package com.project.app.controller;

import com.project.app.config.ConstantConfig;
import com.project.app.model.Employee;
import com.project.app.service.EmployeeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @GetMapping
    public ResponseEntity<?> getEmployees(
            @RequestParam(name = "page", defaultValue = ConstantConfig.PAGE_NUMBER, required = false) Integer page,
            @RequestParam(name = "size", defaultValue = ConstantConfig.PAGE_SIZE, required = false) Integer size,
            @RequestParam(name = "sort", required = false) String sort,
            @RequestParam(name = "department", required = false) String department
    ) {
        return ResponseEntity.ok(employeeService.getAllEmployees(page, size, sort, department));
    }
}
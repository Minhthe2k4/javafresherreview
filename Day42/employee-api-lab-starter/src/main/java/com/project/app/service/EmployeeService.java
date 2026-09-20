package com.project.app.service;

import com.project.app.model.Employee;
import com.project.app.payload.EmployeeResponse;
import com.project.app.repository.EmployeeRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    public EmployeeResponse getAllEmployees(Integer page, Integer size, String sort, String department) {
        Pageable pageDetails;
        Sort sortByAndOrder;

        if(sort != null) {
            String[] sorts = sort.split(",");

            List<Sort.Order> orders = new ArrayList<>();

            for(int i = 0; i < sorts.length; i += 2) {
                String sortBy = sorts[i];
                String sortDirection = (i + 1 < sorts.length) ? sorts[i + 1] : "asc";

                orders.add(sortDirection.equalsIgnoreCase("asc") ?
                        Sort.Order.asc(sortBy) : Sort.Order.desc(sortBy));

            }

            sortByAndOrder = Sort.by(orders);
            pageDetails = PageRequest.of(page, size, sortByAndOrder);
        } else  {
            pageDetails = PageRequest.of(page, size);
        }

        Page<Employee> listEmployee;

        if (department != null) {
             listEmployee = employeeRepository.findByDepartment(department, pageDetails);
        } else {
             listEmployee = employeeRepository.findAll(pageDetails);
        }

        List<Employee> employeeList = listEmployee.getContent();

        EmployeeResponse employeeResponse = new EmployeeResponse();
        employeeResponse.setEmployeeList(employeeList);
        employeeResponse.setPage(page);
        employeeResponse.setSize(size);
        employeeResponse.setSort(sort);

        return employeeResponse;
    }


}
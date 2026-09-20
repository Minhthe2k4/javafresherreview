package org.example.bankmanagement.service;

import org.example.bankmanagement.model.Customer;

import java.util.List;
import java.util.Optional;

public interface CustomerService {
    String createCustomer(Customer customer);
    List<Customer> getAllCustomers();
    Customer getCustomerById(Long customerId);
    String updateCustomer(Customer customer, Long customerId);
    String deleteCustomer(Long customerId);
}

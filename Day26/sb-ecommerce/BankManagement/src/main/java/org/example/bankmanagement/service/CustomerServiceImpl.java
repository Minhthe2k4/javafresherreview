package org.example.bankmanagement.service;


import org.example.bankmanagement.model.Customer;
import org.example.bankmanagement.repository.CustomerRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;


    public CustomerServiceImpl(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @Override
    public String createCustomer(Customer customer) {
        boolean cus = customerRepository.existsByEmail(customer.getEmail());

        if(cus) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email existed");
        } else {
            customerRepository.save(customer);
            return "Added successfully";
        }
    }

    @Override
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public Customer getCustomerById(Long customerId) {
        return customerRepository.findById(customerId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Customer not found"));
    }

    @Override
    public String updateCustomer(Customer customer, Long customerId) {
        customerRepository.findById(customerId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Customer not found"));

        customer.setId(customerId);
        customerRepository.save(customer);

        return "Updated successfully";

    }

    @Override
    public String deleteCustomer(Long customerId) {
        customerRepository.findById(customerId)
                .orElseThrow(() ->  new ResponseStatusException(HttpStatus.NOT_FOUND, "Customer not found"));

        customerRepository.deleteById(customerId);
        return "Deleted successfully";

    }
}

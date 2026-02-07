package com.cafe.barista.controller;

import com.cafe.barista.model.Customer;
import com.cafe.barista.model.DrinkType;
import com.cafe.barista.repository.CustomerRepository;
import com.cafe.barista.service.CustomerService;
import com.cafe.barista.dto.CustomerRequestDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
@CrossOrigin("*")
public class CustomerController {

    private final CustomerRepository customerRepository;
    private final CustomerService customerService;

    @PostMapping
    public Customer createCustomer(@RequestBody CustomerRequestDTO customerRequest) {
        return customerService.addManualCustomer(customerRequest);
    }

    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @GetMapping("/waiting")
    public List<Customer> getWaitingCustomers() {
        return customerRepository.findByStatus(Customer.Status.WAITING);
    }

    @GetMapping("/serving")
    public List<Customer> getServingCustomers() {
        return customerRepository.findByStatus(Customer.Status.SERVING);
    }
}

package com.cafe.barista.service;

import com.cafe.barista.dto.CustomerRequestDTO;
import com.cafe.barista.model.Customer;
import com.cafe.barista.model.DrinkType;
import com.cafe.barista.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(CustomerService.class);

    private final CustomerRepository customerRepository;
    private final PriorityService priorityService;

    @Transactional
    public Customer addManualCustomer(CustomerRequestDTO dto) {
        Customer customer = new Customer();
        customer.setCustomerName(dto.getCustomerName());
        customer.setArrivalTime(LocalDateTime.now());
        customer.setDrinkType(dto.getDrinkType());
        customer.setGold(dto.isGold());
        customer.setRegular(dto.isRegular());
        customer.setStatus(Customer.Status.WAITING);
        customer.setSkipCount(0);
        
        // Calculate prep time based on drink type
        customer.setPrepTime(calculatePrepTime(dto.getDrinkType()));
        
        // Initial priority calculation
        customer.setPriorityScore(priorityService.calculatePriority(customer));

        Customer savedCustomer = customerRepository.save(customer);
        log.info("Manual customer added: ID={}, Drink={}, Gold={}, Regular={}", 
                savedCustomer.getId(), savedCustomer.getDrinkType(), savedCustomer.isGold(), savedCustomer.isRegular());
        
        return savedCustomer;
    }

    public int calculatePrepTime(DrinkType type) {
        if (type == null) return 2; // Default
        return switch (type) {
            case ESPRESSO -> 1;
            case AMERICANO -> 2;
            case COLD_BREW, LATTE, CAPPUCCINO -> 3;
            case SPECIALTY -> 5;
        };
    }

    @Transactional
    public void generateRushHourCustomers() {
        java.util.Random random = new java.util.Random();
        int count = 10 + random.nextInt(6); // 10-15 customers
        String[] names = {"John", "Emma", "Liam", "Olivia", "Noah", "Ava", "James", "Isabella", "Sophie", "Lucas", "Mia", "Benjamin", "Charlotte", "Elijah", "Amelia"};

        for (int i = 0; i < count; i++) {
            CustomerRequestDTO dto = new CustomerRequestDTO();
            dto.setCustomerName(names[random.nextInt(names.length)] + " (Sim)");
            dto.setDrinkType(DrinkType.values()[random.nextInt(DrinkType.values().length)]);
            dto.setGold(random.nextBoolean());
            dto.setRegular(random.nextBoolean());
            addManualCustomer(dto);
        }
        log.info("Simulation: Generated {} rush hour customers.", count);
    }
}

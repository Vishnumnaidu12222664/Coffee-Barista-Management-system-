package com.cafe.barista.service;

import com.cafe.barista.model.Customer;
import com.cafe.barista.model.DrinkType;
import com.cafe.barista.repository.CustomerRepository;
import com.cafe.barista.service.CustomerService;
import com.cafe.barista.dto.CustomerRequestDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class ArrivalService {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(ArrivalService.class);

    private final CustomerService customerService;
    private final Random random = new Random();

    // @Scheduled(fixedRate = 60000) // Every 60s
    @Transactional
    public void generateCustomer() {
        CustomerRequestDTO dto = new CustomerRequestDTO();
        dto.setDrinkType(determineDrinkType());
        dto.setGold(random.nextInt(100) < 15); // 15% probability

        customerService.addManualCustomer(dto);
    }

    private DrinkType determineDrinkType() {
        int roll = random.nextInt(100);
        if (roll < 30) return DrinkType.COLD_BREW; // 0-29
        if (roll < 50) return DrinkType.ESPRESSO;  // 30-49
        if (roll < 70) return DrinkType.LATTE;     // 50-69
        if (roll < 85) return DrinkType.CAPPUCCINO;// 70-84
        if (roll < 95) return DrinkType.AMERICANO; // 85-94
        return DrinkType.SPECIALTY;                // 95-99
    }
}

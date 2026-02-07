package com.cafe.barista.service;

import com.cafe.barista.dto.SimulationStatusDTO;
import com.cafe.barista.model.Customer;
import com.cafe.barista.model.DrinkType;
import com.cafe.barista.repository.CustomerRepository;
import com.cafe.barista.repository.ServiceLogRepository;
import com.cafe.barista.repository.SimulationSnapshotRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Random;
import java.util.concurrent.atomic.AtomicBoolean;

@Service
@RequiredArgsConstructor
public class SimulationService {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(SimulationService.class);

    private final CustomerRepository customerRepository;
    private final ServiceLogRepository serviceLogRepository;
    private final SimulationSnapshotRepository snapshotRepository;
    private final MetricsService metricsService;
    private final CustomerService customerService;
    private final SimulationAnalyticsService analyticsService;

    private final AtomicBoolean isRunning = new AtomicBoolean(false);
    private int totalSimulated = 0;

    public SimulationStatusDTO getStatus() {
        int completed = (int) customerRepository.countByStatus(Customer.Status.DONE);
        return SimulationStatusDTO.builder()
                .total(totalSimulated)
                .completed(completed)
                .running(isRunning.get())
                .build();
    }

    @Async
    @Transactional
    public void runSimulation() {
        if (!isRunning.compareAndSet(false, true)) {
            log.warn("Simulation already running!");
            return;
        }

        try {
            log.info("Starting automated simulation of 100 customers...");
            resetSystem();
            analyticsService.startRecording();
            
            totalSimulated = 100;
            Random random = new Random();
            LocalDateTime startTime = LocalDateTime.now();

            for (int i = 1; i <= 100; i++) {
                Customer c = new Customer();
                c.setCustomerName("SimUser-" + i);
                
                // Random arrival within 0-5 minutes
                c.setArrivalTime(startTime.plusSeconds(random.nextInt(300)));
                
                // Weighted DrinkType
                c.setDrinkType(getRandomDrinkType(random));
                
                // Random gold (20% true)
                c.setGold(random.nextInt(100) < 20);
                c.setRegular(random.nextBoolean());
                
                // Random prepTime (2-7 minutes)
                c.setPrepTime(2 + random.nextInt(6));
                
                c.setStatus(Customer.Status.WAITING);
                c.setSkipCount(0);
                
                // Initial priority calculation happens in Scheduler, but we can call it if needed.
                // However, Scheduler handles WAITING customers.
                customerRepository.save(c);
            }

            log.info("100 customers generated. Monitoring progress...");

            // Monitor loop (optional: actual monitor is the Scheduler running in background)
            // We'll just set running to false when count reaches 100 DONE.
            // But getStatus() already checks DB. 
            // We need a way to know "Simulation finished".
            
            while (isRunning.get()) {
                long completed = customerRepository.countByStatus(Customer.Status.DONE);
                long abandoned = customerRepository.countByStatus(Customer.Status.ABANDONED);
                if (completed + abandoned >= 100) {
                    log.info("Simulation completed: {} DONE, {} ABANDONED.", completed, abandoned);
                    isRunning.set(false);
                    analyticsService.stopRecording();
                    break;
                }
                Thread.sleep(5000); // Check every 5s
            }

        } catch (Exception e) {
            log.error("Simulation failed", e);
            isRunning.set(false);
            analyticsService.stopRecording();
        }
    }

    private void resetSystem() {
        metricsService.reset();
        serviceLogRepository.deleteAll();
        snapshotRepository.deleteAll();
        customerRepository.deleteAll();
    }

    private DrinkType getRandomDrinkType(Random random) {
        int p = random.nextInt(100);
        if (p < 30) return DrinkType.AMERICANO;
        if (p < 55) return DrinkType.LATTE;
        if (p < 75) return DrinkType.CAPPUCCINO;
        if (p < 85) return DrinkType.ESPRESSO;
        if (p < 95) return DrinkType.COLD_BREW;
        return DrinkType.SPECIALTY;
    }
}

package com.cafe.barista.service;

import com.cafe.barista.dto.SimulationResultsDTO;
import com.cafe.barista.model.Customer;
import com.cafe.barista.model.ServiceLog;
import com.cafe.barista.repository.CustomerRepository;
import com.cafe.barista.repository.ServiceLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MetricsService {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(MetricsService.class);

    private final CustomerRepository customerRepository;
    private final ServiceLogRepository serviceLogRepository;

    private final AtomicInteger emergencyFailures = new AtomicInteger(0);
    private final AtomicInteger totalCustomersServed = new AtomicInteger(0);
    private final AtomicInteger totalWaitTimeSeconds = new AtomicInteger(0);
    private final AtomicInteger maxWaitTimeSeconds = new AtomicInteger(0);

    public void incrementEmergencyFailures() {
        emergencyFailures.incrementAndGet();
    }

    public int getEmergencyFailures() {
        return emergencyFailures.get();
    }

    public void recordService(long waitTimeSeconds) {
        totalCustomersServed.incrementAndGet();
        totalWaitTimeSeconds.addAndGet((int) waitTimeSeconds);
        maxWaitTimeSeconds.accumulateAndGet((int) waitTimeSeconds, Math::max);
    }

    public double getAverageWaitTime() {
        int count = totalCustomersServed.get();
        if (count == 0) return 0.0;
        return (double) totalWaitTimeSeconds.get() / count;
    }

    public int getMaxWaitTime() {
        return maxWaitTimeSeconds.get();
    }

    public int getTotalCustomersServed() {
        return totalCustomersServed.get();
    }

    public void reset() {
        emergencyFailures.set(0);
        totalCustomersServed.set(0);
        totalWaitTimeSeconds.set(0);
        maxWaitTimeSeconds.set(0);
    }

    public SimulationResultsDTO getSimulationResults() {
        List<Customer> customers = customerRepository.findAll();
        List<ServiceLog> logs = serviceLogRepository.findAll();

        double avgWait = customers.stream()
                .filter(c -> c.getStatus() == Customer.Status.DONE)
                .mapToDouble(c -> {
                    ServiceLog log = logs.stream().filter(l -> l.getCustomerId().equals(c.getId())).findFirst().orElse(null);
                    return log != null ? log.getWaitTime() / 60.0 : 0.0;
                })
                .average().orElse(0.0);

        double maxWait = customers.stream()
                .filter(c -> c.getStatus() == Customer.Status.DONE)
                .mapToDouble(c -> {
                    ServiceLog log = logs.stream().filter(l -> l.getCustomerId().equals(c.getId())).findFirst().orElse(null);
                    return log != null ? log.getWaitTime() / 60.0 : 0.0;
                })
                .max().orElse(0.0);

        double avgService = customers.stream()
                .filter(c -> c.getStatus() == Customer.Status.DONE)
                .mapToDouble(Customer::getServiceTime)
                .average().orElse(0.0);

        long emergencyCount = customers.stream().filter(Customer::isEmergencyTriggered).count();

        Map<Long, Long> baristaLoad = logs.stream()
                .filter(l -> l.getBaristaId() != null)
                .collect(Collectors.groupingBy(ServiceLog::getBaristaId, Collectors.counting()));

        // Throughput: Customers per minute of total elapsed simulation time
        LocalDateTime simulationStart = customers.stream().map(Customer::getArrivalTime).min(Comparator.naturalOrder()).orElse(LocalDateTime.now());
        LocalDateTime simulationEnd = logs.stream().map(ServiceLog::getEndTime).filter(t -> t != null).max(Comparator.naturalOrder()).orElse(LocalDateTime.now());
        long durationMinutes = Duration.between(simulationStart, simulationEnd).toMinutes();
        double throughput = durationMinutes > 0 ? (double) totalCustomersServed.get() / durationMinutes : totalCustomersServed.get();

        // Wait Distribution
        List<Double> waitTimes = customers.stream()
                .filter(c -> c.getStatus() == Customer.Status.DONE)
                .map(c -> {
                    ServiceLog log = logs.stream().filter(l -> l.getCustomerId().equals(c.getId())).findFirst().orElse(null);
                    return log != null ? log.getWaitTime() / 60.0 : 0.0;
                })
                .collect(Collectors.toList());

        List<SimulationResultsDTO.WaitBucketDTO> distribution = List.of(
            new SimulationResultsDTO.WaitBucketDTO("0-2", waitTimes.stream().filter(w -> w <= 2).count()),
            new SimulationResultsDTO.WaitBucketDTO("2-5", waitTimes.stream().filter(w -> w > 2 && w <= 5).count()),
            new SimulationResultsDTO.WaitBucketDTO("5-8", waitTimes.stream().filter(w -> w > 5 && w <= 8).count()),
            new SimulationResultsDTO.WaitBucketDTO("8+", waitTimes.stream().filter(w -> w > 8).count())
        );

        return SimulationResultsDTO.builder()
                .avgWait(avgWait)
                .maxWait(maxWait)
                .avgService(avgService)
                .throughput(throughput)
                .emergencyCount(emergencyCount)
                .baristaLoad(baristaLoad)
                .waitDistribution(distribution)
                .build();
    }
}

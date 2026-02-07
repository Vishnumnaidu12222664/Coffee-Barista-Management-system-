package com.cafe.barista.controller;

import com.cafe.barista.service.MetricsService;
import com.cafe.barista.repository.CustomerRepository;
import com.cafe.barista.repository.ServiceLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import com.cafe.barista.dto.SimulationResultsDTO;
import com.cafe.barista.dto.TimelineDataDTO;
import com.cafe.barista.service.SimulationAnalyticsService;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/metrics")
@RequiredArgsConstructor
@CrossOrigin("*")
public class MetricsController {

    private final MetricsService metricsService;
    private final CustomerRepository customerRepository;
    private final ServiceLogRepository serviceLogRepository;
    private final SimulationAnalyticsService analyticsService;

    @GetMapping("/simulation")
    public SimulationResultsDTO getSimulationMetrics() {
        return metricsService.getSimulationResults();
    }

    @GetMapping("/timeline")
    public List<TimelineDataDTO> getTimeline() {
        return analyticsService.getTimelineData();
    }

    @GetMapping("/today")
    public Map<String, Object> getMetrics() {
        return Map.of(
            "avgWait", metricsService.getAverageWaitTime() / 60.0,
            "maxWait", (double) metricsService.getMaxWaitTime() / 60.0,
            "timeouts", 0,
            "emergencyFailures", metricsService.getEmergencyFailures(),
            "totalCustomers", metricsService.getTotalCustomersServed()
        );
    }

    @PostMapping("/reset")
    public void resetMetrics() {
        metricsService.reset();
        serviceLogRepository.deleteAll();
        customerRepository.deleteAll();
    }
}

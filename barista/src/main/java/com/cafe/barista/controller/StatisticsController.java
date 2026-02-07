package com.cafe.barista.controller;

import com.cafe.barista.dto.TestCaseResult;
import com.cafe.barista.dto.SummaryDTO;
import com.cafe.barista.model.Complaint;
import com.cafe.barista.repository.ComplaintRepository;
import com.cafe.barista.service.StatisticsService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/stats")
@CrossOrigin("*")
public class StatisticsController {

    private final StatisticsService statisticsService;
    private final ComplaintRepository complaintRepository;

    public StatisticsController(StatisticsService statisticsService, ComplaintRepository complaintRepository) {
        this.statisticsService = statisticsService;
        this.complaintRepository = complaintRepository;
    }

    @GetMapping("/test-cases")
    public List<TestCaseResult> getTestCases() {
        return statisticsService.runSimulationTestCases();
    }

    @GetMapping("/summary")
    public SummaryDTO getSummary() {
        List<TestCaseResult> testCases = statisticsService.runSimulationTestCases();
        return statisticsService.generateSummary(testCases);
    }

    @PostMapping("/complaints")
    public Complaint submitComplaint(@RequestBody Complaint complaint) {
        complaint.setTimestamp(LocalDateTime.now());
        if (complaint.getSeverity() == null) complaint.setSeverity("MEDIUM");
        return complaintRepository.save(complaint);
    }

    @GetMapping("/complaints")
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    @GetMapping("/barista/{id}/complaints")
    public List<Complaint> getBaristaComplaints(@PathVariable Long id) {
        return complaintRepository.findByBaristaId(id);
    }
}

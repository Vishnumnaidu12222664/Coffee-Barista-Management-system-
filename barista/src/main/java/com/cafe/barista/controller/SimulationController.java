package com.cafe.barista.controller;

import com.cafe.barista.service.SimulationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/simulation")
@RequiredArgsConstructor
@CrossOrigin("*")
public class SimulationController {

    private final SimulationService simulationService;

    @PostMapping("/run")
    public void runSimulation() {
        simulationService.runSimulation();
    }

    @GetMapping("/status")
    public com.cafe.barista.dto.SimulationStatusDTO getSimulationStatus() {
        return simulationService.getStatus();
    }
}

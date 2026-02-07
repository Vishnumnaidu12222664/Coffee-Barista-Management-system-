package com.cafe.barista.service;

import com.cafe.barista.dto.TimelineDataDTO;
import com.cafe.barista.model.Barista;
import com.cafe.barista.model.Customer;
import com.cafe.barista.model.SimulationSnapshot;
import com.cafe.barista.repository.BaristaRepository;
import com.cafe.barista.repository.CustomerRepository;
import com.cafe.barista.repository.SimulationSnapshotRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SimulationAnalyticsService {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(SimulationAnalyticsService.class);

    private final CustomerRepository customerRepository;
    private final BaristaRepository baristaRepository;
    private final SimulationSnapshotRepository snapshotRepository;
    
    private boolean recordingEnabled = false;

    public void startRecording() {
        this.recordingEnabled = true;
    }

    public void stopRecording() {
        this.recordingEnabled = false;
    }

    @Scheduled(fixedRate = 5000) // Every 5 seconds
    public void captureSnapshot() {
        if (!recordingEnabled) return;

        SimulationSnapshot snapshot = new SimulationSnapshot();
        snapshot.setTimestamp(LocalDateTime.now());
        snapshot.setQueueLength((int) customerRepository.countByStatus(Customer.Status.WAITING));
        snapshot.setActiveBaristas((int) baristaRepository.findAll().stream()
                .filter(b -> b.getStatus() == Barista.Status.BUSY).count());
        snapshot.setCompletedOrders((int) customerRepository.countByStatus(Customer.Status.DONE));

        snapshotRepository.save(snapshot);
        log.info("Captured simulation snapshot: Queue={}, Active={}, Done={}", 
                snapshot.getQueueLength(), snapshot.getActiveBaristas(), snapshot.getCompletedOrders());
    }

    public List<TimelineDataDTO> getTimelineData() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("HH:mm:ss");
        return snapshotRepository.findAll().stream()
                .map((SimulationSnapshot snap) -> {
                    return TimelineDataDTO.builder()
                        .time(snap.getTimestamp().format(formatter))
                        .queue(snap.getQueueLength())
                        .active(snap.getActiveBaristas())
                        .done(snap.getCompletedOrders())
                        .build();
                })
                .collect(Collectors.toList());
    }
}

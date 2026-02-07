package com.cafe.barista.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class ServiceLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long customerId;
    private Long baristaId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private long waitTime; // in seconds or minutes

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }
    public Long getBaristaId() { return baristaId; }
    public void setBaristaId(Long baristaId) { this.baristaId = baristaId; }
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    public LocalDateTime getEndTime() { return endTime; }
    public void setEndTime(LocalDateTime endTime) { this.endTime = endTime; }
    public long getWaitTime() { return waitTime; }
    public void setWaitTime(long waitTime) { this.waitTime = waitTime; }
}

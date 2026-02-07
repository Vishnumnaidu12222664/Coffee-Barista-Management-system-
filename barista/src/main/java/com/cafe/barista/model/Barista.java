package com.cafe.barista.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
public class Barista {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime busyUntil;
    private int totalWorkload;

    @Enumerated(EnumType.STRING)
    private Status status;

    public enum Status {
        FREE, BUSY
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDateTime getBusyUntil() { return busyUntil; }
    public void setBusyUntil(LocalDateTime busyUntil) { this.busyUntil = busyUntil; }
    public int getTotalWorkload() { return totalWorkload; }
    public void setTotalWorkload(int totalWorkload) { this.totalWorkload = totalWorkload; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
}

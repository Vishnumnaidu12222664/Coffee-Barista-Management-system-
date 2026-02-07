package com.cafe.barista.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
public class Complaint {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long baristaId;
    private String customerName;
    
    @Column(length = 1000)
    private String complaintText;
    
    private LocalDateTime timestamp;
    private String severity; // LOW, MEDIUM, HIGH

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getBaristaId() { return baristaId; }
    public void setBaristaId(Long baristaId) { this.baristaId = baristaId; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getComplaintText() { return complaintText; }
    public void setComplaintText(String complaintText) { this.complaintText = complaintText; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }
}

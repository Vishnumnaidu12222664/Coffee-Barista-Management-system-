package com.cafe.barista.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime arrivalTime;

    @Enumerated(EnumType.STRING)
    private DrinkType drinkType;

    private int prepTime;
    private boolean gold;
    private boolean regular;
    private double priorityScore;
    private double serviceTime; // Time spent being served in minutes
    private boolean emergencyTriggered;

    private String customerName;
    private Long assignedBaristaId;

    @Enumerated(EnumType.STRING)
    private Status status;

    private int skipCount;

    public enum Status {
        WAITING, SERVING, DONE, ABANDONED
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDateTime getArrivalTime() { return arrivalTime; }
    public void setArrivalTime(LocalDateTime arrivalTime) { this.arrivalTime = arrivalTime; }
    public DrinkType getDrinkType() { return drinkType; }
    public void setDrinkType(DrinkType drinkType) { this.drinkType = drinkType; }
    public int getPrepTime() { return prepTime; }
    public void setPrepTime(int prepTime) { this.prepTime = prepTime; }
    public boolean isGold() { return gold; }
    public void setGold(boolean gold) { this.gold = gold; }
    public boolean isRegular() { return regular; }
    public void setRegular(boolean regular) { this.regular = regular; }
    public double getPriorityScore() { return priorityScore; }
    public void setPriorityScore(double priorityScore) { this.priorityScore = priorityScore; }
    public double getServiceTime() { return serviceTime; }
    public void setServiceTime(double serviceTime) { this.serviceTime = serviceTime; }
    public boolean isEmergencyTriggered() { return emergencyTriggered; }
    public void setEmergencyTriggered(boolean emergencyTriggered) { this.emergencyTriggered = emergencyTriggered; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public Long getAssignedBaristaId() { return assignedBaristaId; }
    public void setAssignedBaristaId(Long assignedBaristaId) { this.assignedBaristaId = assignedBaristaId; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
    public int getSkipCount() { return skipCount; }
    public void setSkipCount(int skipCount) { this.skipCount = skipCount; }
}

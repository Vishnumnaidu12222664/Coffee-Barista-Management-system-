package com.cafe.barista.service;

import com.cafe.barista.model.Customer;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;

@Service
public class PriorityService {

    public double calculatePriority(Customer customer) {
        long waitTimeSeconds = Duration.between(customer.getArrivalTime(), LocalDateTime.now()).getSeconds();
        long waitTimeMinutes = waitTimeSeconds / 60;

        // waitScore = (waitTime / 10) * 40
        // NOTE: User spec says "waitTime / 10". Assuming waitTime is in minutes or seconds?
        // Context clue: "Emergency customers (>8 min)". So logic likely uses minutes.
        // However, standard wait times in simulation might be seconds if it's a fast simulation.
        // "waitTime > 8 -> +50" suggests minutes.
        // Let's use minutes for the formula as per requirements.

        double waitTimeForCalc = (double) waitTimeSeconds / 60.0;

        double waitScore = (waitTimeForCalc / 10.0) * 40.0;
        double urgency = (waitTimeForCalc / 10.0) * 25.0;

        double speedBonus;
        if (customer.getPrepTime() <= 1) {
            speedBonus = 25;
        } else if (customer.getPrepTime() <= 2) {
            speedBonus = 20;
        } else if (customer.getPrepTime() <= 4) {
            speedBonus = 12;
        } else {
            speedBonus = 5;
        }

        double loyalty = customer.isGold() ? 10.0 : 0.0;

        double totalScore = waitScore + urgency + speedBonus + loyalty;

        if (waitTimeForCalc > 8) {
            totalScore += 50;
        }

        return totalScore;
    }
}

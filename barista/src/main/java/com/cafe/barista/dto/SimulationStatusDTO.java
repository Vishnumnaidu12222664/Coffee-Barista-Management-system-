package com.cafe.barista.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

public class SimulationStatusDTO {
    private int total;
    private int completed;
    private boolean running;

    public int getTotal() { return total; }
    public void setTotal(int total) { this.total = total; }
    public int getCompleted() { return completed; }
    public void setCompleted(int completed) { this.completed = completed; }
    public boolean isRunning() { return running; }
    public void setRunning(boolean running) { this.running = running; }

    public static SimulationStatusDTO.SimulationStatusDTOBuilder builder() {
        return new SimulationStatusDTO.SimulationStatusDTOBuilder();
    }

    public static class SimulationStatusDTOBuilder {
        private int total;
        private int completed;
        private boolean running;

        public SimulationStatusDTOBuilder total(int total) { this.total = total; return this; }
        public SimulationStatusDTOBuilder completed(int completed) { this.completed = completed; return this; }
        public SimulationStatusDTOBuilder running(boolean running) { this.running = running; return this; }

        public SimulationStatusDTO build() {
            SimulationStatusDTO result = new SimulationStatusDTO();
            result.total = this.total;
            result.completed = this.completed;
            result.running = this.running;
            return result;
        }
    }
}

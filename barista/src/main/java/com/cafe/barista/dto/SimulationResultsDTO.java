package com.cafe.barista.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

public class SimulationResultsDTO {
    private double avgWait;
    private double maxWait;
    private double avgService;
    private double throughput; // customers per minute
    private long emergencyCount;
    private Map<Long, Long> baristaLoad;
    private List<WaitBucketDTO> waitDistribution;

    public double getAvgWait() { return avgWait; }
    public void setAvgWait(double avgWait) { this.avgWait = avgWait; }
    public double getMaxWait() { return maxWait; }
    public void setMaxWait(double maxWait) { this.maxWait = maxWait; }
    public double getAvgService() { return avgService; }
    public void setAvgService(double avgService) { this.avgService = avgService; }
    public double getThroughput() { return throughput; }
    public void setThroughput(double throughput) { this.throughput = throughput; }
    public long getEmergencyCount() { return emergencyCount; }
    public void setEmergencyCount(long emergencyCount) { this.emergencyCount = emergencyCount; }
    public Map<Long, Long> getBaristaLoad() { return baristaLoad; }
    public void setBaristaLoad(Map<Long, Long> baristaLoad) { this.baristaLoad = baristaLoad; }
    public List<WaitBucketDTO> getWaitDistribution() { return waitDistribution; }
    public void setWaitDistribution(List<WaitBucketDTO> waitDistribution) { this.waitDistribution = waitDistribution; }

    public static SimulationResultsDTO.SimulationResultsDTOBuilder builder() {
        return new SimulationResultsDTO.SimulationResultsDTOBuilder();
    }

    public static class SimulationResultsDTOBuilder {
        private double avgWait;
        private double maxWait;
        private double avgService;
        private double throughput;
        private long emergencyCount;
        private Map<Long, Long> baristaLoad;
        private List<WaitBucketDTO> waitDistribution;

        public SimulationResultsDTOBuilder avgWait(double avgWait) { this.avgWait = avgWait; return this; }
        public SimulationResultsDTOBuilder maxWait(double maxWait) { this.maxWait = maxWait; return this; }
        public SimulationResultsDTOBuilder avgService(double avgService) { this.avgService = avgService; return this; }
        public SimulationResultsDTOBuilder throughput(double throughput) { this.throughput = throughput; return this; }
        public SimulationResultsDTOBuilder emergencyCount(long emergencyCount) { this.emergencyCount = emergencyCount; return this; }
        public SimulationResultsDTOBuilder baristaLoad(Map<Long, Long> baristaLoad) { this.baristaLoad = baristaLoad; return this; }
        public SimulationResultsDTOBuilder waitDistribution(List<WaitBucketDTO> waitDistribution) { this.waitDistribution = waitDistribution; return this; }

        public SimulationResultsDTO build() {
            SimulationResultsDTO result = new SimulationResultsDTO();
            result.avgWait = this.avgWait;
            result.maxWait = this.maxWait;
            result.avgService = this.avgService;
            result.throughput = this.throughput;
            result.emergencyCount = this.emergencyCount;
            result.baristaLoad = this.baristaLoad;
            result.waitDistribution = this.waitDistribution;
            return result;
        }
    }

public static class WaitBucketDTO {
        private String range;
        private long count;

        public String getRange() { return range; }
        public void setRange(String range) { this.range = range; }
        public long getCount() { return count; }
        public void setCount(long count) { this.count = count; }

        public WaitBucketDTO(String range, long count) {
            this.range = range;
            this.count = count;
        }
    }
}

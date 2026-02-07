package com.cafe.barista.dto;

public class SummaryDTO {
    private int totalTestCases;
    private int totalOrders;
    private double avgWaitTime;       // In minutes
    private int totalAbandoned;       // Customers who waited > 8 mins
    private int totalComplaints;
    private double abandonRate;       // Percentage
    private int b1Total;              // Total orders handled by Barista 1 across all tests
    private int b2Total;
    private int b3Total;

    // Getters and Setters
    public int getTotalTestCases() { return totalTestCases; }
    public void setTotalTestCases(int totalTestCases) { this.totalTestCases = totalTestCases; }
    public int getTotalOrders() { return totalOrders; }
    public void setTotalOrders(int totalOrders) { this.totalOrders = totalOrders; }
    public double getAvgWaitTime() { return avgWaitTime; }
    public void setAvgWaitTime(double avgWaitTime) { this.avgWaitTime = avgWaitTime; }
    public int getTotalAbandoned() { return totalAbandoned; }
    public void setTotalAbandoned(int totalAbandoned) { this.totalAbandoned = totalAbandoned; }
    public int getTotalComplaints() { return totalComplaints; }
    public void setTotalComplaints(int totalComplaints) { this.totalComplaints = totalComplaints; }
    public double getAbandonRate() { return abandonRate; }
    public void setAbandonRate(double abandonRate) { this.abandonRate = abandonRate; }
    public int getB1Total() { return b1Total; }
    public void setB1Total(int b1Total) { this.b1Total = b1Total; }
    public int getB2Total() { return b2Total; }
    public void setB2Total(int b2Total) { this.b2Total = b2Total; }
    public int getB3Total() { return b3Total; }
    public void setB3Total(int b3Total) { this.b3Total = b3Total; }

    public static SummaryDTO.SummaryDTOBuilder builder() {
        return new SummaryDTO.SummaryDTOBuilder();
    }

    public static class SummaryDTOBuilder {
        private int totalTestCases;
        private int totalOrders;
        private double avgWaitTime;
        private int totalAbandoned;
        private int totalComplaints;
        private double abandonRate;
        private int b1Total;
        private int b2Total;
        private int b3Total;

        public SummaryDTOBuilder totalTestCases(int totalTestCases) { this.totalTestCases = totalTestCases; return this; }
        public SummaryDTOBuilder totalOrders(int totalOrders) { this.totalOrders = totalOrders; return this; }
        public SummaryDTOBuilder avgWaitTime(double avgWaitTime) { this.avgWaitTime = avgWaitTime; return this; }
        public SummaryDTOBuilder totalAbandoned(int totalAbandoned) { this.totalAbandoned = totalAbandoned; return this; }
        public SummaryDTOBuilder totalComplaints(int totalComplaints) { this.totalComplaints = totalComplaints; return this; }
        public SummaryDTOBuilder abandonRate(double abandonRate) { this.abandonRate = abandonRate; return this; }
        public SummaryDTOBuilder b1Total(int b1Total) { this.b1Total = b1Total; return this; }
        public SummaryDTOBuilder b2Total(int b2Total) { this.b2Total = b2Total; return this; }
        public SummaryDTOBuilder b3Total(int b3Total) { this.b3Total = b3Total; return this; }

        public SummaryDTO build() {
            SummaryDTO dto = new SummaryDTO();
            dto.totalTestCases = this.totalTestCases;
            dto.totalOrders = this.totalOrders;
            dto.avgWaitTime = this.avgWaitTime;
            dto.totalAbandoned = this.totalAbandoned;
            dto.totalComplaints = this.totalComplaints;
            dto.abandonRate = this.abandonRate;
            dto.b1Total = this.b1Total;
            dto.b2Total = this.b2Total;
            dto.b3Total = this.b3Total;
            return dto;
        }
    }
}

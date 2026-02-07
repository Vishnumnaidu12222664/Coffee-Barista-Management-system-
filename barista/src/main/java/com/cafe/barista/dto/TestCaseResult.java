package com.cafe.barista.dto;

public class TestCaseResult {
    private int id;
    private int totalOrders;
    private double avgWaitTime;       // In minutes (replaces fifoWaitTime)
    private int b1Orders;             // Orders handled by Barista 1
    private int b2Orders;             // Orders handled by Barista 2
    private int b3Orders;             // Orders handled by Barista 3
    private int complaints;           // Customers who waited > 8 mins
    private double timeoutPercent;    // Percentage who waited > 8 mins

    // Getters and Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public int getTotalOrders() { return totalOrders; }
    public void setTotalOrders(int totalOrders) { this.totalOrders = totalOrders; }
    public double getAvgWaitTime() { return avgWaitTime; }
    public void setAvgWaitTime(double avgWaitTime) { this.avgWaitTime = avgWaitTime; }
    public int getB1Orders() { return b1Orders; }
    public void setB1Orders(int b1Orders) { this.b1Orders = b1Orders; }
    public int getB2Orders() { return b2Orders; }
    public void setB2Orders(int b2Orders) { this.b2Orders = b2Orders; }
    public int getB3Orders() { return b3Orders; }
    public void setB3Orders(int b3Orders) { this.b3Orders = b3Orders; }
    public int getComplaints() { return complaints; }
    public void setComplaints(int complaints) { this.complaints = complaints; }
    public double getTimeoutPercent() { return timeoutPercent; }
    public void setTimeoutPercent(double timeoutPercent) { this.timeoutPercent = timeoutPercent; }

    public static TestCaseResult.TestCaseResultBuilder builder() {
        return new TestCaseResult.TestCaseResultBuilder();
    }

    public static class TestCaseResultBuilder {
        private int id;
        private int totalOrders;
        private double avgWaitTime;
        private int b1Orders;
        private int b2Orders;
        private int b3Orders;
        private int complaints;
        private double timeoutPercent;

        public TestCaseResultBuilder id(int id) { this.id = id; return this; }
        public TestCaseResultBuilder totalOrders(int totalOrders) { this.totalOrders = totalOrders; return this; }
        public TestCaseResultBuilder avgWaitTime(double avgWaitTime) { this.avgWaitTime = avgWaitTime; return this; }
        public TestCaseResultBuilder b1Orders(int b1Orders) { this.b1Orders = b1Orders; return this; }
        public TestCaseResultBuilder b2Orders(int b2Orders) { this.b2Orders = b2Orders; return this; }
        public TestCaseResultBuilder b3Orders(int b3Orders) { this.b3Orders = b3Orders; return this; }
        public TestCaseResultBuilder complaints(int complaints) { this.complaints = complaints; return this; }
        public TestCaseResultBuilder timeoutPercent(double timeoutPercent) { this.timeoutPercent = timeoutPercent; return this; }

        public TestCaseResult build() {
            TestCaseResult result = new TestCaseResult();
            result.id = this.id;
            result.totalOrders = this.totalOrders;
            result.avgWaitTime = this.avgWaitTime;
            result.b1Orders = this.b1Orders;
            result.b2Orders = this.b2Orders;
            result.b3Orders = this.b3Orders;
            result.complaints = this.complaints;
            result.timeoutPercent = this.timeoutPercent;
            return result;
        }
    }
}

package com.cafe.barista.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

public class TimelineDataDTO {
    private String time;
    private int queue;
    private int active;
    private int done;

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    public int getQueue() { return queue; }
    public void setQueue(int queue) { this.queue = queue; }
    public int getActive() { return active; }
    public void setActive(int active) { this.active = active; }
    public int getDone() { return done; }
    public void setDone(int done) { this.done = done; }

    public static TimelineDataDTO.TimelineDataDTOBuilder builder() {
        return new TimelineDataDTO.TimelineDataDTOBuilder();
    }

    public static class TimelineDataDTOBuilder {
        private String time;
        private int queue;
        private int active;
        private int done;

        public TimelineDataDTOBuilder time(String time) { this.time = time; return this; }
        public TimelineDataDTOBuilder queue(int queue) { this.queue = queue; return this; }
        public TimelineDataDTOBuilder active(int active) { this.active = active; return this; }
        public TimelineDataDTOBuilder done(int done) { this.done = done; return this; }

        public TimelineDataDTO build() {
            TimelineDataDTO result = new TimelineDataDTO();
            result.time = this.time;
            result.queue = this.queue;
            result.active = this.active;
            result.done = this.done;
            return result;
        }
    }
}

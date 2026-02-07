package com.cafe.barista.repository;

import com.cafe.barista.model.SimulationSnapshot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SimulationSnapshotRepository extends JpaRepository<SimulationSnapshot, Long> {
}

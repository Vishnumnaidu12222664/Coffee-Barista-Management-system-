package com.cafe.barista.repository;

import com.cafe.barista.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {
    List<Customer> findByStatus(Customer.Status status);
    long countByStatus(Customer.Status status);
    List<Customer> findTop10ByOrderByIdDesc();
}

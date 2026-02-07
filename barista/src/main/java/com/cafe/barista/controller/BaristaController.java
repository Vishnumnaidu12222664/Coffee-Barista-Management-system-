package com.cafe.barista.controller;

import com.cafe.barista.model.Barista;
import com.cafe.barista.repository.BaristaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/baristas")
@RequiredArgsConstructor
@CrossOrigin("*")
public class BaristaController {

    private final BaristaRepository baristaRepository;

    @GetMapping
    public List<Barista> getAllBaristas() {
        return baristaRepository.findAll();
    }
}

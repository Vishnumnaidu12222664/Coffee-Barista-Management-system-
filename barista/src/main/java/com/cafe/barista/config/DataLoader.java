package com.cafe.barista.config;

import com.cafe.barista.model.Barista;
import com.cafe.barista.repository.BaristaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {

    private final BaristaRepository baristaRepository;

    @Override
    public void run(String... args) throws Exception {
        if (baristaRepository.count() == 0) {
            createBarista();
            createBarista();
            createBarista();
        }
    }

    private void createBarista() {
        Barista barista = new Barista();
        barista.setStatus(Barista.Status.FREE);
        barista.setTotalWorkload(0);
        barista.setBusyUntil(LocalDateTime.now().minusSeconds(1)); // Free
        baristaRepository.save(barista);
    }
}

package com.yourname.disasterfeed.backend;

import com.yourname.disasterfeed.backend.model.DisasterEvent;
import com.yourname.disasterfeed.backend.repository.DisasterEventRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final DisasterEventRepository repository;

    public DataInitializer(DisasterEventRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) throws Exception {
        DisasterEvent event1 = new DisasterEvent();
        event1.setTitle("Typhoon Yolanda Hits Leyte");
        event1.setType("Typhoon");
        event1.setLocation("Leyte, Philippines");
        event1.setEventTime(LocalDateTime.of(2013, 11, 8, 6, 0));
        event1.setScrapedAt(LocalDateTime.now());
        event1.setSource("PAGASA");
        event1.setSourceUrl("https://www.pagasa.dost.gov.ph/typhoon/yolanda");

        DisasterEvent event2 = new DisasterEvent();
        event2.setTitle("Earthquake in Mindanao");
        event2.setType("Earthquake");
        event2.setLocation("Cotabato, Philippines");
        event2.setEventTime(LocalDateTime.of(2021, 10, 16, 11, 30));
        event2.setScrapedAt(LocalDateTime.now());
        event2.setSource("PHIVOLCS");
        event2.setSourceUrl("https://www.phivolcs.dost.gov.ph");

        repository.save(event1);
        repository.save(event2);
    }
}

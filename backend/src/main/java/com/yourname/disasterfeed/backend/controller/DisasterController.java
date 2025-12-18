package com.yourname.disasterfeed.backend.controller;

import com.yourname.disasterfeed.backend.model.DisasterEvent;
import com.yourname.disasterfeed.backend.service.DisasterService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")

@RestController
public class DisasterController {

    private final DisasterService disasterService;

    public DisasterController(DisasterService disasterService) {
        this.disasterService = disasterService;
    }

    @GetMapping("/api/disasters")
        public List<DisasterEvent> getDisasters() {
        return disasterService.getRealDisasters(); // <- changed from getDummyDisasters
    }
}
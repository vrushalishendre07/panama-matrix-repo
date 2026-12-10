package com.panamatrix.pricing;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pricings")
public class PricingController {
    private final PricingService service;

    public PricingController(PricingService service) { this.service = service; }

    @PostMapping
    public PricingRecord calculate(@Valid @RequestBody PricingRequest request) {
        return service.calculate(request);
    }

    @GetMapping
    public List<PricingRecord> recent() { return service.recent(); }
}

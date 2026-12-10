package com.panamatrix.pricing;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class PricingService {
    private final BlackScholesService engine;
    private final PricingRepository repository;

    public PricingService(BlackScholesService engine, PricingRepository repository) {
        this.engine = engine;
        this.repository = repository;
    }

    @Transactional
    public PricingRecord calculate(PricingRequest request) {
        PricingResult result = engine.price(request);
        return repository.save(new PricingRecord(request, result));
    }

    @Transactional(readOnly = true)
    public List<PricingRecord> recent() {
        return repository.findAll(PageRequest.of(0, 100)).getContent();
    }
}

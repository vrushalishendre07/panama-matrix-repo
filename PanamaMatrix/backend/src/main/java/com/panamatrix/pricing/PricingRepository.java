package com.panamatrix.pricing;

import org.springframework.data.jpa.repository.JpaRepository;

public interface PricingRepository extends JpaRepository<PricingRecord, Long> {}

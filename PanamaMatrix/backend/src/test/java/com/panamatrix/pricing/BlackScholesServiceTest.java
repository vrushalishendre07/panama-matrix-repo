package com.panamatrix.pricing;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class BlackScholesServiceTest {
    private final BlackScholesService service = new BlackScholesService();

    @Test
    void pricesAtTheMoneyCallWithKnownApproximation() {
        PricingResult result = service.price(
                new PricingRequest(100, 100, 0.05, 0.2, 1, OptionType.CALL));
        assertEquals(10.45, result.optionPrice(), 0.03);
        assertTrue(result.delta() > 0 && result.delta() < 1);
        assertTrue(result.gamma() > 0);
    }
}

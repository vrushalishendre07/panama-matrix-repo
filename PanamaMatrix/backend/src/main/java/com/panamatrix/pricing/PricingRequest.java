package com.panamatrix.pricing;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record PricingRequest(
        @Positive double underlyingPrice,
        @Positive double strikePrice,
        @DecimalMin("0.0") double riskFreeRate,
        @Positive double volatility,
        @Positive double timeToMaturity,
        @NotNull OptionType optionType
) {}

package com.panamatrix.pricing;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "pricing_records")
public class PricingRecord {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private double underlyingPrice;
    private double strikePrice;
    private double riskFreeRate;
    private double volatility;
    private double timeToMaturity;
    @Enumerated(EnumType.STRING)
    private OptionType optionType;
    private double optionPrice;
    private double delta;
    private double gamma;
    private Instant createdAt;

    protected PricingRecord() {}

    public PricingRecord(PricingRequest r, PricingResult result) {
        underlyingPrice = r.underlyingPrice();
        strikePrice = r.strikePrice();
        riskFreeRate = r.riskFreeRate();
        volatility = r.volatility();
        timeToMaturity = r.timeToMaturity();
        optionType = r.optionType();
        optionPrice = result.optionPrice();
        delta = result.delta();
        gamma = result.gamma();
        createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public double getUnderlyingPrice() { return underlyingPrice; }
    public double getStrikePrice() { return strikePrice; }
    public double getRiskFreeRate() { return riskFreeRate; }
    public double getVolatility() { return volatility; }
    public double getTimeToMaturity() { return timeToMaturity; }
    public OptionType getOptionType() { return optionType; }
    public double getOptionPrice() { return optionPrice; }
    public double getDelta() { return delta; }
    public double getGamma() { return gamma; }
    public Instant getCreatedAt() { return createdAt; }
}

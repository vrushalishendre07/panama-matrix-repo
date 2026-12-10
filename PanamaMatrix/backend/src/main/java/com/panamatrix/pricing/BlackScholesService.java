package com.panamatrix.pricing;

import org.springframework.stereotype.Service;

@Service
public class BlackScholesService {
    public PricingResult price(PricingRequest r) {
        double s = r.underlyingPrice();
        double k = r.strikePrice();
        double rate = r.riskFreeRate();
        double sigma = r.volatility();
        double t = r.timeToMaturity();

        double sqrtT = Math.sqrt(t);
        double d1 = (Math.log(s / k) + (rate + 0.5 * sigma * sigma) * t) / (sigma * sqrtT);
        double d2 = d1 - sigma * sqrtT;

        double discount = Math.exp(-rate * t);
        double call = s * cdf(d1) - k * discount * cdf(d2);
        double put = k * discount * cdf(-d2) - s * cdf(-d1);

        double price = r.optionType() == OptionType.CALL ? call : put;
        double delta = r.optionType() == OptionType.CALL ? cdf(d1) : cdf(d1) - 1.0;
        double gamma = pdf(d1) / (s * sigma * sqrtT);
        return new PricingResult(price, delta, gamma);
    }

    // Abramowitz-Stegun approximation to the standard normal CDF.
    private double cdf(double x) {
        double ax = Math.abs(x);
        double t = 1.0 / (1.0 + 0.2316419 * ax);
        double poly = t * (0.319381530 + t * (-0.356563782
                + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
        double value = 1.0 - pdf(ax) * poly;
        return x >= 0 ? value : 1.0 - value;
    }

    private double pdf(double x) {
        return Math.exp(-0.5 * x * x) / Math.sqrt(2.0 * Math.PI);
    }
}

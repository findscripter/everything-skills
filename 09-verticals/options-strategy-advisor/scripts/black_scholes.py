#!/usr/bin/env python3
"""Offline Black-Scholes pricing; modified from TraderMonty's MIT engine.
Everything Skills: explicit CLI, standard-library math, finite input checks;
removed implicit demonstration and unused network helpers. See RESOURCES.md.
"""
import argparse
import json
import math
from statistics import NormalDist

N = NormalDist()


def price_option(S, K, T, r, sigma, q=0.0, option_type="call"):
    values = (S, K, T, r, sigma, q)
    if not all(math.isfinite(v) for v in values):
        raise ValueError("All inputs must be finite")
    if min(S, K, T, sigma) <= 0:
        raise ValueError("Stock price, strike, time and volatility must be positive")
    if option_type not in ("call", "put"):
        raise ValueError("option_type must be call or put")
    d1 = (math.log(S / K) + (r - q + sigma * sigma / 2) * T) / (sigma * math.sqrt(T))
    d2 = d1 - sigma * math.sqrt(T)
    sd, kd = S * math.exp(-q * T), K * math.exp(-r * T)
    density = N.pdf(d1)
    common_theta = -sd * density * sigma / (2 * math.sqrt(T))
    if option_type == "call":
        price = sd * N.cdf(d1) - kd * N.cdf(d2)
        delta = math.exp(-q * T) * N.cdf(d1)
        theta = common_theta - r * kd * N.cdf(d2) + q * sd * N.cdf(d1)
        rho = T * kd * N.cdf(d2) / 100
    else:
        price = kd * N.cdf(-d2) - sd * N.cdf(-d1)
        delta = math.exp(-q * T) * (N.cdf(d1) - 1)
        theta = common_theta + r * kd * N.cdf(-d2) - q * sd * N.cdf(-d1)
        rho = -T * kd * N.cdf(-d2) / 100
    result = dict(price=max(0.0, price), delta=delta,
                  gamma=math.exp(-q * T) * density / (S * sigma * math.sqrt(T)),
                  theta=theta / 365, vega=sd * density * math.sqrt(T) / 100, rho=rho)
    if not all(math.isfinite(v) for v in result.values()):
        raise ValueError("Inputs exceed the numerical range of this model")
    return result


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--stock-price", type=float, required=True)
    p.add_argument("--strike", type=float, required=True)
    p.add_argument("--days", type=float, required=True)
    p.add_argument("--volatility", type=float, required=True, help="Annual decimal, e.g. 0.25")
    p.add_argument("--rate", type=float, required=True, help="Annual risk-free decimal")
    p.add_argument("--dividend-yield", type=float, default=0.0)
    p.add_argument("--option-type", choices=("call", "put"), default="call")
    p.add_argument("--json", action="store_true")
    a = p.parse_args()
    try:
        result = price_option(a.stock_price, a.strike, a.days / 365, a.rate,
                              a.volatility, a.dividend_yield, a.option_type)
    except (ValueError, OverflowError) as exc:
        p.error(str(exc))
    if a.json:
        print(json.dumps(result, allow_nan=False))
    else:
        print("European option, per-share values; theta/day, vega and rho/percentage point")
        for key, value in result.items():
            print(f"{key}: {value:.10g}")


if __name__ == "__main__":
    main()

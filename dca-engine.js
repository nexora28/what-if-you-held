(function (global) {
  "use strict";

  function getYtdDays(nowDate) {
    var now = nowDate instanceof Date ? nowDate : new Date();
    var utcToday = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    var utcJan1 = Date.UTC(now.getUTCFullYear(), 0, 1);
    return Math.max(1, Math.floor((utcToday - utcJan1) / 86400000) + 1);
  }

  function buildTimeline(prices, opts) {
    if (!Array.isArray(prices) || prices.length === 0) {
      throw new Error("Price history cannot be empty.");
    }
    var options = opts || {};
    var mode = options.mode === "hodl" ? "hodl" : "dca";
    var amount = Number(options.amount);
    var everyDays = options.everyDays === undefined ? 7 : Number(options.everyDays);

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error("Amount must be greater than 0.");
    }
    if (mode === "dca" && (!Number.isInteger(everyDays) || everyDays < 1)) {
      throw new Error("Buy interval must be at least 1 day.");
    }

    var totalInvested = 0;
    var totalCoins = 0;
    var buys = 0;
    var series = new Array(prices.length);

    for (var i = 0; i < prices.length; i++) {
      var pt = prices[i];
      var price = Number(pt.price);
      if (!Number.isFinite(price) || price <= 0) {
        throw new Error("All historical prices must be positive numbers.");
      }

      var isBuy = mode === "hodl" ? i === 0 : i % everyDays === 0;
      if (isBuy) {
        totalInvested += amount;
        totalCoins += amount / price;
        buys += 1;
      }

      var value = totalCoins * price;
      var profit = value - totalInvested;
      var roiPct = totalInvested > 0 ? (profit / totalInvested) * 100 : 0;
      var avgPrice = totalCoins > 0 ? totalInvested / totalCoins : price;

      series[i] = {
        index: i,
        date: pt.date,
        price: price,
        isBuy: isBuy,
        buys: buys,
        totalInvested: totalInvested,
        totalCoins: totalCoins,
        avgPrice: avgPrice,
        value: value,
        profit: profit,
        roiPct: roiPct
      };
    }

    var peak = series[0];
    for (var p = 1; p < series.length; p++) {
      if (series[p].value > peak.value) {
        peak = series[p];
      }
    }

    var low = series.length > 1 ? series[1] : series[0];
    for (var l = 2; l < series.length; l++) {
      if (series[l].roiPct < low.roiPct) {
        low = series[l];
      }
    }

    var finalPt = series[series.length - 1];
    var comparisonLabel;
    var comparisonValue;
    var comparisonProfit;
    var comparisonRoiPct;

    if (mode === "dca") {
      comparisonLabel = "Buy & Hold (Day 1)";
      comparisonValue = (finalPt.totalInvested / series[0].price) * finalPt.price;
      comparisonProfit = comparisonValue - finalPt.totalInvested;
      comparisonRoiPct = finalPt.totalInvested > 0 ? (comparisonProfit / finalPt.totalInvested) * 100 : 0;
    } else {
      comparisonLabel = "Weekly DCA Instead";
      var buyCount = Math.max(1, Math.ceil(series.length / 7));
      var perBuy = amount / buyCount;
      var dcaCoins = 0;
      for (var d = 0; d < series.length; d += 7) {
        dcaCoins += perBuy / series[d].price;
      }
      comparisonValue = dcaCoins * finalPt.price;
      comparisonProfit = comparisonValue - amount;
      comparisonRoiPct = amount > 0 ? (comparisonProfit / amount) * 100 : 0;
    }

    return {
      mode: mode,
      series: series,
      final: finalPt,
      peak: peak,
      low: low,
      comparisonLabel: comparisonLabel,
      comparisonValue: comparisonValue,
      comparisonProfit: comparisonProfit,
      comparisonRoiPct: comparisonRoiPct,
      // Keep aliases for backwards compatibility
      lumpSumValue: comparisonValue,
      lumpSumProfit: comparisonProfit,
      lumpSumRoiPct: comparisonRoiPct
    };
  }

  function buildDcaTimeline(prices, amount, everyDays) {
    return buildTimeline(prices, { mode: "dca", amount: amount, everyDays: everyDays });
  }

  function formatMoney(n) {
    if (!Number.isFinite(n)) return "$0.00";
    var abs = Math.abs(n);
    var formatted = abs.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return n < 0 ? "-$" + formatted : "$" + formatted;
  }

  function formatSignedMoney(n) {
    if (!Number.isFinite(n)) return "+$0.00";
    var sign = n >= 0 ? "+" : "-";
    var formatted = Math.abs(n).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return sign + "$" + formatted;
  }

  function formatSignedPct(n) {
    if (!Number.isFinite(n)) return "+0.0%";
    var sign = n >= 0 ? "+" : "-";
    return sign + Math.abs(n).toFixed(1) + "%";
  }

  function formatPrice(p) {
    if (!Number.isFinite(p) || p <= 0) return "$0.00";
    if (p >= 1) {
      return "$" + p.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    if (p >= 0.01) {
      return "$" + p.toFixed(4);
    }
    var leadingZeros = Math.max(0, Math.floor(-Math.log10(p)));
    var decimals = Math.min(10, leadingZeros + 4);
    return "$" + p.toFixed(decimals).replace(/0+$/, "").replace(/\.$/, ".00");
  }

  function formatCoins(c) {
    if (!Number.isFinite(c) || c <= 0) return "0";
    if (c >= 1e9) return (c / 1e9).toFixed(2) + "B";
    if (c >= 1e6) return (c / 1e6).toFixed(2) + "M";
    if (c >= 1e3) return c.toLocaleString("en-US", { maximumFractionDigits: 1 });
    if (c >= 1) return c.toFixed(c >= 10 ? 2 : 3);
    return c.toFixed(6);
  }

  function formatCompactUsd(n) {
    if (!Number.isFinite(n) || n <= 0) return "";
    if (n >= 1e9) return "$" + (n / 1e9).toFixed(1) + "B";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(1) + "M";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(0) + "K";
    return "$" + n.toFixed(0);
  }

  function formatAxisMoney(n) {
    if (!Number.isFinite(n)) return "$0";
    if (n >= 1e6) return "$" + (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1) + "M";
    if (n >= 1e4) return "$" + (n / 1e3).toFixed(0) + "K";
    if (n >= 1e3) return "$" + (n / 1e3).toFixed(n % 1000 === 0 ? 0 : 1) + "K";
    return "$" + Math.round(n);
  }

  function readParamsFromUrl(searchString) {
    var params = new URLSearchParams(searchString || "");
    var out = {};
    var coin = (params.get("coin") || "").trim();
    if (coin) out.coin = coin.slice(0, 80);

    var name = (params.get("name") || "").trim();
    if (name) out.name = name.slice(0, 60);

    var mode = (params.get("mode") || "").trim().toLowerCase();
    if (mode === "dca" || mode === "hodl") out.mode = mode;

    var amount = parseFloat(params.get("amount"));
    if (Number.isFinite(amount) && amount > 0 && amount <= 1000000) out.amount = amount;

    var every = parseInt(params.get("every"), 10);
    if (every === 1 || every === 7 || every === 30) out.every = every;

    var daysRaw = (params.get("days") || "").trim().toLowerCase();
    if (daysRaw === "ytd") {
      out.days = "ytd";
    } else {
      var days = parseInt(daysRaw, 10);
      if (Number.isInteger(days) && days >= 7 && days <= 1000) out.days = days;
    }

    var chain = (params.get("chain") || "").trim().toLowerCase();
    if (chain && /^[a-z0-9_-]+$/.test(chain)) out.chain = chain;

    var net = (params.get("net") || "").trim();
    var pool = (params.get("pool") || "").trim();
    if (net && pool && /^[a-z0-9_-]+$/i.test(net) && /^[a-zA-Z0-9]+$/.test(pool)) {
      out.net = net;
      out.pool = pool;
    }
    var cg = (params.get("cg") || "").trim().toLowerCase();
    if (cg && /^[a-z0-9-]{1,80}$/.test(cg)) out.cg = cg;
    return out;
  }

  function buildShareUrl(baseHref, state) {
    var url = new URL(baseHref);
    url.search = "";
    url.searchParams.set("coin", state.coin);
    if (state.coinName && state.coinName !== state.coin) {
      url.searchParams.set("name", state.coinName);
    }
    if (state.mode === "hodl") {
      url.searchParams.set("mode", "hodl");
    }
    url.searchParams.set("amount", String(state.amount));
    if (state.mode !== "hodl") {
      url.searchParams.set("every", String(state.every));
    }
    url.searchParams.set("days", String(state.days));
    if (state.chain) {
      url.searchParams.set("chain", state.chain);
    }
    if (state.net && state.pool) {
      url.searchParams.set("net", state.net);
      url.searchParams.set("pool", state.pool);
    } else if (state.cgId) {
      url.searchParams.set("cg", state.cgId);
    }
    return url.toString();
  }

  global.DcaEngine = {
    getYtdDays: getYtdDays,
    buildTimeline: buildTimeline,
    buildDcaTimeline: buildDcaTimeline,
    formatMoney: formatMoney,
    formatSignedMoney: formatSignedMoney,
    formatSignedPct: formatSignedPct,
    formatPrice: formatPrice,
    formatCoins: formatCoins,
    formatCompactUsd: formatCompactUsd,
    formatAxisMoney: formatAxisMoney,
    readParamsFromUrl: readParamsFromUrl,
    buildShareUrl: buildShareUrl
  };
})(window);

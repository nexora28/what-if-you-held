(function () {
  "use strict";

  var E = window.DcaEngine;
  var BINANCE_URL = "https://api.binance.com/api/v3/klines";
  var GECKO_BASE = "https://api.geckoterminal.com/api/v2";
  var DEXSCREENER_SEARCH = "https://api.dexscreener.com/latest/dex/search?q=";
  var COINGECKO_BASE = "https://api.coingecko.com/api/v3";

  var CHAINS = [
    { id: "", label: "All Chains", color: "#FF85B3" },
    { id: "solana", label: "Solana", color: "#9945FF" },
    { id: "eth", label: "Ethereum", color: "#627EEA" },
    { id: "base", label: "Base", color: "#0052FF" },
    { id: "bsc", label: "BNB", color: "#F0B90B" },
    { id: "robinhood", label: "Robinhood", color: "#00C805" },
    { id: "stable", label: "Stable", color: "#10B981" },
    { id: "arc", label: "Arc", color: "#3B82F6" },
    { id: "hyperevm", label: "HyperEVM", color: "#14B8A6" },
    { id: "monad", label: "Monad", color: "#836EF9" },
    { id: "megaeth", label: "MegaETH", color: "#FF6B9D" },
    { id: "abstract", label: "Abstract", color: "#22C55E" },
    { id: "berachain", label: "Berachain", color: "#D97706" },
    { id: "sonic", label: "Sonic", color: "#F97316" },
    { id: "plasma", label: "Plasma", color: "#6366F1" },
    { id: "tempo", label: "Tempo", color: "#EC4899" },
    { id: "arbitrum", label: "Arbitrum", color: "#28A0F0" },
    { id: "polygon_pos", label: "Polygon", color: "#8247E5" },
    { id: "avax", label: "Avalanche", color: "#E84142" },
    { id: "sui-network", label: "Sui", color: "#4DA2FF" },
    { id: "ton", label: "TON", color: "#0098EA" },
    { id: "optimism", label: "Optimism", color: "#FF0420" }
  ];

  var DEXSCREENER_CHAIN_MAP = {
    solana: "solana",
    ethereum: "eth",
    eth: "eth",
    base: "base",
    bsc: "bsc",
    robinhood: "robinhood",
    stable: "stable",
    arc: "arc",
    hyperevm: "hyperevm",
    monad: "monad",
    megaeth: "megaeth",
    abstract: "abstract",
    berachain: "berachain",
    sonic: "sonic",
    plasma: "plasma",
    tempo: "tempo",
    arbitrum: "arbitrum",
    polygon: "polygon_pos",
    avalanche: "avax",
    sui: "sui-network",
    ton: "ton",
    optimism: "optimism"
  };

  var CHAIN_LABEL_MAP = {
    solana: "Solana",
    eth: "Ethereum",
    ethereum: "Ethereum",
    base: "Base",
    bsc: "BNB",
    robinhood: "Robinhood",
    stable: "Stable",
    arc: "Arc",
    hyperevm: "HyperEVM",
    hyperliquid: "Hyperliquid",
    monad: "Monad",
    megaeth: "MegaETH",
    abstract: "Abstract",
    berachain: "Berachain",
    sonic: "Sonic",
    plasma: "Plasma",
    tempo: "Tempo",
    unichain: "Unichain",
    ink: "Ink",
    "world-chain": "World Chain",
    arbitrum: "Arbitrum",
    polygon_pos: "Polygon",
    polygon: "Polygon",
    avax: "Avalanche",
    avalanche: "Avalanche",
    "sui-network": "Sui",
    sui: "Sui",
    ton: "TON",
    optimism: "Optimism"
  };

  var PRESETS = [
    { symbol: "BTC", name: "Bitcoin", type: "binance" },
    { symbol: "ETH", name: "Ethereum", type: "binance" },
    { symbol: "SOL", name: "Solana", type: "binance" },
    { symbol: "HYPE", name: "Hyperliquid", type: "cg", cgId: "hyperliquid" },
    { symbol: "BNB", name: "BNB", type: "binance" },
    { symbol: "ZEC", name: "Zcash", type: "binance" },
    { symbol: "XMR", name: "Monero", type: "cg", cgId: "monero" },
    { symbol: "PUMP", name: "Pump.fun", type: "binance" }
  ];

  var KNOWN_NAMES = {
    BTC: "Bitcoin",
    ETH: "Ethereum",
    SOL: "Solana",
    DOGE: "Dogecoin",
    PEPE: "Pepe",
    WIF: "dogwifhat",
    BONK: "Bonk",
    SHIB: "Shiba Inu",
    FLOKI: "Floki",
    BOME: "BOOK OF MEME",
    MEME: "Memecoin",
    PNUT: "Peanut the Squirrel",
    NEIRO: "Neiro",
    FARTCOIN: "Fartcoin",
    POPCAT: "Popcat",
    SPX: "SPX6900",
    BRETT: "Brett",
    TOSHI: "Toshi",
    MOG: "Mog Coin",
    BNB: "BNB",
    XRP: "XRP",
    ADA: "Cardano",
    AVAX: "Avalanche",
    LINK: "Chainlink",
    SUI: "Sui",
    TON: "Toncoin",
    ARB: "Arbitrum",
    OP: "Optimism",
    MATIC: "Polygon",
    POL: "Polygon",
    UNI: "Uniswap",
    AAVE: "Aave",
    PENGU: "Pudgy Penguins",
    TRUMP: "Official Trump",
    HYPE: "Hyperliquid",
    KAS: "Kaspa",
    TRX: "TRON",
    TAO: "Bittensor",
    ENA: "Ethena",
    NEAR: "NEAR Protocol",
    APT: "Aptos",
    DOT: "Polkadot",
    ATOM: "Cosmos Hub",
    LTC: "Litecoin",
    BCH: "Bitcoin Cash",
    XLM: "Stellar",
    HBAR: "Hedera",
    SEI: "Sei",
    INJ: "Injective",
    TIA: "Celestia",
    STRK: "Starknet",
    MNT: "Mantle",
    ONDO: "Ondo",
    JUP: "Jupiter",
    ZEC: "Zcash",
    XMR: "Monero",
    PUMP: "Pump.fun"
  };

  var DCA_AMOUNTS = [10, 20, 50, 100];
  var HODL_AMOUNTS = [50, 100, 500, 1000];
  var SPEEDS = [0.5, 1, 2, 4];
  var BASE_DURATION_MS = 8500;
  var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var els = {
    chainStrip: document.getElementById("chain-strip"),
    presetStrip: document.getElementById("preset-strip"),
    searchForm: document.getElementById("search-form"),
    coinInput: document.getElementById("coin-input"),
    searchResults: document.getElementById("search-results"),
    amountLabel: document.getElementById("amount-label"),
    amountInput: document.getElementById("amount-input"),
    amountPills: document.getElementById("amount-pills"),
    freqGroup: document.getElementById("freq-group"),
    stageCard: document.getElementById("stage-card"),
    activeCoin: document.getElementById("active-coin"),
    activeName: document.getElementById("active-name"),
    activeSource: document.getElementById("active-source"),
    activeModeBadge: document.getElementById("active-mode-badge"),
    liveDate: document.getElementById("live-date"),
    livePrice: document.getElementById("live-price"),
    heroValue: document.getElementById("hero-value"),
    heroRoi: document.getElementById("hero-roi"),
    heroProfit: document.getElementById("hero-profit"),
    heroInvested: document.getElementById("hero-invested"),
    heroCoins: document.getElementById("hero-coins"),
    mascotWrap: document.getElementById("mascot-wrap"),
    mascotCaption: document.getElementById("mascot-caption"),
    dataNotice: document.getElementById("data-notice"),
    chartFrame: document.getElementById("chart-frame"),
    canvas: document.getElementById("dca-chart"),
    tooltip: document.getElementById("chart-tooltip"),
    loadingOverlay: document.getElementById("loading-overlay"),
    loadingText: document.getElementById("loading-text"),
    errorOverlay: document.getElementById("error-overlay"),
    errorText: document.getElementById("error-text"),
    btnRetry: document.getElementById("btn-retry"),
    btnPlayPause: document.getElementById("btn-play-pause"),
    btnReplay: document.getElementById("btn-replay"),
    btnSpeed: document.getElementById("btn-speed"),
    scrubber: document.getElementById("scrubber"),
    dayCounter: document.getElementById("day-counter"),
    statInvested: document.getElementById("stat-invested"),
    statBuys: document.getElementById("stat-buys"),
    statPeak: document.getElementById("stat-peak"),
    statPeakDate: document.getElementById("stat-peak-date"),
    statLow: document.getElementById("stat-low"),
    statLowDate: document.getElementById("stat-low-date"),
    statCompareLabel: document.getElementById("stat-compare-label"),
    statCompare: document.getElementById("stat-compare"),
    statCompareRoi: document.getElementById("stat-compare-roi"),
    btnSavePng: document.getElementById("btn-save-png"),
    btnExportVideo: document.getElementById("btn-export-video"),
    btnCopyLink: document.getElementById("btn-copy-link"),
    btnPostX: document.getElementById("btn-post-x")
  };

  var state = {
    coin: "BTC",
    coinName: "Bitcoin",
    chain: "",
    net: null,
    pool: null,
    cgId: null,
    createdDate: null,
    sourceLabel: "BINANCE",
    mode: "dca",
    amount: 20,
    every: 7,
    days: 365,
    speedIdx: 1,
    playing: false,
    progress: 0,
    hoverIndex: null,
    timeline: null,
    prices: null,
    lastFrameTs: 0,
    rafId: null,
    searchItems: [],
    searchSelectedIdx: -1,
    exportingVideo: false
  };

  var priceCache = new Map();
  var searchCache = new Map();
  var fetchAbort = null;
  var searchAbort = null;
  var searchTimer = null;
  var canvasWidth = 0;
  var canvasHeight = 0;
  var ctx = els.canvas.getContext("2d");

  function fmtDateUtc(ms) {
    var d = new Date(ms);
    return (
      d.getUTCFullYear() + "-" +
      String(d.getUTCMonth() + 1).padStart(2, "0") + "-" +
      String(d.getUTCDate()).padStart(2, "0")
    );
  }

  function isoToDateOnly(isoStr) {
    if (!isoStr || typeof isoStr !== "string") return null;
    var match = isoStr.match(/^\d{4}-\d{2}-\d{2}/);
    return match ? match[0] : null;
  }

  function formatChainName(id) {
    if (!id) return "DEX";
    return CHAIN_LABEL_MAP[id.toLowerCase()] || id.replace(/[_-]/g, " ").toUpperCase();
  }

  function requestedDaysCount() {
    return state.days === "ytd" ? E.getYtdDays(new Date()) : Number(state.days);
  }

  function displayTicker(raw) {
    var c = (raw || "").trim().toUpperCase().replace(/^\$/, "");
    if (c.endsWith("USDT") && c.length > 4) return c.slice(0, -4);
    return c;
  }

  function resolveKnownName(symbol, fallback) {
    if (fallback && fallback.trim()) return fallback.trim();
    var sym = displayTicker(symbol);
    return KNOWN_NAMES[sym] || sym;
  }

  function cacheKey(coin, net, pool, reqDays) {
    return (net && pool ? net + ":" + pool : coin.toUpperCase()) + "|" + reqDays;
  }

  function modeBadgeText() {
    if (state.mode === "hodl") return "Buy & Hold";
    if (state.every === 1) return "Daily DCA";
    if (state.every === 30) return "Monthly DCA";
    return "Weekly DCA";
  }

  function cadenceWord() {
    if (state.every === 1) return "day";
    if (state.every === 30) return "month";
    return "week";
  }

  function fetchBinanceDaily(symbol, reqDays, knownName, signal) {
    var sym = displayTicker(symbol);
    var pair = sym + "USDT";
    var limit = Math.min(Math.max(reqDays, 1), 1000);
    var url = BINANCE_URL + "?symbol=" + encodeURIComponent(pair) + "&interval=1d&limit=" + limit;
    return fetch(url, { signal: signal }).then(function (res) {
      if (!res.ok) {
        var err = new Error("Binance HTTP " + res.status);
        err.status = res.status;
        throw err;
      }
      return res.json();
    }).then(function (rows) {
      if (!Array.isArray(rows) || rows.length === 0) {
        throw new Error("No Binance candles found.");
      }
      var lastMs = rows[rows.length - 1][0];
      if (Date.now() - lastMs > 7 * 86400000) {
        throw new Error("Binance pair is stale/delisted.");
      }
      var prices = [];
      for (var i = 0; i < rows.length; i++) {
        var p = Number(rows[i][4]);
        if (Number.isFinite(p) && p > 0) {
          prices.push({ date: fmtDateUtc(rows[i][0]), price: p });
        }
      }
      if (!prices.length) throw new Error("Empty Binance price series.");
      return {
        prices: prices,
        symbol: sym,
        name: resolveKnownName(sym, knownName),
        sourceLabel: "BINANCE",
        net: null,
        pool: null,
        // Binance's first candle isn't a creation date; listing is inferred from candle count instead
        createdDate: null
      };
    });
  }

  function parseGeckoSearch(payload) {
    var includedMap = {};
    var included = Array.isArray(payload && payload.included) ? payload.included : [];
    for (var j = 0; j < included.length; j++) {
      var inc = included[j];
      if (inc && inc.id && inc.attributes) {
        includedMap[inc.id] = {
          name: inc.attributes.name || "",
          symbol: inc.attributes.symbol || ""
        };
      }
    }

    var list = Array.isArray(payload && payload.data) ? payload.data : [];
    var seen = new Set();
    var parsed = [];
    for (var i = 0; i < list.length; i++) {
      var poolObj = list[i];
      if (!poolObj || !poolObj.id || !poolObj.attributes) continue;
      var uIdx = poolObj.id.indexOf("_");
      if (uIdx <= 0) continue;
      var network = poolObj.id.slice(0, uIdx);
      var address = poolObj.id.slice(uIdx + 1);
      var key = network + ":" + address;
      if (seen.has(key)) continue;
      seen.add(key);

      var pairName = poolObj.attributes.name || address.slice(0, 8);
      var baseId = poolObj.relationships && poolObj.relationships.base_token && poolObj.relationships.base_token.data
        ? poolObj.relationships.base_token.data.id
        : null;
      var baseMeta = baseId && includedMap[baseId] ? includedMap[baseId] : null;
      var symbol = (baseMeta && baseMeta.symbol) || pairName.split("/")[0].trim().replace(/^\$/, "") || "TOKEN";
      var fullName = (baseMeta && baseMeta.name) || resolveKnownName(symbol, "");
      var liq = parseFloat(poolObj.attributes.reserve_in_usd || "0");
      parsed.push({
        network: network,
        address: address,
        pairName: pairName,
        symbol: symbol.toUpperCase(),
        name: fullName,
        liquidityUsd: Number.isFinite(liq) ? liq : 0,
        createdDate: isoToDateOnly(poolObj.attributes.pool_created_at)
      });
    }
    parsed.sort(function (a, b) {
      return b.liquidityUsd - a.liquidityUsd;
    });
    return parsed.slice(0, 10);
  }

  function searchDexScreener(query, networkFilter, signal) {
    return fetch(DEXSCREENER_SEARCH + encodeURIComponent(query), { signal: signal })
      .then(function (res) {
        if (!res.ok) throw new Error("DexScreener HTTP " + res.status);
        return res.json();
      })
      .then(function (payload) {
        var pairs = Array.isArray(payload && payload.pairs) ? payload.pairs : [];
        var seen = new Set();
        var out = [];
        for (var i = 0; i < pairs.length; i++) {
          var p = pairs[i];
          if (!p || !p.pairAddress || !p.baseToken) continue;
          var rawChain = (p.chainId || "").toLowerCase();
          if (!rawChain) continue;
          var mappedNet = DEXSCREENER_CHAIN_MAP[rawChain] || rawChain;
          if (networkFilter && mappedNet !== networkFilter) continue;
          var key = mappedNet + ":" + p.pairAddress;
          if (seen.has(key)) continue;
          seen.add(key);

          var liq = p.liquidity && Number(p.liquidity.usd) ? Number(p.liquidity.usd) : 0;
          var createdDate = p.pairCreatedAt ? fmtDateUtc(p.pairCreatedAt) : null;
          out.push({
            network: mappedNet,
            address: p.pairAddress,
            pairName: (p.baseToken.symbol || "?") + " / " + ((p.quoteToken && p.quoteToken.symbol) || "USD"),
            symbol: (p.baseToken.symbol || "TOKEN").toUpperCase(),
            name: p.baseToken.name || resolveKnownName(p.baseToken.symbol || "", ""),
            liquidityUsd: liq,
            createdDate: createdDate
          });
        }
        out.sort(function (a, b) {
          return b.liquidityUsd - a.liquidityUsd;
        });
        return out.slice(0, 10);
      });
  }

  function searchPools(query, networkFilter, signal) {
    var key = query.trim().toLowerCase() + "|" + (networkFilter || "all");
    if (searchCache.has(key)) {
      return Promise.resolve(searchCache.get(key));
    }
    var url =
      GECKO_BASE + "/search/pools?query=" + encodeURIComponent(query) +
      "&include=base_token&page=1" +
      (networkFilter ? "&network=" + encodeURIComponent(networkFilter) : "");

    return fetch(url, {
      signal: signal,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("GeckoTerminal HTTP " + res.status);
        return res.json();
      })
      .then(parseGeckoSearch)
      .catch(function (err) {
        if (err && err.name === "AbortError") throw err;
        // Fall back to DexScreener when GeckoTerminal rate-limits or hiccups
        return searchDexScreener(query, networkFilter, signal);
      })
      .then(function (items) {
        searchCache.set(key, items);
        return items;
      });
  }

  function fetchGeckoPoolDaily(network, address, reqDays, meta, signal) {
    var limit = Math.min(Math.max(reqDays, 1), 1000);
    var url =
      GECKO_BASE + "/networks/" + encodeURIComponent(network) +
      "/pools/" + encodeURIComponent(address) +
      "/ohlcv/day?aggregate=1&limit=" + limit + "&currency=usd";

    return fetch(url, {
      signal: signal,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) {
          if (res.status === 429) {
            throw new Error("GeckoTerminal rate limit hit — wait a few seconds and tap Try Again.");
          }
          throw new Error("Could not load " + formatChainName(network) + " pool data (HTTP " + res.status + ").");
        }
        return res.json();
      })
      .then(function (payload) {
        var raw = payload && payload.data && payload.data.attributes && payload.data.attributes.ohlcv_list;
        if (!Array.isArray(raw) || raw.length === 0) {
          throw new Error("No daily candles available for this pool yet.");
        }
        var sorted = raw.slice().sort(function (a, b) {
          return a[0] - b[0];
        });
        var trimmed = sorted.length > reqDays ? sorted.slice(sorted.length - reqDays) : sorted;
        var prices = [];
        for (var i = 0; i < trimmed.length; i++) {
          var close = Number(trimmed[i][4]);
          if (Number.isFinite(close) && close > 0) {
            prices.push({ date: fmtDateUtc(trimmed[i][0] * 1000), price: close });
          }
        }
        if (!prices.length) throw new Error("DEX pool returned no valid prices.");
        var sym = displayTicker((meta && meta.symbol) || "TOKEN");
        return {
          prices: prices,
          symbol: sym,
          name: resolveKnownName(sym, meta && meta.name),
          sourceLabel: formatChainName(network).toUpperCase() + " DEX",
          net: network,
          pool: address,
          createdDate: (meta && meta.createdDate) || null
        };
      });
  }

  function searchCoinGecko(query, signal) {
    var key = "cg|" + query.trim().toLowerCase();
    if (searchCache.has(key)) {
      return Promise.resolve(searchCache.get(key));
    }
    return fetch(COINGECKO_BASE + "/search?query=" + encodeURIComponent(query), {
      signal: signal,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("CoinGecko search HTTP " + res.status);
        return res.json();
      })
      .then(function (payload) {
        var coins = Array.isArray(payload && payload.coins) ? payload.coins : [];
        var out = coins.slice(0, 6).map(function (c) {
          return {
            kind: "cg",
            cgId: c.id,
            symbol: (c.symbol || "").toUpperCase(),
            name: c.name || c.symbol || c.id,
            rank: c.market_cap_rank || null
          };
        });
        searchCache.set(key, out);
        return out;
      });
  }

  // Only auto-pick on an exact ticker or name match, so a typo never loads some random coin
  function pickBestCoin(coins, raw) {
    var sym = displayTicker(raw);
    var lower = raw.trim().toLowerCase();
    var matches = coins.filter(function (c) {
      return c.symbol === sym || c.name.toLowerCase() === lower;
    });
    matches.sort(function (a, b) {
      return (a.rank || 1e9) - (b.rank || 1e9);
    });
    return matches[0] || null;
  }

  function fetchCoinGeckoDaily(cgId, reqDays, meta, signal) {
    // shortcut: CoinGecko's free keyless API caps history at 365 days; add a Demo API key to go further
    var days = Math.min(Math.max(reqDays, 1), 365);
    var url =
      COINGECKO_BASE + "/coins/" + encodeURIComponent(cgId) +
      "/market_chart?vs_currency=usd&days=" + days + "&interval=daily";
    return fetch(url, { signal: signal, headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) {
          if (res.status === 429) {
            throw new Error("CoinGecko rate limit hit — wait about a minute and tap Try Again.");
          }
          throw new Error("Could not load CoinGecko data (HTTP " + res.status + ").");
        }
        return res.json();
      })
      .then(function (payload) {
        var raw = Array.isArray(payload && payload.prices) ? payload.prices : [];
        // CoinGecko adds a live "now" point on top of the daily ones; keep one price per UTC day (latest wins)
        var byDate = new Map();
        for (var i = 0; i < raw.length; i++) {
          var p = Number(raw[i][1]);
          if (Number.isFinite(p) && p > 0) {
            byDate.set(fmtDateUtc(raw[i][0]), p);
          }
        }
        var prices = [];
        byDate.forEach(function (price, date) {
          prices.push({ date: date, price: price });
        });
        prices.sort(function (a, b) {
          return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
        });
        if (prices.length > days) prices = prices.slice(prices.length - days);
        if (!prices.length) throw new Error("No CoinGecko price history for this coin yet.");
        var sym = displayTicker((meta && meta.symbol) || cgId);
        return {
          prices: prices,
          symbol: sym,
          name: resolveKnownName(sym, meta && meta.name),
          sourceLabel: "COINGECKO",
          net: null,
          pool: null,
          cgId: cgId,
          createdDate: prices[0].date
        };
      });
  }

  function fetchViaDex(raw, chainFilter, reqDays, signal) {
    return searchPools(raw, chainFilter, signal).then(function (pools) {
      if (!pools.length) {
        var scope = chainFilter ? " on " + formatChainName(chainFilter) : "";
        throw new Error("Could not find '" + raw + "'" + scope + ". Try All Chains or paste a contract address.");
      }
      var top = pools[0];
      return fetchGeckoPoolDaily(top.network, top.address, reqDays, top, signal);
    });
  }

  function fetchViaCoinGeckoThenDex(raw, chainFilter, reqDays, signal) {
    return searchCoinGecko(raw, signal)
      .then(function (coins) {
        var best = pickBestCoin(coins, raw);
        if (!best) throw new Error("No exact CoinGecko match.");
        return fetchCoinGeckoDaily(best.cgId, reqDays, best, signal);
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") throw err;
        return fetchViaDex(raw, chainFilter, reqDays, signal);
      });
  }

  function resolveAndFetchCoin(selection, reqDays, signal) {
    var key = selection.cgId
      ? "cg:" + selection.cgId + "|" + reqDays
      : cacheKey(selection.coin, selection.net, selection.pool, reqDays);
    if (priceCache.has(key)) {
      return Promise.resolve(priceCache.get(key));
    }

    var work;
    if (selection.cgId) {
      work = fetchCoinGeckoDaily(selection.cgId, reqDays, { symbol: selection.coin, name: selection.name }, signal);
    } else if (selection.net && selection.pool) {
      work = fetchGeckoPoolDaily(
        selection.net,
        selection.pool,
        reqDays,
        { symbol: selection.coin, name: selection.name, createdDate: selection.createdDate },
        signal
      );
    } else {
      var raw = selection.coin.trim();
      var preset = PRESETS.find(function (p) {
        return p.symbol === raw.toUpperCase();
      });
      var chainFilter = selection.chain || "";
      var preferDex = Boolean(chainFilter) || (preset && preset.type === "dex") || !/^[a-z0-9]{1,12}$/i.test(raw);

      if (!preferDex) {
        // Binance -> CoinGecko (L1s/L2s/alts like HYPE, KAS) -> DEX pools. Any Binance failure falls
        // through, since Binance blocks some regions (e.g. HTTP 451 in the US).
        work = fetchBinanceDaily(raw, reqDays, selection.name || (preset && preset.name), signal).catch(function (err) {
          if (err && err.name === "AbortError") throw err;
          return fetchViaCoinGeckoThenDex(raw, chainFilter, reqDays, signal);
        });
      } else {
        work = fetchViaDex(raw, chainFilter || (preset && preset.chain) || "", reqDays, signal);
      }
    }

    return work.then(function (data) {
      priceCache.set(key, data);
      if (data.cgId) {
        priceCache.set("cg:" + data.cgId + "|" + reqDays, data);
      } else {
        priceCache.set(cacheKey(data.symbol, data.net, data.pool, reqDays), data);
      }
      return data;
    });
  }

  function fetchChainTopPools(network, signal) {
    var key = "top|" + network;
    if (searchCache.has(key)) {
      return Promise.resolve(searchCache.get(key));
    }
    var url = GECKO_BASE + "/networks/" + encodeURIComponent(network) + "/pools?include=base_token&page=1";
    return fetch(url, {
      signal: signal,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) {
          var err = new Error("GeckoTerminal HTTP " + res.status);
          err.status = res.status;
          throw err;
        }
        return res.json();
      })
      .then(parseGeckoSearch)
      .then(function (items) {
        searchCache.set(key, items);
        return items;
      });
  }

  function updateSearchPlaceholder() {
    var active = CHAINS.find(function (c) {
      return c.id === state.chain;
    });
    els.coinInput.placeholder = active && active.id
      ? "Search " + active.label + " coins or paste contract address..."
      : "Search any coin, memecoin, or paste contract address...";
  }

  function renderChains() {
    els.chainStrip.innerHTML = "";
    CHAINS.forEach(function (ch) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chain-btn";
      btn.dataset.chain = ch.id;
      btn.innerHTML = "<span class=\"chain-dot\" style=\"background:" + ch.color + "\"></span><span>" + ch.label + "</span>";
      btn.addEventListener("click", function () {
        state.chain = ch.id;
        syncActiveControls();
        updateSearchPlaceholder();
        updateUrlSilent();
        var q = els.coinInput.value.trim();
        var isNewQuery = q.length >= 2 && displayTicker(q) !== state.coin.toUpperCase();
        if (ch.id) {
          if (isNewQuery) {
            triggerSearch(q);
          } else {
            triggerChainBrowse(ch.id);
          }
        } else if (isNewQuery) {
          triggerSearch(q);
        } else {
          hideDropdown();
        }
      });
      els.chainStrip.appendChild(btn);
    });
  }

  function renderPresets() {
    els.presetStrip.innerHTML = "";
    PRESETS.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.symbol = item.symbol;
      btn.innerHTML =
        "<span class=\"chip-sym\">$" + item.symbol + "</span>" +
        "<span class=\"chip-sep\">&middot;</span>" +
        "<span class=\"chip-name\">" + item.name + "</span>";
      btn.addEventListener("click", function () {
        hideDropdown();
        els.coinInput.value = item.symbol;
        loadCoin({
          coin: item.symbol,
          name: item.name,
          chain: item.type === "dex" ? item.chain : "",
          cgId: item.cgId || null,
          net: null,
          pool: null
        });
      });
      els.presetStrip.appendChild(btn);
    });
  }

  function renderAmountPills() {
    var list = state.mode === "hodl" ? HODL_AMOUNTS : DCA_AMOUNTS;
    els.amountPills.innerHTML = "";
    list.forEach(function (val) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill" + (state.amount === val ? " is-active" : "");
      btn.dataset.amount = String(val);
      btn.textContent = "$" + val.toLocaleString("en-US");
      btn.addEventListener("click", function () {
        state.amount = val;
        els.amountInput.value = String(val);
        syncActiveControls();
        recomputeAndPlay(!prefersReducedMotion);
        updateUrlSilent();
      });
      els.amountPills.appendChild(btn);
    });
  }

  function syncActiveControls() {
    document.querySelectorAll("[data-mode]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.mode === state.mode);
    });
    els.freqGroup.hidden = state.mode === "hodl";
    els.amountLabel.textContent = state.mode === "hodl" ? "One-time buy" : "Buy amount";
    els.activeModeBadge.textContent = modeBadgeText();

    els.chainStrip.querySelectorAll(".chain-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.chain === state.chain);
    });
    els.presetStrip.querySelectorAll(".chip").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.symbol === state.coin.toUpperCase());
    });
    els.amountPills.querySelectorAll(".pill").forEach(function (btn) {
      btn.classList.toggle("is-active", Number(btn.dataset.amount) === state.amount);
    });
    document.querySelectorAll("[data-every]").forEach(function (btn) {
      btn.classList.toggle("is-active", Number(btn.dataset.every) === state.every);
    });
    document.querySelectorAll("[data-days]").forEach(function (btn) {
      btn.classList.toggle("is-active", String(btn.dataset.days) === String(state.days));
    });
  }

  function setLoading(show, text) {
    els.loadingOverlay.hidden = !show;
    if (text) els.loadingText.textContent = text;
    if (show) els.errorOverlay.hidden = true;
  }

  function setError(message) {
    els.loadingOverlay.hidden = true;
    els.errorOverlay.hidden = false;
    els.errorText.textContent = message;
  }

  function updateDataNotice(data, reqDays) {
    var len = data.prices.length;
    var firstDate = data.prices[0].date;
    var reqStartMs = Date.now() - reqDays * 86400000;
    var reqStartDate = fmtDateUtc(reqStartMs);

    if (data.sourceLabel === "BINANCE" && len < reqDays - 2) {
      els.dataNotice.hidden = false;
      els.dataNotice.textContent = "Started from listing date: " + firstDate + " (" + len + " days available)";
      return;
    }

    if (data.sourceLabel === "COINGECKO") {
      if (len < Math.min(reqDays, 365) - 2) {
        els.dataNotice.hidden = false;
        els.dataNotice.textContent = "Started from launch date: " + firstDate + " (" + len + " days available)";
      } else if (reqDays > 365) {
        els.dataNotice.hidden = false;
        els.dataNotice.textContent = "Showing the last 365 days (CoinGecko free data limit)";
      } else {
        els.dataNotice.hidden = true;
      }
      return;
    }

    if (data.createdDate && data.createdDate >= reqStartDate) {
      els.dataNotice.hidden = false;
      els.dataNotice.textContent = "Started from creation date: " + firstDate + " (" + len + " days since launch)";
      return;
    }

    if (len < reqDays - 2) {
      var suffix = data.createdDate ? " (created " + data.createdDate + ")" : "";
      els.dataNotice.hidden = false;
      els.dataNotice.textContent = "Showing latest " + len + " available DEX days from " + data.sourceLabel + suffix;
      return;
    }

    els.dataNotice.hidden = true;
  }

  function loadCoin(selection) {
    if (fetchAbort) fetchAbort.abort();
    fetchAbort = new AbortController();
    stopAnimation();

    var reqDays = requestedDaysCount();
    state.coin = displayTicker(selection.coin);
    state.coinName = resolveKnownName(state.coin, selection.name);
    state.net = selection.net || null;
    state.pool = selection.pool || null;
    state.cgId = selection.cgId || null;
    syncActiveControls();
    setLoading(true, "Picking $" + state.coin + " candles...");

    var localAbort = fetchAbort;
    resolveAndFetchCoin(selection, reqDays, localAbort.signal)
      .then(function (data) {
        if (localAbort.signal.aborted) return;
        state.coin = data.symbol;
        state.coinName = data.name;
        state.net = data.net;
        state.pool = data.pool;
        state.cgId = data.cgId || null;
        state.createdDate = data.createdDate;
        state.sourceLabel = data.sourceLabel;
        state.prices = data.prices;

        els.activeCoin.textContent = "$" + data.symbol;
        els.activeName.textContent = data.name;
        els.activeSource.textContent = data.sourceLabel;
        syncActiveControls();
        updateDataNotice(data, reqDays);

        setLoading(false);
        recomputeAndPlay(!prefersReducedMotion);
        updateUrlSilent();
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return;
        setError((err && err.message) || "Failed to load historical prices.");
      });
  }

  function recomputeAndPlay(shouldAnimate) {
    if (!state.prices || !state.prices.length) return;
    try {
      state.timeline = E.buildTimeline(state.prices, {
        mode: state.mode,
        amount: state.amount,
        everyDays: state.every
      });
    } catch (err) {
      setError(err.message);
      return;
    }

    var lastIdx = state.timeline.series.length - 1;
    els.scrubber.max = String(Math.max(lastIdx, 1));
    state.hoverIndex = null;
    els.tooltip.hidden = true;
    updateSummaryCards();

    if (shouldAnimate && lastIdx > 0) {
      state.progress = 0;
      startAnimation();
    } else {
      state.progress = lastIdx;
      state.playing = false;
      updatePlayButton();
      renderFrame();
    }
  }

  function updateSummaryCards() {
    var tl = state.timeline;
    if (!tl) return;
    var f = tl.final;
    els.statInvested.textContent = E.formatMoney(f.totalInvested);
    if (tl.mode === "hodl") {
      els.statBuys.textContent = "1 buy on " + tl.series[0].date + " | " + E.formatPrice(f.avgPrice);
    } else {
      var buyWord = f.buys === 1 ? "buy" : "buys";
      els.statBuys.textContent = f.buys + " " + buyWord + " | avg " + E.formatPrice(f.avgPrice);
    }

    els.statPeak.textContent = E.formatMoney(tl.peak.value);
    els.statPeakDate.textContent = E.formatSignedPct(tl.peak.roiPct) + " on " + tl.peak.date;

    els.statLow.textContent = E.formatMoney(tl.low.value);
    els.statLowDate.textContent = E.formatSignedPct(tl.low.roiPct) + " on " + tl.low.date;

    els.statCompareLabel.textContent = tl.comparisonLabel;
    els.statCompare.textContent = E.formatMoney(tl.comparisonValue);
    var myLabel = tl.mode === "hodl" ? "Hold" : "DCA";
    els.statCompareRoi.textContent = E.formatSignedPct(tl.comparisonRoiPct) + " vs " + myLabel + " " + E.formatSignedPct(f.roiPct);
  }

  function updateMascotMood(roiPct) {
    var mood;
    var caption;
    if (roiPct >= 5) {
      mood = "mood-happy";
      caption = roiPct >= 50 ? "to the moon!" : "yay! up nicely";
    } else if (roiPct >= -5) {
      mood = "mood-cozy";
      caption = "cozy vibes";
    } else {
      mood = "mood-sweat";
      caption = roiPct <= -35 ? "stay strong!" : "lil dip...";
    }
    els.mascotWrap.classList.remove("mood-happy", "mood-cozy", "mood-sweat");
    els.mascotWrap.classList.add(mood);
    els.mascotCaption.textContent = caption;
  }

  function updatePlayButton() {
    if (state.playing) {
      els.btnPlayPause.textContent = "Pause";
      els.btnPlayPause.setAttribute("aria-label", "Pause animation");
    } else {
      var atEnd = state.timeline && state.progress >= state.timeline.series.length - 1 - 0.001;
      els.btnPlayPause.textContent = atEnd ? "Replay" : "Play";
      els.btnPlayPause.setAttribute("aria-label", atEnd ? "Replay animation" : "Play animation");
    }
  }

  function startAnimation() {
    stopAnimation();
    state.playing = true;
    state.lastFrameTs = performance.now();
    updatePlayButton();
    state.rafId = requestAnimationFrame(tick);
  }

  function stopAnimation() {
    state.playing = false;
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    updatePlayButton();
  }

  function tick(now) {
    if (!state.playing || !state.timeline) return;
    var lastIdx = state.timeline.series.length - 1;
    var dt = Math.min(now - state.lastFrameTs, 64);
    state.lastFrameTs = now;

    var duration = BASE_DURATION_MS / SPEEDS[state.speedIdx];
    state.progress += (dt / duration) * Math.max(lastIdx, 1);

    if (state.progress >= lastIdx) {
      state.progress = lastIdx;
      state.playing = false;
      state.rafId = null;
      updatePlayButton();
      renderFrame();
      return;
    }

    renderFrame();
    state.rafId = requestAnimationFrame(tick);
  }

  function getInterpolatedPoint(series, progress) {
    var lastIdx = series.length - 1;
    var clamped = Math.max(0, Math.min(lastIdx, progress));
    var lo = Math.floor(clamped);
    var hi = Math.min(lastIdx, lo + 1);
    var frac = clamped - lo;
    var a = series[lo];
    var b = series[hi];
    var val = a.value + (b.value - a.value) * frac;
    var invested = a.totalInvested;
    var profit = val - invested;
    return {
      index: clamped,
      loIndex: lo,
      date: b.date && frac > 0.5 ? b.date : a.date,
      price: a.price + (b.price - a.price) * frac,
      value: val,
      totalInvested: invested,
      totalCoins: a.totalCoins,
      profit: profit,
      roiPct: invested > 0 ? (profit / invested) * 100 : 0
    };
  }

  function renderFrame() {
    var tl = state.timeline;
    if (!tl) return;
    var series = tl.series;
    var lastIdx = series.length - 1;
    var cur = getInterpolatedPoint(series, state.progress);
    var isUp = cur.value >= cur.totalInvested - 0.001;

    els.stageCard.classList.toggle("is-up", isUp);
    els.stageCard.classList.toggle("is-down", !isUp);

    els.liveDate.textContent = cur.date;
    els.livePrice.textContent = E.formatPrice(cur.price);
    els.heroValue.textContent = E.formatMoney(cur.value);
    els.heroRoi.textContent = E.formatSignedPct(cur.roiPct);
    els.heroProfit.textContent = E.formatSignedMoney(cur.profit);
    els.heroInvested.textContent = E.formatMoney(cur.totalInvested);
    els.heroCoins.textContent = E.formatCoins(cur.totalCoins) + " " + state.coin;
    updateMascotMood(cur.roiPct);

    els.scrubber.value = String(cur.loIndex);
    els.dayCounter.textContent = "Day " + (cur.loIndex + 1) + " / " + (lastIdx + 1);

    drawChart(ctx, canvasWidth, canvasHeight, tl, state.progress, state.hoverIndex);
  }

  function resizeCanvas() {
    var rect = els.chartFrame.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = rect.width;
    canvasHeight = rect.height;
    els.canvas.width = Math.round(rect.width * dpr);
    els.canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (state.timeline) {
      drawChart(ctx, canvasWidth, canvasHeight, state.timeline, state.progress, state.hoverIndex);
    }
  }

  function drawCuteFlower(c, x, y, r, petalColor, centerColor) {
    c.save();
    c.fillStyle = petalColor;
    for (var i = 0; i < 5; i++) {
      var a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      c.beginPath();
      c.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.72, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = centerColor;
    c.beginPath();
    c.arc(x, y, r * 0.56, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawChibiHead(c, x, y, radius, isUp) {
    c.save();
    // Ears
    c.fillStyle = "#FFFDF8";
    c.strokeStyle = "#5A4656";
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(x - radius * 0.65, y - radius * 0.68, radius * 0.38, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.beginPath();
    c.arc(x + radius * 0.65, y - radius * 0.68, radius * 0.38, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Inner pink ears
    c.fillStyle = "#FFD6E7";
    c.beginPath();
    c.arc(x - radius * 0.65, y - radius * 0.68, radius * 0.18, 0, Math.PI * 2);
    c.arc(x + radius * 0.65, y - radius * 0.68, radius * 0.18, 0, Math.PI * 2);
    c.fill();

    // Head circle
    c.fillStyle = "#FFFDF8";
    c.beginPath();
    c.arc(x, y, radius, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    // Blush cheeks
    c.fillStyle = "rgba(255, 165, 200, 0.75)";
    c.beginPath();
    c.ellipse(x - radius * 0.5, y + radius * 0.14, radius * 0.24, radius * 0.14, 0, 0, Math.PI * 2);
    c.ellipse(x + radius * 0.5, y + radius * 0.14, radius * 0.24, radius * 0.14, 0, 0, Math.PI * 2);
    c.fill();

    // Eyes & mouth
    c.fillStyle = "#4A3748";
    c.strokeStyle = "#4A3748";
    c.lineWidth = 1.4;
    c.lineCap = "round";
    if (isUp) {
      c.beginPath();
      c.arc(x - radius * 0.32, y - radius * 0.08, radius * 0.12, 0, Math.PI * 2);
      c.arc(x + radius * 0.32, y - radius * 0.08, radius * 0.12, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.arc(x, y + radius * 0.18, radius * 0.2, 0.15 * Math.PI, 0.85 * Math.PI);
      c.stroke();
    } else {
      c.beginPath();
      c.moveTo(x - radius * 0.44, y - radius * 0.12);
      c.lineTo(x - radius * 0.2, y - radius * 0.02);
      c.moveTo(x + radius * 0.44, y - radius * 0.12);
      c.lineTo(x + radius * 0.2, y - radius * 0.02);
      c.stroke();
      c.beginPath();
      c.arc(x, y + radius * 0.38, radius * 0.18, 1.15 * Math.PI, 1.85 * Math.PI);
      c.stroke();
    }
    c.restore();
  }

  function drawTag(c, x, y, text, bgColor, textColor, padLeft, rightLimit, padTop, bottomLimit) {
    c.save();
    c.font = "700 11px 'JetBrains Mono', monospace";
    var w = c.measureText(text).width + 14;
    var h = 21;
    var rx = Math.max(padLeft + 2, Math.min(x - w / 2, rightLimit - w - 2));
    var ry = Math.max(padTop + 2, Math.min(y, bottomLimit - h - 2));
    c.fillStyle = bgColor;
    c.beginPath();
    c.roundRect(rx, ry, w, h, 999);
    c.fill();
    c.fillStyle = textColor;
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText(text, rx + 7, ry + h / 2 + 0.5);
    c.restore();
  }

  function drawChart(c, width, height, tl, progress, hoverIndex, opts) {
    if (!width || !height || !tl) return;
    var isExport = opts && opts.isExport;
    var pad = isExport
      ? { top: 38, right: 82, bottom: 32, left: 22 }
      : { top: 42, right: 64, bottom: 28, left: 14 };
    var plotW = width - pad.left - pad.right;
    var plotH = height - pad.top - pad.bottom;
    if (plotW <= 10 || plotH <= 10) return;

    var series = tl.series;
    var lastIdx = series.length - 1;
    var maxVal = 0;
    for (var i = 0; i < series.length; i++) {
      if (series[i].value > maxVal) maxVal = series[i].value;
      if (series[i].totalInvested > maxVal) maxVal = series[i].totalInvested;
    }
    maxVal = Math.max(maxVal * 1.15, 10);

    function xAt(idx) {
      return lastIdx === 0 ? pad.left + plotW : pad.left + (idx / lastIdx) * plotW;
    }
    function yAt(val) {
      return pad.top + plotH - (val / maxVal) * plotH;
    }

    if (!isExport) {
      c.clearRect(0, 0, width, height);
    }

    // Soft cream backdrop inside plot area
    c.save();
    c.fillStyle = "#FFFDFB";
    c.fillRect(pad.left, pad.top, plotW, plotH);
    c.restore();

    // Subtle pastel gridlines & Y labels
    c.save();
    c.font = "600 11px 'JetBrains Mono', monospace";
    c.textAlign = "left";
    c.textBaseline = "middle";
    var gridLines = 4;
    for (var g = 0; g <= gridLines; g++) {
      var val = (maxVal / gridLines) * g;
      var gy = yAt(val);
      c.strokeStyle = "rgba(218, 178, 204, 0.38)";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(pad.left, gy);
      c.lineTo(width - pad.right, gy);
      c.stroke();

      c.fillStyle = "#7D6883";
      c.fillText(E.formatAxisMoney(val), width - pad.right + 8, gy);
    }

    // X-axis dates
    c.fillStyle = "#7D6883";
    c.textBaseline = "top";
    c.textAlign = "left";
    c.fillText(series[0].date, pad.left, height - pad.bottom + 8);
    if (series.length > 2) {
      var midIdx = Math.floor(lastIdx / 2);
      c.textAlign = "center";
      c.fillText(series[midIdx].date, xAt(midIdx), height - pad.bottom + 8);
      c.textAlign = "right";
      c.fillText(series[lastIdx].date, width - pad.right, height - pad.bottom + 8);
    }
    c.restore();

    // Clean top-left legend pill (zero overlap with moving line)
    c.save();
    c.fillStyle = "rgba(255, 245, 250, 0.94)";
    c.strokeStyle = "#F0D6E5";
    c.lineWidth = 1;
    c.beginPath();
    c.roundRect(pad.left, 10, 186, 22, 999);
    c.fill();
    c.stroke();

    c.strokeStyle = "#9E84A5";
    c.lineWidth = 2;
    c.setLineDash([4, 3]);
    c.beginPath();
    c.moveTo(pad.left + 10, 21);
    c.lineTo(pad.left + 28, 21);
    c.stroke();
    c.setLineDash([]);

    c.font = "700 10.5px 'Nunito', system-ui, sans-serif";
    c.fillStyle = "#6B5670";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText("Put in", pad.left + 33, 21.5);

    var legGrad = c.createLinearGradient(pad.left + 78, 0, pad.left + 98, 0);
    legGrad.addColorStop(0, "#FF7AA2");
    legGrad.addColorStop(0.5, "#22C57E");
    legGrad.addColorStop(1, "#5EB8FF");
    c.strokeStyle = legGrad;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(pad.left + 78, 21);
    c.lineTo(pad.left + 98, 21);
    c.stroke();
    c.fillText("Bag Value", pad.left + 104, 21.5);
    c.restore();

    var cur = getInterpolatedPoint(series, progress);
    var endIdx = Math.floor(Math.max(0, Math.min(lastIdx, progress)));
    var isUp = cur.value >= cur.totalInvested - 0.001;
    var tipX = xAt(cur.index);
    var tipY = yAt(cur.value);

    // Put-in baseline (flat in Buy & Hold, stepped in DCA)
    c.save();
    c.strokeStyle = "#9E84A5";
    c.lineWidth = 2;
    c.setLineDash([6, 5]);
    c.beginPath();
    c.moveTo(xAt(0), yAt(series[0].totalInvested));
    for (var s = 1; s <= endIdx; s++) {
      var px = xAt(s);
      c.lineTo(px, yAt(series[s - 1].totalInvested));
      c.lineTo(px, yAt(series[s].totalInvested));
    }
    c.lineTo(tipX, yAt(cur.totalInvested));
    c.stroke();
    c.setLineDash([]);
    c.restore();

    // Soft pastel fill under curve
    c.save();
    var fillGrad = c.createLinearGradient(0, pad.top, 0, pad.top + plotH);
    if (isUp) {
      fillGrad.addColorStop(0, "rgba(158, 231, 197, 0.42)");
      fillGrad.addColorStop(0.55, "rgba(255, 224, 238, 0.2)");
      fillGrad.addColorStop(1, "rgba(255, 253, 251, 0)");
    } else {
      fillGrad.addColorStop(0, "rgba(255, 160, 196, 0.34)");
      fillGrad.addColorStop(1, "rgba(255, 253, 251, 0)");
    }
    c.fillStyle = fillGrad;
    c.beginPath();
    c.moveTo(xAt(0), pad.top + plotH);
    c.lineTo(xAt(0), yAt(series[0].value));
    for (var k = 1; k <= endIdx; k++) {
      c.lineTo(xAt(k), yAt(series[k].value));
    }
    c.lineTo(tipX, tipY);
    c.lineTo(tipX, pad.top + plotH);
    c.closePath();
    c.fill();
    c.restore();

    // Main curve stroke: rainbow when up, cute raspberry-pink when down
    c.save();
    if (isUp) {
      var rGrad = c.createLinearGradient(pad.left, 0, Math.max(tipX, pad.left + 80), 0);
      rGrad.addColorStop(0, "#FF7AA2");
      rGrad.addColorStop(0.28, "#FFB347");
      rGrad.addColorStop(0.56, "#22C57E");
      rGrad.addColorStop(0.8, "#5EB8FF");
      rGrad.addColorStop(1, "#A67DFF");
      c.strokeStyle = rGrad;
    } else {
      c.strokeStyle = "#E03A76";
    }
    c.lineWidth = isExport ? 4 : 3.2;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(xAt(0), yAt(series[0].value));
    for (var m = 1; m <= endIdx; m++) {
      c.lineTo(xAt(m), yAt(series[m].value));
    }
    c.lineTo(tipX, tipY);
    c.stroke();
    c.restore();

    // Peak (ATH) marker with cute flower dot
    if (progress >= tl.peak.index && tl.peak.index > 0) {
      var peakX = xAt(tl.peak.index);
      var peakY = yAt(tl.peak.value);
      drawCuteFlower(c, peakX, peakY, 4.2, "#22C57E", "#FFF3B0");
      drawTag(
        c,
        peakX,
        peakY - 28,
        "HIGH " + E.formatMoney(tl.peak.value),
        "#128C57",
        "#FFFFFF",
        pad.left,
        width - pad.right,
        pad.top,
        pad.top + plotH
      );
    }

    // Deepest dip marker
    if (progress >= tl.low.index && tl.low.index !== tl.peak.index) {
      var lowX = xAt(tl.low.index);
      var lowY = yAt(tl.low.value);
      c.save();
      c.fillStyle = "#E03A76";
      c.beginPath();
      c.arc(lowX, lowY, 4.5, 0, Math.PI * 2);
      c.fill();
      c.restore();
      drawTag(
        c,
        lowX,
        lowY + 9,
        "LOW " + E.formatMoney(tl.low.value),
        "#C91E5A",
        "#FFFFFF",
        pad.left,
        width - pad.right,
        pad.top,
        pad.top + plotH
      );
    }

    // Cute tiny chibi buddy riding the moving tip!
    drawChibiHead(c, tipX, tipY, isExport ? 12 : 10.5, isUp);

    // Hover crosshair
    if (!isExport && hoverIndex !== null && series[hoverIndex]) {
      var hx = xAt(hoverIndex);
      var hy = yAt(series[hoverIndex].value);
      c.save();
      c.strokeStyle = "rgba(112, 93, 118, 0.35)";
      c.lineWidth = 1.2;
      c.setLineDash([4, 4]);
      c.beginPath();
      c.moveTo(hx, pad.top);
      c.lineTo(hx, pad.top + plotH);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = "#FFFFFF";
      c.strokeStyle = "#E04B8C";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(hx, hy, 4.5, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    }
  }

  function handlePointerMove(evt) {
    if (!state.timeline || !canvasWidth) return;
    var rect = els.canvas.getBoundingClientRect();
    var padLeft = 14;
    var padRight = 64;
    var plotW = rect.width - padLeft - padRight;
    var relX = evt.clientX - rect.left - padLeft;
    var ratio = Math.max(0, Math.min(1, relX / plotW));
    var lastIdx = state.timeline.series.length - 1;
    var idx = Math.round(ratio * lastIdx);
    state.hoverIndex = idx;

    var pt = state.timeline.series[idx];
    var color = pt.profit >= 0 ? "#0F8B56" : "#C91E5A";
    els.tooltip.hidden = false;
    els.tooltip.innerHTML =
      "<div><strong>" + pt.date + "</strong></div>" +
      "<div class=\"tooltip-muted\">Price: " + E.formatPrice(pt.price) + "</div>" +
      "<div>Value: <strong>" + E.formatMoney(pt.value) + "</strong></div>" +
      "<div class=\"tooltip-muted\">Put in: " + E.formatMoney(pt.totalInvested) + "</div>" +
      "<div style=\"color:" + color + ";font-weight:700\">" + E.formatSignedMoney(pt.profit) + " (" + E.formatSignedPct(pt.roiPct) + ")</div>";

    var tipW = 166;
    var tipLeft = evt.clientX - rect.left + 14;
    if (tipLeft + tipW > rect.width - 68) {
      tipLeft = evt.clientX - rect.left - tipW - 14;
    }
    els.tooltip.style.left = Math.max(8, tipLeft) + "px";

    drawChart(ctx, canvasWidth, canvasHeight, state.timeline, state.progress, state.hoverIndex);
  }

  function handlePointerLeave() {
    state.hoverIndex = null;
    els.tooltip.hidden = true;
    if (state.timeline) {
      drawChart(ctx, canvasWidth, canvasHeight, state.timeline, state.progress, null);
    }
  }

  // Search dropdown
  function hideDropdown() {
    els.searchResults.hidden = true;
    els.coinInput.setAttribute("aria-expanded", "false");
    state.searchItems = [];
    state.searchSelectedIdx = -1;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDropdown(items, message) {
    els.searchResults.innerHTML = "";
    state.searchItems = items || [];
    state.searchSelectedIdx = -1;

    if (message) {
      var liMsg = document.createElement("li");
      liMsg.className = "search-empty";
      liMsg.textContent = message;
      els.searchResults.appendChild(liMsg);
    } else if (!items.length) {
      var liEmpty = document.createElement("li");
      liEmpty.className = "search-empty";
      liEmpty.textContent = "No matching pools found. Try All Chains or paste a contract address.";
      els.searchResults.appendChild(liEmpty);
    } else {
      items.forEach(function (item, idx) {
        var li = document.createElement("li");
        li.className = "search-item";
        li.setAttribute("role", "option");
        li.dataset.idx = String(idx);
        li.innerHTML =
          "<div class=\"search-item-main\">" +
            "<span class=\"search-item-sym\">$" + escapeHtml(item.symbol) + "</span>" +
            "<span class=\"search-item-name\">" + escapeHtml(item.name) + "</span>" +
          "</div>" +
          "<div class=\"search-item-meta\">" +
            (item.kind === "cg"
              ? "<span class=\"chain-tag coin-tag\">Coin" + (item.rank ? " #" + item.rank : "") + "</span>"
              : "<span class=\"chain-tag\">" + escapeHtml(formatChainName(item.network)) + "</span>") +
            (item.liquidityUsd > 0 ? "<span class=\"liq-tag\">" + E.formatCompactUsd(item.liquidityUsd) + "</span>" : "") +
          "</div>";
        li.addEventListener("mousedown", function (e) {
          e.preventDefault();
          selectSearchItem(item);
        });
        els.searchResults.appendChild(li);
      });
    }

    els.searchResults.hidden = false;
    els.coinInput.setAttribute("aria-expanded", "true");
  }

  function selectSearchItem(item) {
    hideDropdown();
    els.coinInput.value = item.symbol;
    if (item.kind === "cg") {
      loadCoin({ coin: item.symbol, name: item.name, chain: "", cgId: item.cgId, net: null, pool: null });
      return;
    }
    loadCoin({
      coin: item.symbol,
      name: item.name,
      chain: state.chain,
      net: item.network,
      pool: item.address,
      createdDate: item.createdDate
    });
  }

  function updateDropdownHighlight() {
    els.searchResults.querySelectorAll(".search-item").forEach(function (el, idx) {
      el.classList.toggle("is-selected", idx === state.searchSelectedIdx);
    });
  }

  function triggerChainBrowse(network) {
    if (searchAbort) searchAbort.abort();
    clearTimeout(searchTimer);
    searchAbort = new AbortController();
    var chainLabel = formatChainName(network);
    renderDropdown([], "Loading top " + chainLabel + " pools...");
    fetchChainTopPools(network, searchAbort.signal)
      .then(function (items) {
        if (!items.length) {
          renderDropdown([], "No active pools found on " + chainLabel + " right now. Try searching a ticker or CA.");
          return;
        }
        renderDropdown(items);
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return;
        if (err && err.status === 429) {
          renderDropdown([], "Rate limit reached on GeckoTerminal — wait a few seconds and click " + chainLabel + " again.");
          return;
        }
        renderDropdown([], "Could not load " + chainLabel + " pools right now. Try searching a ticker or CA.");
      });
  }

  function triggerSearch(query) {
    if (searchAbort) searchAbort.abort();
    searchAbort = new AbortController();
    var chainLabel = state.chain ? " on " + formatChainName(state.chain) : " across coins & chains";
    renderDropdown([], "Searching" + chainLabel + "...");
    var signal = searchAbort.signal;
    // With a chain filter we only want that chain's DEX pools; otherwise show listed coins (L1s/L2s/alts) first
    var coinsReq = state.chain ? Promise.resolve([]) : searchCoinGecko(query, signal).catch(function (err) {
      if (err && err.name === "AbortError") throw err;
      return [];
    });
    var poolsReq = searchPools(query, state.chain, signal).catch(function (err) {
      if (err && err.name === "AbortError") throw err;
      return [];
    });
    Promise.all([coinsReq, poolsReq])
      .then(function (results) {
        renderDropdown(results[0].slice(0, 5).concat(results[1].slice(0, 6)));
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return;
        renderDropdown([], "Search unavailable right now. Press Load to try direct ticker.");
      });
  }

  // Sharing & Export (PNG + Animated WebM Video)
  function updateUrlSilent() {
    if (window.location.protocol === "file:") return;
    try {
      window.history.replaceState(null, "", E.buildShareUrl(window.location.href, state));
    } catch (_) {
      // Ignore restricted history APIs
    }
  }

  function flashButton(btn, label) {
    var orig = btn.textContent;
    btn.textContent = label;
    setTimeout(function () {
      btn.textContent = orig;
    }, 1700);
  }

  function copyShareLink() {
    var url = window.location.protocol === "file:"
      ? window.location.href
      : E.buildShareUrl(window.location.href, state);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        flashButton(els.btnCopyLink, "Copied!");
      }).catch(function () {
        fallbackCopy(url);
      });
    } else {
      fallbackCopy(url);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      flashButton(els.btnCopyLink, "Copied!");
    } catch (_) {
      flashButton(els.btnCopyLink, "Copy failed");
    }
    document.body.removeChild(ta);
  }

  function postOnX() {
    if (!state.timeline) return;
    var tl = state.timeline;
    var f = tl.final;
    var plan = state.mode === "hodl"
      ? "bought " + E.formatMoney(state.amount) + " of "
      : "put " + E.formatMoney(state.amount) + "/" + cadenceWord() + " into ";
    var namePart = state.coinName && state.coinName !== state.coin ? " (" + state.coinName + ")" : "";
    var text =
      "What if you " + plan + "$" + state.coin + namePart + " over " + tl.series.length + " days?\n\n" +
      "Put in: " + E.formatMoney(f.totalInvested) + "\n" +
      "Peak: " + E.formatMoney(tl.peak.value) + "\n" +
      "Low: " + E.formatMoney(tl.low.value) + "\n" +
      "Now: " + E.formatMoney(f.value) + " (" + E.formatSignedPct(f.roiPct) + ")";

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      var host = window.location.hostname;
      if (host !== "localhost" && host !== "127.0.0.1") {
        text += "\n\nTry it: " + E.buildShareUrl(window.location.href, state);
      }
    }

    window.open("https://twitter.com/intent/tweet?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
  }

  function snapshotExportMeta() {
    return {
      coin: state.coin,
      coinName: state.coinName,
      mode: state.mode,
      amount: state.amount,
      cadenceWord: cadenceWord(),
      sourceLabel: state.sourceLabel
    };
  }

  function renderExportFrame(oc, W, H, tl, progress, meta) {
    var m = meta || snapshotExportMeta();
    var cur = getInterpolatedPoint(tl.series, progress);
    var up = cur.value >= cur.totalInvested - 0.001;

    // Creamy pastel meadow backdrop
    var bg = oc.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#FFF8F0");
    bg.addColorStop(0.5, "#FFF0F6");
    bg.addColorStop(1, "#F0F9FF");
    oc.fillStyle = bg;
    oc.fillRect(0, 0, W, H);

    // Decorative corner flowers
    drawCuteFlower(oc, 52, 62, 11, "#FFC2DC", "#FFE680");
    drawCuteFlower(oc, W - 56, 68, 10, "#DEC5FF", "#FFF3B0");
    drawCuteFlower(oc, 46, H - 52, 9, "#BDE0FE", "#FFE680");
    drawCuteFlower(oc, W - 52, H - 50, 11, "#C9F4DF", "#FFB3D1");

    // Outer white rounded card
    oc.fillStyle = "rgba(255, 255, 255, 0.94)";
    oc.strokeStyle = "#F0D6E5";
    oc.lineWidth = 3;
    oc.beginPath();
    oc.roundRect(28, 28, W - 56, H - 56, 28);
    oc.fill();
    oc.stroke();

    // Pastel rainbow top ribbon
    oc.save();
    oc.beginPath();
    oc.roundRect(28, 28, W - 56, 12, [28, 28, 0, 0]);
    oc.clip();
    var rb = oc.createLinearGradient(28, 0, W - 28, 0);
    rb.addColorStop(0, "#FF9FC7");
    rb.addColorStop(0.22, "#FFD166");
    rb.addColorStop(0.45, "#FFF3B0");
    rb.addColorStop(0.68, "#9EE7C5");
    rb.addColorStop(0.85, "#A9D6FF");
    rb.addColorStop(1, "#D7B8FF");
    oc.fillStyle = rb;
    oc.fillRect(28, 28, W - 56, 12);
    oc.restore();

    // Header: ticker + full name + plan
    oc.textAlign = "left";
    oc.textBaseline = "middle";
    oc.fillStyle = "#3B2D3E";
    oc.font = "700 28px 'Fredoka', system-ui, sans-serif";
    var headTitle = "$" + m.coin + (m.coinName && m.coinName !== m.coin ? "  " + m.coinName : "");
    oc.fillText(headTitle, 64, 78);

    oc.textAlign = "right";
    oc.fillStyle = "#705D76";
    oc.font = "700 18px 'JetBrains Mono', monospace";
    var planText = m.mode === "hodl"
      ? "Buy & Hold " + E.formatMoney(m.amount)
      : E.formatMoney(m.amount) + "/" + m.cadenceWord + " DCA";
    oc.fillText(planText + "  |  " + cur.date, W - 64, 78);

    // Big live value + ROI pill
    oc.textAlign = "left";
    oc.textBaseline = "alphabetic";
    oc.fillStyle = "#3B2D3E";
    oc.font = "700 68px 'JetBrains Mono', monospace";
    var valText = E.formatMoney(cur.value);
    oc.fillText(valText, 64, 158);
    var valW = oc.measureText(valText).width;

    var roiText = E.formatSignedPct(cur.roiPct);
    oc.font = "700 26px 'JetBrains Mono', monospace";
    var roiW = oc.measureText(roiText).width + 30;
    oc.fillStyle = up ? "rgba(34, 197, 126, 0.16)" : "rgba(224, 75, 140, 0.14)";
    oc.beginPath();
    oc.roundRect(84 + valW, 118, roiW, 42, 21);
    oc.fill();
    oc.fillStyle = up ? "#0F8B56" : "#C91E5A";
    oc.textBaseline = "middle";
    oc.fillText(roiText, 99 + valW, 140);

    // Cute buddy on top right under header
    drawChibiHead(oc, W - 98, 146, 26, up);

    // Summary row
    oc.textAlign = "left";
    oc.fillStyle = "#705D76";
    oc.font = "700 17px 'JetBrains Mono', monospace";
    oc.fillText(
      "Put in: " + E.formatMoney(cur.totalInvested) +
      "   |   Peak: " + E.formatMoney(tl.peak.value) +
      "   |   Low: " + E.formatMoney(tl.low.value) +
      "   |   " + tl.comparisonLabel + ": " + E.formatMoney(tl.comparisonValue),
      64,
      196
    );

    // Chart area scaled to frame height so bottom watermark never overlaps
    oc.save();
    oc.translate(46, 218);
    drawChart(oc, W - 92, H - 280, tl, progress, null, { isExport: true });
    oc.restore();

    oc.fillStyle = "#8C7592";
    oc.font = "600 14px 'Nunito', system-ui, sans-serif";
    oc.textAlign = "right";
    oc.fillText("What If You Held  |  Made by @nexora_28  |  " + m.sourceLabel + "  |  Not financial advice", W - 64, H - 44);
  }

  function savePng() {
    if (!state.timeline) return;
    var W = 1280;
    var H = 720;
    var meta = snapshotExportMeta();
    var off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    var oc = off.getContext("2d");
    renderExportFrame(oc, W, H, state.timeline, state.timeline.series.length - 1, meta);

    var a = document.createElement("a");
    a.download = "what-if-" + meta.mode + "-" + meta.coin.toLowerCase() + ".png";
    a.href = off.toDataURL("image/png");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    flashButton(els.btnSavePng, "Saved PNG!");
  }

  function getVideoMimeCandidates() {
    if (typeof MediaRecorder === "undefined") return [];
    var candidates = [
      "video/mp4;codecs=avc1.42E01E",
      "video/mp4",
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm"
    ];
    var supported = [];
    for (var i = 0; i < candidates.length; i++) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(candidates[i])) {
        supported.push(candidates[i]);
      }
    }
    supported.push("");
    return supported;
  }

  function exportVideo() {
    if (!state.timeline || state.exportingVideo) return;
    // 1280x720 (even, divisible by 16) avoids H.264/MP4 odd-height failures on 1200x675
    var W = 1280;
    var H = 720;
    var off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    if (typeof off.captureStream !== "function" || typeof MediaRecorder === "undefined") {
      flashButton(els.btnExportVideo, "Not supported");
      return;
    }

    var candidates = getVideoMimeCandidates();
    if (!candidates.length) {
      flashButton(els.btnExportVideo, "Not supported");
      return;
    }

    var tl = state.timeline;
    var meta = snapshotExportMeta();
    var oc = off.getContext("2d");
    var lastIdx = Math.max(tl.series.length - 1, 1);
    var animateMs = 9000;
    var holdMs = 2000;
    var totalMs = animateMs + holdMs;
    var origLabel = els.btnExportVideo.textContent;

    state.exportingVideo = true;
    els.btnExportVideo.disabled = true;
    els.btnExportVideo.textContent = "Exporting 0%";

    function finishExport(message) {
      state.exportingVideo = false;
      els.btnExportVideo.disabled = false;
      els.btnExportVideo.textContent = message;
      setTimeout(function () {
        els.btnExportVideo.textContent = origLabel;
      }, 1800);
    }

    function runAttempt(candidateIdx) {
      if (candidateIdx >= candidates.length) {
        finishExport("Export failed");
        return;
      }

      // Paint frame 0 before captureStream() and recorder.start() so the stream isn't blank
      renderExportFrame(oc, W, H, tl, 0, meta);

      var mime = candidates[candidateIdx];
      var stream;
      var recorder;
      var stopped = false;
      var failed = false;
      var chunks = [];

      function cleanupStream() {
        if (!stream) return;
        stream.getTracks().forEach(function (track) {
          track.stop();
        });
      }

      try {
        stream = off.captureStream(30);
        var opts = mime ? { mimeType: mime, videoBitsPerSecond: 4000000 } : { videoBitsPerSecond: 4000000 };
        recorder = new MediaRecorder(stream, opts);
      } catch (_) {
        cleanupStream();
        runAttempt(candidateIdx + 1);
        return;
      }

      var actualMime = (recorder.mimeType || mime || "video/webm").toLowerCase();
      var isMp4 = actualMime.indexOf("mp4") !== -1;

      recorder.ondataavailable = function (ev) {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onerror = function () {
        if (failed) return;
        failed = true;
        cleanupStream();
        try {
          if (recorder.state !== "inactive") recorder.stop();
        } catch (_) {
          // Already stopped
        }
        runAttempt(candidateIdx + 1);
      };

      recorder.onstop = function () {
        cleanupStream();
        if (failed) return;
        var blobType = isMp4 ? "video/mp4" : "video/webm";
        var blob = new Blob(chunks, { type: blobType });
        if (!blob.size) {
          runAttempt(candidateIdx + 1);
          return;
        }
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.download = "what-if-" + meta.mode + "-" + meta.coin.toLowerCase() + (isMp4 ? ".mp4" : ".webm");
        a.href = url;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () {
          URL.revokeObjectURL(url);
        }, 4000);
        finishExport("Saved Video!");
      };

      try {
        recorder.start(100);
      } catch (_) {
        failed = true;
        cleanupStream();
        runAttempt(candidateIdx + 1);
        return;
      }

      var startTs = performance.now();
      function step(now) {
        if (failed || stopped) return;
        var elapsed = now - startTs;
        var t = Math.min(1, elapsed / animateMs);
        var progress = t * lastIdx;
        renderExportFrame(oc, W, H, tl, progress, meta);
        var pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
        els.btnExportVideo.textContent = "Exporting " + pct + "%";

        if (elapsed < totalMs) {
          requestAnimationFrame(step);
        } else {
          stopped = true;
          try {
            if (recorder.state !== "inactive") recorder.stop();
          } catch (_) {
            failed = true;
            cleanupStream();
            runAttempt(candidateIdx + 1);
          }
        }
      }

      requestAnimationFrame(step);
    }

    runAttempt(0);
  }

  // Event Wiring
  function bindEvents() {
    document.querySelectorAll("[data-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextMode = btn.dataset.mode === "hodl" ? "hodl" : "dca";
        if (nextMode === state.mode) return;
        state.mode = nextMode;
        if (state.mode === "hodl" && state.amount < 50) {
          state.amount = 100;
          els.amountInput.value = "100";
        } else if (state.mode === "dca" && state.amount === 100) {
          state.amount = 20;
          els.amountInput.value = "20";
        }
        renderAmountPills();
        syncActiveControls();
        recomputeAndPlay(!prefersReducedMotion);
        updateUrlSilent();
      });
    });

    els.searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (state.searchSelectedIdx >= 0 && state.searchItems[state.searchSelectedIdx]) {
        selectSearchItem(state.searchItems[state.searchSelectedIdx]);
        return;
      }
      var q = els.coinInput.value.trim();
      if (!q) return;
      // Cancel any pending type-ahead search so the dropdown doesn't reopen after Load
      clearTimeout(searchTimer);
      if (searchAbort) searchAbort.abort();
      hideDropdown();
      loadCoin({ coin: q, name: "", chain: state.chain, net: null, pool: null });
    });

    els.coinInput.addEventListener("input", function () {
      var q = els.coinInput.value.trim();
      clearTimeout(searchTimer);
      if (q.length < 2) {
        hideDropdown();
        return;
      }
      searchTimer = setTimeout(function () {
        triggerSearch(q);
      }, 320);
    });

    els.coinInput.addEventListener("keydown", function (e) {
      if (els.searchResults.hidden) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.searchSelectedIdx = Math.min(state.searchSelectedIdx + 1, state.searchItems.length - 1);
        updateDropdownHighlight();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.searchSelectedIdx = Math.max(state.searchSelectedIdx - 1, -1);
        updateDropdownHighlight();
      } else if (e.key === "Escape") {
        hideDropdown();
      }
    });

    els.coinInput.addEventListener("blur", function () {
      setTimeout(hideDropdown, 170);
    });

    els.amountInput.addEventListener("input", function () {
      var v = parseFloat(els.amountInput.value);
      if (Number.isFinite(v) && v > 0 && v <= 1000000) {
        state.amount = v;
        syncActiveControls();
        recomputeAndPlay(false);
        updateUrlSilent();
      }
    });

    document.querySelectorAll("[data-every]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.every = Number(btn.dataset.every);
        syncActiveControls();
        recomputeAndPlay(!prefersReducedMotion);
        updateUrlSilent();
      });
    });

    document.querySelectorAll("[data-days]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var raw = btn.dataset.days;
        var nextDays = raw === "ytd" ? "ytd" : Number(raw);
        if (String(nextDays) === String(state.days)) return;
        state.days = nextDays;
        syncActiveControls();
        loadCoin({
          coin: state.coin,
          name: state.coinName,
          chain: state.chain,
          net: state.net,
          pool: state.pool,
          cgId: state.cgId,
          createdDate: state.createdDate
        });
      });
    });

    els.btnRetry.addEventListener("click", function () {
      loadCoin({
        coin: state.coin,
        name: state.coinName,
        chain: state.chain,
        net: state.net,
        pool: state.pool,
        cgId: state.cgId,
        createdDate: state.createdDate
      });
    });

    els.btnPlayPause.addEventListener("click", function () {
      if (!state.timeline) return;
      if (state.playing) {
        stopAnimation();
      } else {
        if (state.progress >= state.timeline.series.length - 1 - 0.001) {
          state.progress = 0;
        }
        startAnimation();
      }
    });

    els.btnReplay.addEventListener("click", function () {
      if (!state.timeline) return;
      state.progress = 0;
      startAnimation();
    });

    els.btnSpeed.addEventListener("click", function () {
      state.speedIdx = (state.speedIdx + 1) % SPEEDS.length;
      els.btnSpeed.textContent = SPEEDS[state.speedIdx] + "x";
    });

    els.scrubber.addEventListener("input", function () {
      if (!state.timeline) return;
      stopAnimation();
      state.progress = Number(els.scrubber.value);
      renderFrame();
    });

    els.canvas.addEventListener("pointermove", handlePointerMove);
    els.canvas.addEventListener("pointerleave", handlePointerLeave);
    els.canvas.addEventListener("pointerdown", handlePointerMove);

    els.btnCopyLink.addEventListener("click", copyShareLink);
    els.btnPostX.addEventListener("click", postOnX);
    els.btnSavePng.addEventListener("click", savePng);
    els.btnExportVideo.addEventListener("click", exportVideo);

    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(resizeCanvas);
      ro.observe(els.chartFrame);
    }
    window.addEventListener("resize", resizeCanvas);
  }

  function init() {
    var fromUrl = E.readParamsFromUrl(window.location.search);
    if (fromUrl.mode) state.mode = fromUrl.mode;
    if (fromUrl.chain) state.chain = fromUrl.chain;
    if (fromUrl.coin) state.coin = displayTicker(fromUrl.coin);
    state.coinName = resolveKnownName(state.coin, fromUrl.name);
    if (fromUrl.net && fromUrl.pool) {
      state.net = fromUrl.net;
      state.pool = fromUrl.pool;
    }
    if (fromUrl.cg) state.cgId = fromUrl.cg;
    if (fromUrl.amount) {
      state.amount = fromUrl.amount;
      els.amountInput.value = String(fromUrl.amount);
    } else if (state.mode === "hodl") {
      state.amount = 100;
      els.amountInput.value = "100";
    }
    if (fromUrl.every) state.every = fromUrl.every;
    if (fromUrl.days !== undefined) state.days = fromUrl.days;

    renderChains();
    renderPresets();
    renderAmountPills();
    bindEvents();
    resizeCanvas();
    syncActiveControls();
    updateSearchPlaceholder();
    els.coinInput.value = state.coin;
    loadCoin({
      coin: state.coin,
      name: state.coinName,
      chain: state.chain,
      net: state.net,
      pool: state.pool,
      cgId: state.cgId
    });
  }

  init();
})();

import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import fallback from "./rates.json";


const API_URL = "https://api.exchangerate-api.com/v4/latest/INR"; 

// minimal emoji flags by currency (works cross-platform)
const FLAGS = {
  USD: "🇺🇸",
  EUR: "🇪🇺",
  GBP: "🇬🇧",
  JPY: "🇯🇵",
  AUD: "🇦🇺",
  CAD: "🇨🇦",
  CNY: "🇨🇳",
  AED: "🇦🇪",
  SGD: "🇸🇬",
  INR: "🇮🇳",
  RUB: "🇷🇺",
  NZD: "🇳🇿",
  CHF: "🇨🇭",
  ZAR: "🇿🇦",
};

function useLocalState(key, initial) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  }, [key, state]);
  return [state, setState];
}

export default function App() {
  const [rates, setRates] = useState({});
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("none"); // none | rateAsc | rateDesc | code
  const [amount, setAmount] = useState("");
  const [toCurrency, setToCurrency] = useState("USD");
  const [direction, setDirection] = useState("INR_TO_CUR"); // INR_TO_CUR or CUR_TO_INR
  const [result, setResult] = useState(null);

  const [dark, setDark] = useLocalState("cc_dark_mode", true); // default dark
  const [history, setHistory] = useLocalState("cc_history_v1", []);

  // Load rates (API with fallback)
  useEffect(() => {
    let mounted = true;
    async function fetchRates() {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        if (mounted) {
          setRates(data.rates || {});
          setStatus("success");
        }
      } catch (e) {
        // fallback
        setRates(fallback.rates || {});
        setStatus("success");
      }
    }
    fetchRates();
    return () => (mounted = false);
  }, []);

  // apply dark class to body
  useEffect(() => {
    document.documentElement.classList.toggle("dark", !!dark);
  }, [dark]);

  const currencyList = useMemo(() => Object.keys(rates).sort(), [rates]);

  // Filtered & sorted list for table
  const tableList = useMemo(() => {
    let list = currencyList.filter((c) =>
      c.toLowerCase().includes(search.trim().toLowerCase())
    );

    if (sortBy === "rateAsc") {
      list.sort((a, b) => (rates[a] || 0) - (rates[b] || 0));
    } else if (sortBy === "rateDesc") {
      list.sort((a, b) => (rates[b] || 0) - (rates[a] || 0));
    } else if (sortBy === "code") {
      list.sort();
    }
    return list;
  }, [currencyList, rates, search, sortBy]);

  // Conversion function
  function convert() {
    if (!amount || isNaN(amount)) return;
    const amt = parseFloat(amount);
    const rate = rates[toCurrency];
    if (!rate) return;
    let resStr = "";
    if (direction === "INR_TO_CUR") {
      const converted = (amt * rate).toFixed(4);
      resStr = `${amt} INR = ${converted} ${toCurrency}`;
    } else {
      // CUR_TO_INR: amount is in foreign currency
      const converted = (amt / rate).toFixed(4);
      resStr = `${amt} ${toCurrency} = ${converted} INR`;
    }
    setResult(resStr);

    // save to history (most recent first, limit 10)
    const entry = {
      id: Date.now(),
      amount: amt,
      currency: toCurrency,
      direction,
      result: resStr,
      when: new Date().toISOString(),
    };
    setHistory((h) => [entry, ...h].slice(0, 10));
  }

  function swapDirection() {
    setDirection((d) => (d === "INR_TO_CUR" ? "CUR_TO_INR" : "INR_TO_CUR"));
    setResult(null);
  }

  function clearHistory() {
    setHistory([]);
  }

  if (status === "loading") {
    return (
      <div className="cc-app">
        <div className="cc-center">
          <div className="spinner" aria-hidden></div>
          <p>Loading exchange rates…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cc-app" role="application" aria-label="Currency Converter">
      <header className="cc-header">
        <div>
          <h1>Currency Converter • Pro</h1>
          <p className="muted">Dark Premium • INR base rates • Offline fallback</p>
        </div>

        <div className="header-actions">
          <label className="switch">
            <input
              type="checkbox"
              checked={!!dark}
              onChange={(e) => setDark(e.target.checked)}
              aria-label="Toggle dark mode"
            />
            <span className="slider" />
          </label>
        </div>
      </header>

      <main className="cc-main">
        {/* Left: Converter card */}
        <section className="card converter" aria-labelledby="converter-title">
          <h2 id="converter-title">Convert Currency</h2>

          <div className="row">
            <label>
              Amount
              <input
                type="number"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={direction === "INR_TO_CUR" ? "Amount in INR" : `Amount in ${toCurrency}`}
                aria-label="Amount"
              />
            </label>

            <label>
              Currency
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                aria-label="Select currency"
              >
                {currencyList.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="row small">
            <button onClick={swapDirection} className="btn secondary" aria-pressed={direction !== "INR_TO_CUR"}>
              🔁 Swap ({direction === "INR_TO_CUR" ? "INR → Curr" : "Curr → INR"})
            </button>

            <div className="radio-group" role="radiogroup" aria-label="Conversion direction">
              <label>
                <input
                  type="radio"
                  name="dir"
                  checked={direction === "INR_TO_CUR"}
                  onChange={() => setDirection("INR_TO_CUR")}
                />
                INR → Currency
              </label>
              <label>
                <input
                  type="radio"
                  name="dir"
                  checked={direction === "CUR_TO_INR"}
                  onChange={() => setDirection("CUR_TO_INR")}
                />
                Currency → INR
              </label>
            </div>
          </div>

          <div className="row">
            <button className="btn primary" onClick={convert}>
              Convert
            </button>
            <button
              className="btn ghost"
              onClick={() => {
                setAmount("");
                setResult(null);
              }}
            >
              Clear
            </button>
          </div>

          {result && (
            <div className="result" role="status" aria-live="polite">
              {result}
            </div>
          )}

          <div className="history">
            <h3>History</h3>
            {history.length === 0 ? (
              <p className="muted">No conversions yet.</p>
            ) : (
              <ol className="hist-list" aria-live="polite">
                {history.map((h) => (
                  <li key={h.id}>
                    <strong>{h.result}</strong>
                    <div className="hist-meta">{new Date(h.when).toLocaleString()}</div>
                  </li>
                ))}
              </ol>
            )}
            {history.length > 0 && (
              <div className="row">
                <button className="btn ghost" onClick={clearHistory}>
                  Clear History
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Right: Rates & table */}
        <aside className="card rates" aria-labelledby="rates-title">
          <h2 id="rates-title">Rates (INR base)</h2>

          <div className="controls-row">
            <input
              type="search"
              placeholder="Search currency (code)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search currencies"
            />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort by">
              <option value="none">Sort</option>
              <option value="rateDesc">Rate ↓</option>
              <option value="rateAsc">Rate ↑</option>
              <option value="code">Code</option>
            </select>
          </div>

          <div className="table-wrap" role="region" aria-label="Exchange rates table">
            <table className="rates-table">
              <thead>
                <tr>
                  <th scope="col">Flag</th>
                  <th scope="col">Code</th>
                  <th scope="col">Rate</th>
                  <th scope="col">Quick</th>
                </tr>
              </thead>
              <tbody>
                {tableList.map((c) => (
                  <tr key={c}>
                    <td className="flag">{FLAGS[c] || "🏳️"}</td>
                    <td>{c}</td>
                    <td>{(rates[c] || 0).toFixed(6)}</td>
                    <td>
                      <button
                        className="btn tiny"
                        onClick={() => {
                          setToCurrency(c);
                          // quick convert using current amount if available
                          if (amount) convert();
                        }}
                        aria-label={`Set ${c} as target`}
                      >
                        Use
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="legend muted">
            <small>Rates from API with local fallback — base: INR</small>
          </div>
        </aside>
      </main>

      <footer className="cc-footer">
        <div>Built by Hemraj • Dark Premium</div>
        <div>
          <a href="/mnt/data/Hemraj new resume.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </footer>
    </div>
  );
}

const TradingView = require('@mathieuc/tradingview');

const symbol = process.argv[2]; // e.g., OANDA:XAUUSD
const interval = process.argv[3]; // e.g., 1h, 4h, 1d

(async () => {
    const client = new TradingView.Client();
    const chart = new client.Session.Chart();
    chart.setMarket(symbol, { timeframe: interval });

    chart.onSymbolLoaded(() => {
        chart.getIndicators()
            .then(() => {
                const price = chart.periods[0].close;
                // Placeholder: randomly choose BUY or SELL for demo
                const recommendation = (price % 2 === 0) ? "BUY" : "SELL";

                console.log(JSON.stringify({
                    price: price,
                    recommendation: recommendation
                }));
                client.end();
            })
            .catch(err => {
                console.error(JSON.stringify({ error: err.message }));
                client.end();
            });
    });
})();

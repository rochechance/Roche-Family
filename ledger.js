// Chance Roche & Family - append-only investment ledger
// Generated from data/cash-and-purchases.json by scripts/update_portfolio_data.py
const ASSETS_CATALOG = `
VT, Vanguard Total World Stock ETF (VT), United States, Global Equity, 股票
ANT, Anthropic (ANT), United States, Artificial Intelligence, 股票
GOOGL, Alphabet (GOOGL), United States, Internet, 股票
META, Meta Platforms (META), United States, Social Media, 股票
AAPL, Apple (AAPL), United States, Consumer Electronics, 股票
OPENAI, OpenAI, United States, Artificial Intelligence, 股票
BYTEDANCE, ByteDance, China, Internet, 股票
CASH, Long-Term Cash Reserve, United States, Cash, 股票
`;
const TRANSACTIONS_LOG = `
20261221, 入金, CASH, 100000000.00, , Initial funding
20261221, 买入, VT, 49999869.60, 337290, Vanguard Total World Stock ETF
20261222, 买入, ANT, 8333226.00, 56116, Anthropic
20261222, 买入, GOOGL, 8333105.04, 28719, Alphabet (Google)
20261222, 买入, META, 8333199.66, 11534, Meta Platforms
20261222, 买入, AAPL, 8333073.65, 24365, Apple
`;

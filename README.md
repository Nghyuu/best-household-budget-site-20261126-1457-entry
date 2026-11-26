[![Bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Nghyuu/best-household-budget-site-20261126-1457-entry/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Nghyuu/best-household-budget-site-20261126-1457-entry/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# Dompet Keluarga — Household Budget Site

A household budget planner for a family of four in Jakarta, with all figures in
Indonesian rupiah (IDR). It runs as plain static files under `app/` — no build
step, no network requests, no external libraries.

## Pages (hash routes, every one reached by a link)

- **Beranda** (`#/dashboard`) — month overview: income vs spending, a category
  donut chart, the five biggest categories with progress bars, recent transactions.
- **Transaksi** (`#/transactions`) — filterable transaction list (by category, type,
  and name search) plus a working add-transaction form; adding or deleting a
  transaction updates every total on the site.
- **Anggaran** (`#/budgets`) — per-category monthly budgets with progress bars and
  remaining amounts; sliders change each budget limit live.
- **Target Tabungan** (`#/goals`) — savings goals (emergency fund, family holiday,
  children's education, kitchen renovation) with progress and quick-contribution
  buttons plus a custom deposit form.
- **Laporan** (`#/insights`) — six-month income-vs-spending trend chart drawn in
  SVG, top categories, the largest single expense, and three concrete tips for
  next month.

## Run it

Serve `app/` with any static server, e.g. `python3 -m http.server` from `app/`,
then open `index.html` in a desktop browser or on a phone.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to
`$MAKEFUN_OUTPUT_DIR` and writes `dossier.json` there with `buildDossier` from
`vendor/makefun-frontend.ts`.

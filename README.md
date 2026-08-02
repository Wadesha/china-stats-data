> 🌐 **GitHub Pages**: [https://wadesha.github.io/china-stats-data/](https://wadesha.github.io/china-stats-data/)

# 📊 China Stats Data

> 国家统计局官方数据 — 结构化采集、整理与展示

A curated collection of official statistical data from the **National Bureau of Statistics of China (NBS)**. This project provides structured, machine-readable data extracted from multiple NBS official sources, including the annual statistical yearbooks, the national data platform, and the 7th National Population Census.

---

## 📋 Data Sources

| # | Source | Period | Format | URL |
|---|--------|--------|--------|-----|
| 1 | **National Data Platform** | 2016–2025 | CSV (structured) | [data.stats.gov.cn](https://data.stats.gov.cn/dg/website/page.html#/pc/national/yearData) |
| 2 | **China Statistical Yearbook 2025** | 2024 | JPG tables | [stats.gov.cn/sj/ndsj/2025](https://www.stats.gov.cn/sj/ndsj/2025/indexch.htm) |
| 3 | **China Statistical Yearbook 2024** | 2023 | JPG tables | [stats.gov.cn/sj/ndsj/2024](https://www.stats.gov.cn/sj/ndsj/2024/indexch.htm) |
| 4 | **7th National Population Census** | 2020 | JPG tables | [stats.gov.cn/sj/pcsj/rkpc/7rp](https://www.stats.gov.cn/sj/pcsj/rkpc/7rp/zk/indexch.htm) |

---

## 🗂️ Repository Structure

```
china-stats-data/
├── README.md                         # Project overview (this file)
├── .gitignore                        # Sensitive data protection
├── LICENSE                           # Usage terms
│
├── data/                             # Data directory
│   ├── raw/                          # Raw source references (JPG table indices)
│   ├── processed/                    # Machine-readable CSV data
│   │   ├── 01_行政区划.csv
│   │   ├── 02_国内生产总值.csv
│   │   ├── 03_总人口.csv
│   │   └── 04_价格指数.csv
│   └── samples/                      # Simulated sample data for demo
│
├── scripts/                          # Data collection & processing scripts
│   └── fetch_data.py                 # Data fetching utility
│
├── references/                       # Documentation & references
│   └── 数据目录索引.md
│
├── docs/                             # GitHub Pages
│   └── index.html                    # Interactive showcase page
│
├── assets/                           # Report assets
├── _shared/                          # Shared JS libraries & fonts
└── china-stats-data.html             # Static report
```

---

## 📈 Extracted Data

### National Data Platform (CSV)

| File | Indicators | Time Span |
|------|-----------|-----------|
| `01_行政区划.csv` | 地级/县级/乡级区划数 (11 indicators) | 2021–2025 |
| `02_国内生产总值.csv` | GDP, 三次产业增加值, 人均GDP | 2016–2025 |
| `03_总人口.csv` | 总人口, 男/女性, 城镇/乡村人口 | 2016–2025 |
| `04_价格指数.csv` | CPI, PPI, 商品零售价格指数等 | 2016–2025 |

### Statistical Yearbooks (JPG)

The 2025 and 2024 yearbooks contain **26 chapters** covering:

综合 · 人口 · 国民经济核算 · 就业和工资 · 价格 · 人民生活 · 财政 · 资源和环境 · 能源 · 固定资产投资 · 对外经济贸易 · 农业 · 工业 · 建筑业 · 批发和零售业 · 运输邮电 · 金融业 · 房地产 · 科学技术 · 教育 · 卫生 · 文化体育 · 公共管理 · 城市农村发展 · 香港特别行政区

### 7th National Population Census (JPG)

Detailed 2020 census data in 8 volumes (short form) + 10 volumes (long form), covering population distribution, age structure, education, ethnicity, migration, housing, employment, marriage, fertility, and elderly population.

---

## 🛡️ Data Protection

This project follows strict data protection practices:

- **No sensitive credentials** are stored in the repository
- **Raw data** from official sources is referenced, not re-hosted
- **Processed data** is limited to publicly available NBS statistics
- **`.gitignore`** excludes all temporary, local, and sensitive files
- **API tokens, keys, and private data** are never committed

---

## 🚀 Getting Started

```bash
git clone https://github.com/Wadesha/china-stats-data.git
cd china-stats-data
```

### View the Showcase

Open `docs/index.html` in your browser, or visit the GitHub Pages link above.

### Fetch Data

```bash
python scripts/fetch_data.py
```

---

## 📄 License

Data is sourced from the official website of the **National Bureau of Statistics of China**. Please refer to the [NBS copyright notice](https://www.stats.gov.cn/sj/ndsj/2024/notepyrightch.htm) for usage terms.

This repository is a personal collection for **research and reference purposes**. The data belongs to the National Bureau of Statistics of China. No guarantee is made regarding accuracy or completeness.

---

*Last updated: 2026-08-02*
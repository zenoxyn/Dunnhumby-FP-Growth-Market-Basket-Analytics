# Retail Market Basket Analysis with Apache Spark

Discovering which products customers buy together, using **FP-Growth** on a distributed **Hadoop + Spark** pipeline.

<div align="center">

[![Live Demo](https://img.shields.io/badge/Live%20Demo-dunnhumby--fp--growth--market--basket--a.vercel.app-000000?logo=vercel&logoColor=white)](https://dunnhumby-fp-growth-market-basket-a.vercel.app/)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![Apache Spark](https://img.shields.io/badge/Apache%20Spark-E25A1C?logo=apachespark&logoColor=white)
![Hadoop](https://img.shields.io/badge/Hadoop-66CCFF?logo=apachehadoop&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)

</div>

## Overview

This project mines purchasing patterns from large-scale retail transaction data. Raw data is stored in **HDFS**, processed with **PySpark**, and analyzed with the **FP-Growth** algorithm from **Spark MLlib** to extract frequent itemsets and association rules (e.g. *customers who buy bread and milk also tend to buy eggs*).

The insights can support product bundling, shelf placement, promotions, and inventory planning.

Built as a course project for **Big Data** at Universitas Negeri Surabaya.

## Features

- Distributed storage of transaction data on HDFS
- Scalable data cleaning and basket construction with PySpark and Spark SQL
- Frequent itemset mining and association rule generation with FP-Growth
- Rule evaluation using **support**, **confidence**, and **lift**
- Containerized environment with Docker Compose for reproducible setup

## Tech Stack

| Layer | Tools |
| ----- | ----- |
| Language | Python |
| Storage | Apache Hadoop, HDFS |
| Processing | Apache Spark, PySpark, Spark SQL |
| Machine learning | Spark MLlib (FP-Growth) |
| Infrastructure | Docker, Docker Compose |
| Version control | Git, GitHub |

## Dataset

[Dunnhumby: The Complete Journey](https://www.dunnhumby.com/source-files/), a retail dataset containing household-level transactions over two years.

The dataset is **not included** in this repository due to its size. Download it and place the files in `data/raw/`.

## Pipeline

```mermaid
flowchart LR
    A[Raw data] --> B[HDFS]
    B --> C[Preprocessing]
    C --> D[Exploratory analysis]
    D --> E[FP-Growth]
    E --> F[Association rules]
    F --> G[Evaluation and visualization]
```

## Getting Started

### Prerequisites

- Docker and Docker Compose
- Python 3.x
- Git

### Installation

```bash
git clone https://github.com/zenoxyn/Dunnhumby-FP-Growth-Market-Basket-Analytics
cd Dunnhumby-FP-Growth-Market-Basket-Analytics

pip install -r requirements.txt
```

Place the dataset in `data/raw/`, then start the cluster:

```bash
docker-compose up -d
```

## Usage

Run the pipeline steps in order (adjust script names to your implementation):

```bash
# 1. Load data into HDFS
python src/ingestion/load_to_hdfs.py

# 2. Clean data and build baskets
spark-submit src/preprocessing/build_baskets.py

# 3. Train FP-Growth and generate rules
spark-submit src/models/fpgrowth.py

# 4. Evaluate and export results
python src/evaluation/evaluate_rules.py
```

Exploratory notebooks are available in `notebooks/`.

## Project Structure

```text
bigdata-market-basket-analysis/
├── data/
│   ├── raw/             # Original dataset (git-ignored)
│   └── processed/       # Cleaned data (git-ignored)
├── docker/              # Container configuration
├── notebooks/           # Exploration and experiments
├── src/
│   ├── ingestion/       # HDFS loading
│   ├── preprocessing/   # Cleaning and basket construction
│   ├── analysis/        # Exploratory analysis
│   ├── models/          # FP-Growth and rule generation
│   └── evaluation/      # Metrics and evaluation
├── scripts/             # Helper scripts
├── results/             # Output tables and charts
├── docs/                # Documentation
├── presentation/        # Slides
├── docker-compose.yml
├── requirements.txt
└── README.md
```

## Evaluation Metrics

| Metric | Meaning |
| ------ | ------- |
| Support | How frequently an itemset appears across all transactions |
| Confidence | Probability of buying B given that A was bought |
| Lift | Strength of association versus chance (lift > 1 means positive association) |

## Results

_Coming soon: top association rules, charts, and key findings._

## Roadmap

- [x] Dataset selection and repository setup
- [x] Hadoop, HDFS, and Spark environment on Docker
- [x] Data preprocessing
- [x] FP-Growth implementation
- [x] Evaluation and visualization
- [x] Final report and presentation

## Team

| Name | Role |
| ---- | ---- |
| Novanda | Dataset, exploration, experiments, and evaluation |
| Yudis | Hadoop and HDFS |
| Falah | Spark and preprocessing |
| Dhani | FP-Growth and Spark MLlib |
| Fiqih | Integration and documentation |

## License

This project is for educational purposes. Dataset © dunnhumby; please refer to their terms of use.

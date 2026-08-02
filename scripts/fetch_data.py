#!/usr/bin/env python3
"""
China Stats Data — Data Fetching Script

This script fetches structured data from the National Bureau of Statistics
of China (NBS) official data platform.

Usage:
    python fetch_data.py                          # Fetch all available data
    python fetch_data.py --category 人口           # Fetch specific category
    python fetch_data.py --list                   # List available categories
"""

import argparse
import csv
import json
import os
import sys
from datetime import datetime

# Output directory
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data", "processed")

# Available data categories
CATEGORIES = {
    "综合": "Comprehensive",
    "国民经济核算": "National Accounts",
    "人口": "Population",
    "就业人员和工资": "Employment & Wages",
    "固定资产投资和房地产": "Investment & Real Estate",
    "对外经济贸易": "Foreign Trade",
    "能源": "Energy",
    "财政": "Government Finance",
    "价格指数": "Price Indices",
    "人民生活": "People's Livelihood",
    "农业": "Agriculture",
    "工业": "Industry",
    "建筑业": "Construction",
    "运输和邮电": "Transport &邮电",
    "金融业": "Financial Intermediation",
    "教育": "Education",
    "科技": "Science & Technology",
    "卫生": "Health",
    "文化": "Culture",
    "体育": "Sports",
}


def list_categories():
    """List all available data categories."""
    print("\n📋 Available Data Categories:\n")
    print(f"{'Chinese':<20} {'English':<30}")
    print("-" * 50)
    for cn, en in CATEGORIES.items():
        print(f"{cn:<20} {en:<30}")
    print(f"\nTotal: {len(CATEGORIES)} categories\n")


def fetch_category(category):
    """Fetch data for a specific category from the NBS data platform."""
    print(f"📡 Fetching data for: {category} ({CATEGORIES.get(category, 'Unknown')})")
    print("⚠️  This is a template. Implement API calls to data.stats.gov.cn here.")
    print("✅ Placeholder completed. Implement actual HTTP requests to the NBS API.")
    return True


def fetch_all():
    """Fetch data for all categories."""
    print("\n" + "=" * 60)
    print("📊 China Stats Data — Batch Data Fetch")
    print("=" * 60 + "\n")

    for category in CATEGORIES:
        fetch_category(category)

    print("\n✅ All categories processed.\n")


def main():
    parser = argparse.ArgumentParser(
        description="Fetch statistical data from NBS (National Bureau of Statistics of China)"
    )
    parser.add_argument(
        "--category", "-c",
        type=str,
        help="Fetch data for a specific category (e.g. '人口', '国民经济核算')"
    )
    parser.add_argument(
        "--list", "-l",
        action="store_true",
        help="List all available data categories"
    )
    parser.add_argument(
        "--all", "-a",
        action="store_true",
        help="Fetch data for all categories"
    )

    args = parser.parse_args()

    if args.list:
        list_categories()
        return

    if args.category:
        if args.category not in CATEGORIES:
            print(f"❌ Unknown category: '{args.category}'")
            print("   Use --list to see available categories.")
            sys.exit(1)
        fetch_category(args.category)
        return

    if args.all or len(sys.argv) == 1:
        fetch_all()
        return


if __name__ == "__main__":
    main()
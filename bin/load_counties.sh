#!/bin/bash
# Replace the counties collection with the counties in a tab-separated
# file, renamed to our field names (see counties/load.py).
# Load the states first (bin/load_states.sh): a county's state should exist.
# Loads into the MongoDB that data/db_connect.py picks: the local one by
# default, or the cloud one if CLOUD_MONGO=1 (asks first).
#
# Usage: bin/load_counties.sh [FILE]     (default: counties/raw_data/county_pops2.csv)
set -euo pipefail

cd "$(dirname "$0")/.."
source bin/venv.sh
activate_venv
confirm_cloud_load counties
export PYTHONPATH=$PWD

python counties/load.py "${1:-counties/raw_data/county_pops2.csv}"

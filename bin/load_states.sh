#!/bin/bash
# Replace the USStates collection with the states in a CSV file, renamed
# to our field names (see states/load.py).
# Loads into the MongoDB that data/db_connect.py picks: the local one by
# default, or the cloud one if CLOUD_MONGO=1 (asks first).
#
# Usage: bin/load_states.sh [CSV]     (default: states/raw_data/states.csv)
set -euo pipefail

cd "$(dirname "$0")/.."
source bin/venv.sh
activate_venv
confirm_cloud_load USStates
export PYTHONPATH=$PWD

python states/load.py "${1:-states/raw_data/states.csv}"

#!/bin/bash
# Helpers shared by the bin/ load scripts.
# Source this file from the repo root; don't run it directly:
#     source bin/venv.sh

# Virtual environment folders to try, in order:
VENV_DIRS=(.venv geodata2026-venv HKH-venv)

# Activate a Python virtual environment:
#   1. use the one already active, if any ($VIRTUAL_ENV is set);
#   2. otherwise the first folder in VENV_DIRS that exists.
# Returns 1 with a hint if none is found.
activate_venv() {
    if [ -n "${VIRTUAL_ENV:-}" ]; then
        echo "Using the active virtual environment: $VIRTUAL_ENV"
        return 0
    fi
    local dir
    for dir in "${VENV_DIRS[@]}"; do
        if [ -f "$dir/bin/activate" ]; then
            echo "Activating the virtual environment in $dir"
            set +u
            source "$dir/bin/activate"
            set -u
            return 0
        fi
    done
    echo "No virtual environment found (looked for: ${VENV_DIRS[*]})." >&2
    echo "Create one with:" >&2
    echo "    python3 -m venv .venv" >&2
    echo "    source .venv/bin/activate" >&2
    echo "    make dev_env" >&2
    return 1
}

# Say which MongoDB we are about to load into. If it is the cloud one,
# ask first: the load scripts drop the whole collection.
# Set ASSUME_YES=1 to skip the question.
confirm_cloud_load() {
    local collection=$1
    if [ "${CLOUD_MONGO:-0}" != "1" ]; then
        echo "Loading $collection into the local MongoDB."
        return 0
    fi
    echo "This will REPLACE the $collection collection in MongoDB in the cloud."
    if [ "${ASSUME_YES:-0}" = "1" ]; then
        return 0
    fi
    local answer
    read -r -p "Continue? [y/N] " answer || answer=""
    case "$answer" in
        y|Y|yes|YES) return 0 ;;
        *) echo "Cancelled." >&2; return 1 ;;
    esac
}

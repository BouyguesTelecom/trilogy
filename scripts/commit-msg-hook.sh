#!/bin/bash

set -e

npx --no-install commitlint --edit "$1"

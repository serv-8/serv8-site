# SPDX-FileCopyrightText: Copyright Logically Magic Inc. <hello@logicallymagic.com>
# SPDX-FileCopyrightText: Copyright Hamid Jahanzad <Hamid@Jahanzad.com>
# SPDX-FileCopyrightText: Copyright Contributors to the Serv8:Site
# SPDX-License-Identifier: Apache-2.0

# Makefile - serv8-site (docs site repo, RS §4.5)
#
# The vertical's public docs site: Docusaurus + the @sentin8/site-engine harvest
# pipeline (package.json scripts). Self-contained dev controls for THIS repo; the
# site-engine itself lives in the platform group (Sentin8/sentin8-site-engine)
# and arrives as an npm dependency.

SHELL := /bin/bash

.PHONY: help harvest install build serve start lint clean icons og-card brand

help: ## Show this help
	@echo "serv8-site (Docusaurus docs site)"
	@grep -E '^[a-z-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2}'

install: ## npm install
	@npm install

harvest: ## Refresh harvested docs (site-engine harvest.mjs)
	@npm run harvest

build: ## Docusaurus production build
	@npm run build

start: ## Docusaurus dev server
	@npm start

serve: ## Serve the production build
	@npm run serve

icons: ## Regenerate the icon set from static/img/serv8-logo.png
	@python3 scripts/make-icons.py

og-card: ## Regenerate the 1200x630 social card from the logo + site.json
	@python3 node_modules/@sentin8/site-engine/scripts/make-og-card.py .

brand: icons og-card ## Regenerate every brand asset (icons + social card)

lint: ## Site is content-only - npm ls as the sanity check
	@npm ls --depth=0 >/dev/null

clean: ## Remove node_modules + build + scratch/run dirs (logs tmp .tmp)
	@rm -rf node_modules build .docusaurus .run .run/logs .tmp

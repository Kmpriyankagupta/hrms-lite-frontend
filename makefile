# ==============================
# React Project Makefile
# ==============================

NPM = npm

help:
	@echo "Available commands:"
	@echo "make install     - Install npm dependencies"
	@echo "make run         - Run development server"
	@echo "make build       - Create production build"
	@echo "make preview     - Preview production build (Vite)"
	@echo "make clean       - Remove node_modules and lock file"
	@echo "make reinstall   - Clean install dependencies"

# Install dependencies
install:
	$(NPM) install
	@echo "Dependencies installed."

# Run development server
run:
	$(NPM) run dev || $(NPM) start

# Production build
build:
	$(NPM) run build

# Preview build (mainly for Vite)
preview:
	$(NPM) run preview

# Remove node_modules and package-lock.json
clean:
	rm -rf node_modules package-lock.json
	@echo "Cleaned node_modules."

# Fresh install
reinstall: clean install
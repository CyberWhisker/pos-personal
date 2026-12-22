FROM php:8.4-fpm

WORKDIR /var/www/html

# ==========================================
# Linux libraries
# ==========================================
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates \
    curl \
    libicu-dev \
    libmariadb-dev \
    default-mysql-client \
    unzip \
    zip \
    zlib1g-dev \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    libjpeg62-turbo-dev \
    tesseract-ocr \
    tesseract-ocr-eng \
    && update-ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# ==========================================
# PHP extensions
# ==========================================
RUN docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j$(nproc) \
    pdo \
    pdo_mysql \
    mysqli \
    gd \
    intl \
    pcntl \
    exif

# ==========================================
# Node.js + npm
# ==========================================
RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get install -y nodejs \
    && node -v \
    && npm -v

# ==========================================
# Composer
# ==========================================
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# ==========================================
# Copy Laravel application
# ==========================================
COPY --chown=www-data:www-data . .

# ==========================================
# Laravel permissions
# ==========================================
RUN mkdir -p \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache \
    && chmod -R 775 storage bootstrap/cache

# ==========================================
# Install PHP dependencies if composer is available separately
# ==========================================
RUN composer install \
    --no-interaction \
    --optimize-autoloader \
    --no-dev
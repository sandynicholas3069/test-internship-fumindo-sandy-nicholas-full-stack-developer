CREATE TABLE asset (
    asset_id SERIAL PRIMARY KEY,
    asset_name VARCHAR(255) NOT NULL,
    stock_quantity INT NOT NULL DEFAULT 0,
    category VARCHAR(50) CHECK (category IN ('Consumable', 'Non-Consumable')) NOT NULL
);
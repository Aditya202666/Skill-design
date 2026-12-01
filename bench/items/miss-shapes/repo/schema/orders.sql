CREATE TABLE orders (
  order_id VARCHAR(40) PRIMARY KEY,
  in_stock BOOLEAN,
  quantity INT,
  refund_amount VARCHAR(20) DEFAULT NULL,
  discount_code VARCHAR(40) DEFAULT NULL,
  loyalty_tier VARCHAR(40) DEFAULT NULL,
  tags JSON DEFAULT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

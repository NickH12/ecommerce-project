-- Seed data for E-commerce Database

-- Insert sample products (at least 15 as per requirements)
INSERT INTO products (name, description, price, image_url, category, stock) VALUES
('Premium Wireless Headphones', 'High-quality noise-cancelling wireless headphones with 30-hour battery life', 299.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e', 'Electronics', 50),
('Smart Watch Pro', 'Advanced fitness tracking with heart rate monitor and GPS', 399.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', 'Electronics', 35),
('Laptop Backpack', 'Durable water-resistant backpack with padded laptop compartment', 79.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62', 'Accessories', 100),
('Mechanical Keyboard', 'RGB backlit mechanical gaming keyboard with blue switches', 149.99, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3', 'Electronics', 45),
('Wireless Mouse', 'Ergonomic wireless mouse with precision tracking', 49.99, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46', 'Electronics', 80),
('USB-C Hub', '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader', 59.99, 'https://images.unsplash.com/photo-1625948515291-69613efd103f', 'Accessories', 60),
('Portable SSD 1TB', 'Ultra-fast portable solid state drive with USB-C', 179.99, 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b', 'Storage', 40),
('Webcam HD', '1080p HD webcam with built-in microphone', 89.99, 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04', 'Electronics', 55),
('Phone Stand', 'Adjustable aluminum phone and tablet stand', 29.99, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb', 'Accessories', 120),
('Bluetooth Speaker', 'Portable waterproof Bluetooth speaker with 12-hour battery', 79.99, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1', 'Electronics', 70),
('Desk Lamp LED', 'Adjustable LED desk lamp with touch control and USB charging', 45.99, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c', 'Home', 90),
('Cable Organizer Set', 'Premium cable management kit with clips and sleeves', 24.99, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64', 'Accessories', 150),
('Monitor Stand', 'Wooden monitor stand with storage compartment', 39.99, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46', 'Accessories', 65),
('Wireless Charger', 'Fast wireless charging pad compatible with all Qi devices', 34.99, 'https://images.unsplash.com/photo-1591290619762-c588f7e8e86f', 'Electronics', 95),
('Screen Protector', 'Tempered glass screen protector with easy installation kit', 19.99, 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb', 'Accessories', 200),
('Gaming Mouse Pad', 'Extra large RGB gaming mouse pad with non-slip base', 34.99, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46', 'Accessories', 110),
('Laptop Sleeve', 'Protective laptop sleeve with soft interior lining', 29.99, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed', 'Accessories', 85),
('Power Bank 20000mAh', 'High-capacity power bank with fast charging support', 59.99, 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5', 'Electronics', 75);

-- Note: Sample users will be created through the registration endpoint
-- Passwords should be hashed using bcrypt in the application

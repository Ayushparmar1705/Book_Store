const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");

async function setupSellerDatabase() {
  console.log("Connecting to MySQL database 'ebook'...");
  const conn = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Ayush#2004",
    database: "ebook"
  });

  console.log("Creating 'sellers' table if it doesn't exist...");
  await conn.query(`
    CREATE TABLE IF NOT EXISTS sellers (
      id INT PRIMARY KEY AUTO_INCREMENT,
      store_name VARCHAR(255) NOT NULL,
      owner_name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      phone VARCHAR(50) DEFAULT '',
      address TEXT,
      city VARCHAR(100) DEFAULT '',
      state VARCHAR(100) DEFAULT '',
      pincode VARCHAR(20) DEFAULT '',
      bank_name VARCHAR(100) DEFAULT '',
      account_number VARCHAR(100) DEFAULT '',
      ifsc_code VARCHAR(50) DEFAULT '',
      upi_id VARCHAR(100) DEFAULT '',
      store_logo VARCHAR(500) DEFAULT 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
      store_bio TEXT,
      status VARCHAR(50) DEFAULT 'active',
      balance DECIMAL(10,2) DEFAULT 0.00,
      rating DECIMAL(3,2) DEFAULT 4.9,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Check columns in products table and add seller_id and seller_name if missing
  const [prodCols] = await conn.query("DESCRIBE products");
  const prodFieldNames = prodCols.map(c => c.Field);
  
  if (!prodFieldNames.includes("seller_id")) {
    console.log("Adding seller_id column to products table...");
    await conn.query("ALTER TABLE products ADD COLUMN seller_id INT DEFAULT 1");
  }
  if (!prodFieldNames.includes("seller_name")) {
    console.log("Adding seller_name column to products table...");
    await conn.query("ALTER TABLE products ADD COLUMN seller_name VARCHAR(255) DEFAULT 'Apex Scholastic & Rare Editions'");
  }

  // Check columns in promotions table and add seller_id and seller_name if missing
  const [promoCols] = await conn.query("DESCRIBE promotions");
  const promoFieldNames = promoCols.map(c => c.Field);
  
  if (!promoFieldNames.includes("seller_id")) {
    console.log("Adding seller_id column to promotions table...");
    await conn.query("ALTER TABLE promotions ADD COLUMN seller_id INT DEFAULT NULL");
  }
  if (!promoFieldNames.includes("seller_name")) {
    console.log("Adding seller_name column to promotions table...");
    await conn.query("ALTER TABLE promotions ADD COLUMN seller_name VARCHAR(255) DEFAULT 'Store Official'");
  }

  // Seed demo seller if table is empty
  const [existingSellers] = await conn.query("SELECT * FROM sellers WHERE email = 'seller@booknest.com'");
  if (existingSellers.length === 0) {
    console.log("Seeding primary demo seller account: seller@booknest.com / seller123");
    const hashedPassword = await bcrypt.hash("seller123", 10);
    await conn.query(`
      INSERT INTO sellers (
        store_name, owner_name, email, password, phone, address, city, state, pincode, 
        bank_name, account_number, ifsc_code, upi_id, store_bio, status, balance, rating
      ) VALUES (
        'Apex Scholastic & Rare Editions',
        'Vikramaditya Singhania',
        'seller@booknest.com',
        ?,
        '+91 98765 43210',
        'Suite 404, Heritage Book Arcade, MG Road',
        'Bengaluru',
        'Karnataka',
        '560001',
        'HDFC Bank',
        '50100492817263',
        'HDFC0001234',
        'singhania.books@upi',
        'Premier purveyor of software architecture manuals, algorithm classics, mindset philosophy, and rare collector editions.',
        'active',
        14850.00,
        4.95
      )
    `, [hashedPassword]);
  }

  // Assign seller_id = 1 to existing books if they are NULL or 0
  await conn.query("UPDATE products SET seller_id = 1, seller_name = 'Apex Scholastic & Rare Editions' WHERE seller_id IS NULL OR seller_id = 0");

  console.log("Seller database initialized successfully!");
  await conn.end();
}

setupSellerDatabase().catch(err => {
  console.error("Setup error:", err);
  process.exit(1);
});


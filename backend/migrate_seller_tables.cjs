const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");

async function migrateSellerTables() {
  console.log("Connecting to MySQL database 'ebook'...");
  const conn = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Ayush#2004",
    database: "ebook"
  });

  // 1. Ensure 'role' column exists in 'signup' table with proper default
  console.log("Verifying 'role' column in 'signup' table...");
  const [signupCols] = await conn.query("DESCRIBE signup");
  const signupFieldNames = signupCols.map(c => c.Field);
  if (!signupFieldNames.includes("role")) {
    console.log("Adding 'role' column to 'signup' table...");
    await conn.query("ALTER TABLE signup ADD COLUMN role VARCHAR(20) DEFAULT 'user'");
  }

  // 2. Create 'seller_details' table for storing business/store details
  console.log("Creating 'seller_details' table...");
  await conn.query(`
    CREATE TABLE IF NOT EXISTS seller_details (
      id INT PRIMARY KEY AUTO_INCREMENT,
      user_id INT NOT NULL UNIQUE,
      store_name VARCHAR(255) NOT NULL,
      store_bio TEXT,
      store_logo VARCHAR(500) DEFAULT 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
      bank_name VARCHAR(100) DEFAULT '',
      account_number VARCHAR(100) DEFAULT '',
      ifsc_code VARCHAR(50) DEFAULT '',
      upi_id VARCHAR(100) DEFAULT '',
      status VARCHAR(50) DEFAULT 'active',
      balance DECIMAL(10,2) DEFAULT 0.00,
      rating DECIMAL(3,2) DEFAULT 4.95,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES signup(id) ON DELETE CASCADE
    );
  `);

  // 3. Migrate demo seller account into 'signup' table with role='seller'
  console.log("Checking if demo seller exists in 'signup'...");
  const [existingUser] = await conn.query("SELECT * FROM signup WHERE email = 'seller@booknest.com'");
  let sellerUserId;

  if (existingUser.length === 0) {
    console.log("Inserting demo seller into 'signup' table...");
    const hashedPassword = await bcrypt.hash("seller123", 10);
    const [insertResult] = await conn.query(`
      INSERT INTO signup (
        firstname, lastname, email, password, role, 
        phone, address, city, state, pincode
      ) VALUES (
        'Vikramaditya', 'Singhania', 'seller@booknest.com', ?, 'seller',
        '+91 98765 43210', 'Suite 404, Heritage Book Arcade, MG Road', 'Bengaluru', 'Karnataka', '560001'
      )
    `, [hashedPassword]);
    sellerUserId = insertResult.insertId;
  } else {
    sellerUserId = existingUser[0].id;
    console.log(`Demo seller already in signup with ID: ${sellerUserId}. Updating role to 'seller'...`);
    await conn.query("UPDATE signup SET role = 'seller' WHERE id = ?", [sellerUserId]);
  }

  // 4. Populate 'seller_details' for this seller user
  const [existingDetails] = await conn.query("SELECT * FROM seller_details WHERE user_id = ?", [sellerUserId]);
  if (existingDetails.length === 0) {
    console.log("Creating seller business details in 'seller_details' table...");
    await conn.query(`
      INSERT INTO seller_details (
        user_id, store_name, store_bio, store_logo,
        bank_name, account_number, ifsc_code, upi_id,
        status, balance, rating
      ) VALUES (
        ?,
        'Apex Scholastic & Rare Editions',
        'Premier purveyor of software architecture manuals, algorithm classics, mindset philosophy, and rare collector editions.',
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
        'HDFC Bank',
        '50100492817263',
        'HDFC0001234',
        'singhania.books@upi',
        'active',
        14850.00,
        4.95
      )
    `, [sellerUserId]);
  }

  // 5. Update catalog products to point seller_id to this user's ID
  console.log(`Updating catalog products seller_id to ${sellerUserId}...`);
  await conn.query(`
    UPDATE products 
    SET seller_id = ?, seller_name = 'Apex Scholastic & Rare Editions' 
    WHERE seller_id = 1 OR seller_id IS NULL OR seller_id = 0
  `, [sellerUserId]);

  console.log("Migration complete!");
  console.log(`Seller user ID: ${sellerUserId} in signup table with role='seller'`);
  console.log(`Business details linked in seller_details table with user_id=${sellerUserId}`);
  await conn.end();
}

migrateSellerTables().catch(err => {
  console.error("Migration error:", err);
  process.exit(1);
});


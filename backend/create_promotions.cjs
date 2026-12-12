const mysql = require("mysql2/promise");

async function createPromotionsTable() {
  const conn = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Ayush#2004",
    database: "ebook"
  });

  await conn.query(`
    CREATE TABLE IF NOT EXISTS promotions (
      id INT PRIMARY KEY AUTO_INCREMENT,
      title VARCHAR(255) NOT NULL,
      subtitle TEXT,
      badge VARCHAR(50) DEFAULT 'Featured Event',
      discount_code VARCHAR(50) DEFAULT '',
      image VARCHAR(500) DEFAULT '',
      bg_color VARCHAR(100) DEFAULT 'from-indigo-950 via-slate-900 to-indigo-900',
      button_text VARCHAR(50) DEFAULT 'Explore Now',
      button_link VARCHAR(100) DEFAULT '/shop',
      active TINYINT DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const [rows] = await conn.query('SELECT COUNT(*) as count FROM promotions');
  if (rows[0].count === 0) {
    await conn.query(`
      INSERT INTO promotions (title, subtitle, badge, discount_code, image, bg_color, button_text, button_link, active) VALUES
      (
        'Grand Spring Literary Gala 2026',
        'Discover critically acclaimed award winners, exclusive hardcover prints, and timeless software craftsmanship guides.',
        'Limited Time Fest',
        'READ20',
        'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
        'from-indigo-950 via-indigo-900 to-slate-900',
        'Shop Spring Gala',
        '/shop?sort=rating',
        1
      ),
      (
        'Developer & Engineering Masterclasses',
        'Level up your system architecture, clean code practices, and algorithms with 25% off technical volumes.',
        'Tech Spotlight',
        'DEV25',
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
        'from-slate-900 via-indigo-950 to-violet-950',
        'Browse Tech Books',
        '/shop?category=Technology%20%26%20Coding',
        1
      ),
      (
        'Mindset, Wealth & Psychological Mastery',
        'Transform your financial habits and cognitive models with bestselling self-mastery books.',
        'Editor Pick',
        'GROWTH15',
        'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=600&q=80',
        'from-violet-950 via-purple-900 to-indigo-950',
        'Explore Mindset Books',
        '/shop?category=Self-Help%20%26%20Mindset',
        1
      )
    `);
  }

  console.log("Promotions table created and seeded successfully!");
  await conn.end();
}

createPromotionsTable().catch(console.error);


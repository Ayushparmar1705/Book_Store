const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");

async function initDB() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Ayush#2004",
    database: "ebook"
  });

  console.log("Connected to MySQL for setup...");

  // 1. Category table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS category (
      id INT PRIMARY KEY AUTO_INCREMENT,
      category_name VARCHAR(100) NOT NULL UNIQUE
    );
  `);

  // 2. Products table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT PRIMARY KEY AUTO_INCREMENT,
      isbn10 VARCHAR(20),
      isbn13 VARCHAR(20),
      name VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      description TEXT,
      price DOUBLE NOT NULL,
      original_price DOUBLE DEFAULT 0,
      quantity INT DEFAULT 10,
      pages INT DEFAULT 250,
      author VARCHAR(150) NOT NULL,
      publisher VARCHAR(150),
      publish_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      langauge VARCHAR(50) DEFAULT 'English',
      image VARCHAR(500),
      rating DOUBLE DEFAULT 4.5,
      reviews_count INT DEFAULT 15,
      featured TINYINT DEFAULT 0
    );
  `);

  // 3. Signup (Users) table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS signup (
      id INT PRIMARY KEY AUTO_INCREMENT,
      firstname VARCHAR(100) NOT NULL,
      lastname VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(20) DEFAULT 'user',
      phone VARCHAR(20) DEFAULT '',
      address TEXT,
      city VARCHAR(50) DEFAULT '',
      state VARCHAR(50) DEFAULT '',
      pincode VARCHAR(20) DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // 4. Cart table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS cart (
      cid INT PRIMARY KEY AUTO_INCREMENT,
      uid INT NOT NULL,
      book_id INT DEFAULT NULL,
      name VARCHAR(255) NOT NULL,
      price DOUBLE NOT NULL,
      quantity INT DEFAULT 1,
      image VARCHAR(500),
      total DOUBLE NOT NULL,
      FOREIGN KEY (uid) REFERENCES signup(id) ON DELETE CASCADE
    );
  `);

  // 5. Wishlist table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS wishlist (
      wid INT PRIMARY KEY AUTO_INCREMENT,
      uid INT NOT NULL,
      book_id INT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY unique_user_book (uid, book_id),
      FOREIGN KEY (uid) REFERENCES signup(id) ON DELETE CASCADE,
      FOREIGN KEY (book_id) REFERENCES products(id) ON DELETE CASCADE
    );
  `);

  // 6. Reviews table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      rid INT PRIMARY KEY AUTO_INCREMENT,
      book_id INT NOT NULL,
      uid INT NOT NULL,
      user_name VARCHAR(100) NOT NULL,
      rating INT NOT NULL,
      comment TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (book_id) REFERENCES products(id) ON DELETE CASCADE,
      FOREIGN KEY (uid) REFERENCES signup(id) ON DELETE CASCADE
    );
  `);

  // 7. Orders table
  await connection.query(`
    CREATE TABLE IF NOT EXISTS orders (
      oid INT PRIMARY KEY AUTO_INCREMENT,
      uid INT NOT NULL,
      firstname VARCHAR(100),
      lastname VARCHAR(100),
      email VARCHAR(100),
      phono VARCHAR(50),
      country VARCHAR(50) DEFAULT 'India',
      state VARCHAR(50),
      address TEXT,
      blockno VARCHAR(50),
      amount DOUBLE NOT NULL,
      payment_method VARCHAR(50) DEFAULT 'Cash On Delivery',
      payment_status VARCHAR(50) DEFAULT 'Pending',
      order_status VARCHAR(50) DEFAULT 'Processing',
      date DATETIME DEFAULT CURRENT_TIMESTAMP,
      items JSON,
      FOREIGN KEY (uid) REFERENCES signup(id) ON DELETE CASCADE
    );
  `);

  console.log("All tables created successfully!");

  // Seed default Categories
  const categories = [
    "Fiction",
    "Technology & Coding",
    "Business & Finance",
    "Self-Help & Mindset",
    "Science & Space",
    "Mystery & Thriller",
    "Biography"
  ];

  for (const cat of categories) {
    await connection.query(
      `INSERT IGNORE INTO category (category_name) VALUES (?)`,
      [cat]
    );
  }

  // Seed Default Admin and User
  const defaultUserPw = await bcrypt.hash("user123", 10);
  const defaultAdminPw = await bcrypt.hash("admin123", 10);

  await connection.query(
    `INSERT IGNORE INTO signup (firstname, lastname, email, password, role) VALUES 
     (?, ?, ?, ?, ?),
     (?, ?, ?, ?, ?)`,
    [
      "Ayush", "Admin", "admin@gmail.com", defaultAdminPw, "admin",
      "John", "Doe", "user@gmail.com", defaultUserPw, "user"
    ]
  );

  // Check if products exist, otherwise seed 14 high quality books
  const [existingProducts] = await connection.query("SELECT COUNT(*) as count FROM products");
  if (existingProducts[0].count === 0) {
    console.log("Seeding initial bookstore catalog...");
    const sampleBooks = [
      {
        isbn10: "0132350882",
        isbn13: "9780132350884",
        name: "Clean Code: A Handbook of Agile Software Craftsmanship",
        category: "Technology & Coding",
        description: "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code. Clean Code teaches you how to write code that is readable, maintainable, and elegant.",
        price: 799,
        original_price: 1199,
        quantity: 25,
        pages: 464,
        author: "Robert C. Martin",
        publisher: "Prentice Hall",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1532012164546-f432f2e3edd4?auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        reviews_count: 84,
        featured: 1
      },
      {
        isbn10: "0135957052",
        isbn13: "9780135957059",
        name: "The Pragmatic Programmer: Your Journey To Mastery",
        category: "Technology & Coding",
        description: "The Pragmatic Programmer is one of those rare tech audiobooks you'll read and reread over the years. It illustrates best practices and major pitfalls of many different aspects of software development.",
        price: 849,
        original_price: 1299,
        quantity: 18,
        pages: 352,
        author: "David Thomas, Andrew Hunt",
        publisher: "Addison-Wesley",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        reviews_count: 112,
        featured: 1
      },
      {
        isbn10: "1847941834",
        isbn13: "9781847941831",
        name: "Atomic Habits: An Easy & Proven Way to Build Good Habits",
        category: "Self-Help & Mindset",
        description: "No matter your goals, Atomic Habits offers a proven framework for improving every day. James Clear, one of the world's leading experts on habit formation, reveals practical strategies to master the tiny behaviors that lead to remarkable results.",
        price: 499,
        original_price: 799,
        quantity: 50,
        pages: 320,
        author: "James Clear",
        publisher: "Penguin Random House",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        reviews_count: 245,
        featured: 1
      },
      {
        isbn10: "0062316095",
        isbn13: "9780062316097",
        name: "Sapiens: A Brief History of Humankind",
        category: "Science & Space",
        description: "From a renowned historian comes a groundbreaking narrative of humanity's creation and evolution—a #1 international bestseller that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be human.",
        price: 599,
        original_price: 899,
        quantity: 30,
        pages: 498,
        author: "Yuval Noah Harari",
        publisher: "Harper",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        reviews_count: 198,
        featured: 1
      },
      {
        isbn10: "0857197681",
        isbn13: "9780857197689",
        name: "The Psychology of Money: Timeless Lessons on Wealth, Greed, and Happiness",
        category: "Business & Finance",
        description: "Doing well with money isn't necessarily about what you know. It's about how you behave. And behavior is hard to teach, even to really smart people. Morgan Housel shares 19 short stories exploring the strange ways people think about money.",
        price: 399,
        original_price: 650,
        quantity: 40,
        pages: 252,
        author: "Morgan Housel",
        publisher: "Harriman House",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        reviews_count: 167,
        featured: 1
      },
      {
        isbn10: "0061120081",
        isbn13: "9780061120084",
        name: "To Kill a Mockingbird",
        category: "Fiction",
        description: "The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it. Compassionate, dramatic, and deeply moving, To Kill a Mockingbird takes readers to the roots of human behavior.",
        price: 349,
        original_price: 499,
        quantity: 35,
        pages: 336,
        author: "Harper Lee",
        publisher: "Harper Perennial",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=600&q=80",
        rating: 4.9,
        reviews_count: 310,
        featured: 0
      },
      {
        isbn10: "0743273567",
        isbn13: "9780743273565",
        name: "The Great Gatsby",
        category: "Fiction",
        description: "F. Scott Fitzgerald's third book stands as the supreme achievement of his career. First published in 1925, this quintessential novel of the Jazz Age has been acclaimed by generations of readers.",
        price: 299,
        original_price: 450,
        quantity: 20,
        pages: 180,
        author: "F. Scott Fitzgerald",
        publisher: "Scribner",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=600&q=80",
        rating: 4.6,
        reviews_count: 140,
        featured: 0
      },
      {
        isbn10: "1449331818",
        isbn13: "9781449331818",
        name: "Learning JavaScript Design Patterns",
        category: "Technology & Coding",
        description: "With Learning JavaScript Design Patterns, you'll explore written code problems and see how real-world patterns like Module, Observer, Facade, and Mediator make your codebase modular and maintainable.",
        price: 699,
        original_price: 999,
        quantity: 15,
        pages: 254,
        author: "Addy Osmani",
        publisher: "O'Reilly Media",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        reviews_count: 62,
        featured: 0
      },
      {
        isbn10: "1501110365",
        isbn13: "9781501110368",
        name: "It Ends with Us",
        category: "Fiction",
        description: "A brave and heartbreaking novel that digs its claws into you and doesn't let go, long after you've finished it. The unforgettable story of love, resilience, and personal courage.",
        price: 429,
        original_price: 599,
        quantity: 28,
        pages: 384,
        author: "Colleen Hoover",
        publisher: "Atria Books",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80",
        rating: 4.5,
        reviews_count: 189,
        featured: 0
      },
      {
        isbn10: "0307887898",
        isbn13: "9780307887894",
        name: "The Lean Startup: How Constant Innovation Creates Radically Successful Businesses",
        category: "Business & Finance",
        description: "Most startups fail. But many of those failures are preventable. The Lean Startup is a new approach being adopted across the globe, changing the way companies are built and new products are launched.",
        price: 549,
        original_price: 799,
        quantity: 22,
        pages: 336,
        author: "Eric Ries",
        publisher: "Crown Business",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1507842229451-9f750b3c66f5?auto=format&fit=crop&w=600&q=80",
        rating: 4.7,
        reviews_count: 142,
        featured: 1
      },
      {
        isbn10: "038554734X",
        isbn13: "9780385547345",
        name: "The Judge's List: A Novel",
        category: "Mystery & Thriller",
        description: "Nonstop legal thrills from master storyteller John Grisham. An investigator receives a tip about a brilliant and cunning serial killer who happens to be a sitting judge.",
        price: 499,
        original_price: 699,
        quantity: 19,
        pages: 368,
        author: "John Grisham",
        publisher: "Doubleday",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&w=600&q=80",
        rating: 4.6,
        reviews_count: 95,
        featured: 0
      },
      {
        isbn10: "0393609391",
        isbn13: "9780393609394",
        name: "Astrophysics for People in a Hurry",
        category: "Science & Space",
        description: "What is the nature of space and time? How do we fit within the universe? How does the universe fit within us? Neil deGrasse Tyson brings the cosmic secrets down to Earth succinctly and clearly.",
        price: 449,
        original_price: 620,
        quantity: 33,
        pages: 224,
        author: "Neil deGrasse Tyson",
        publisher: "W. W. Norton",
        langauge: "English",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        rating: 4.8,
        reviews_count: 120,
        featured: 1
      }
    ];

    for (const b of sampleBooks) {
      await connection.query(
        `INSERT INTO products 
         (isbn10, isbn13, name, category, description, price, original_price, quantity, pages, author, publisher, langauge, image, rating, reviews_count, featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          b.isbn10, b.isbn13, b.name, b.category, b.description, b.price, b.original_price,
          b.quantity, b.pages, b.author, b.publisher, b.langauge, b.image, b.rating, b.reviews_count, b.featured
        ]
      );
    }

    // Add some sample reviews
    await connection.query(`
      INSERT INTO reviews (book_id, uid, user_name, rating, comment) VALUES
      (1, 1, 'Sarah Jenkins', 5, 'Must read for every software developer. Completely transformed how I write functions and names!'),
      (1, 2, 'David Miller', 4, 'Practical and straightforward tips. A bit opinionated in parts, but immensely useful.'),
      (3, 1, 'Emily Watson', 5, 'The 1% better every day principle actually works. Best self-development book in years!')
    `);

    // Add a sample order
    const orderItems = JSON.stringify([
      { id: 1, name: "Clean Code", price: 799, quantity: 1, image: "https://images.unsplash.com/photo-1532012164546-f432f2e3edd4?auto=format&fit=crop&w=600&q=80" },
      { id: 3, name: "Atomic Habits", price: 499, quantity: 1, image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80" }
    ]);

    await connection.query(`
      INSERT INTO orders (uid, firstname, lastname, email, phono, country, state, address, blockno, amount, payment_method, payment_status, order_status, items)
      VALUES (2, 'John', 'Doe', 'user@gmail.com', '9876543210', 'India', 'Maharashtra', 'Flat 402, Green Valley Apartments', 'Tower B', 1298, 'Cash On Delivery', 'Paid', 'Delivered', ?)
    `, [orderItems]);

    console.log("Seeded sample books, reviews, and test orders successfully!");
  }

  await connection.end();
  console.log("Database initialized completely!");
}

initDB().catch(console.error);


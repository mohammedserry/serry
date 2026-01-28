import { i } from "framer-motion/client";

export const portfolioData = {
  personal: {
    name: "MOHAMMED SERRY",
    title: "Backend Developer",
    email: "mohammedserry582@gmail.com",
    phone: "+201126635505",
    location: "Cairo, Egypt",
    linkedin: "https://www.linkedin.com/in/mohammed-serry/",
    github: "https://github.com/mohammedserry",
    facebook: "https://facebook.com/mohammed.serry.94",
  },
  hero: {
    valueProposition:
      "Architecting and building the scalable, secure, and high-performance backend systems that power modern web applications.",
  },
  about: {
    philosophy: [
      {
        title: "Scalability",
        description:
          "Designing systems that grow seamlessly with user demand, leveraging microservices architecture and horizontal scaling strategies.",
      },
      {
        title: "Performance",
        description:
          "Optimizing database queries, implementing intelligent caching layers, and minimizing latency through efficient data structures and algorithms.",
      },
      {
        title: "Clean Architecture",
        description:
          "Structuring codebases with separation of concerns, dependency injection, and modular design patterns for maintainability and testability.",
      },
      {
        title: "Data Modeling",
        description:
          "Designing robust database schemas with proper normalization, indexing strategies, and transaction management for data integrity.",
      },
      {
        title: "Security",
        description:
          "Implementing authentication, authorization, input validation, and rate limiting to protect applications from vulnerabilities and attacks.",
      },
    ],
  },
  skills: {
    frameworks: [
      { name: "Node.js", level: "Advanced" },
      { name: "Express.js", level: "Advanced" },
      { name: "Nest.js", level: "Advanced" },
      { name: "Laravel", level: "Beginner" },
    ],
    databases: [
      { name: "MongoDB", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "MySQL", level: "Intermediate" },
      { name: "Redis", level: "Beginner" },
    ],
    architecture: [
      { name: "RESTful API", level: "Advanced" },
      { name: "MVC Architecture", level: "Advanced" },
      { name: "GraphQL", level: "Intermediate" },
      { name: "WebSocket", level: "Intermediate" },
      { name: "Microservices", level: "Beginner" },
    ],
    orm: [
      { name: "TypeORM", level: "Advanced" },
      { name: "Mongoose", level: "Advanced" },
      { name: "Sequelize", level: "Intermediate" },
      { name: "Prisma", level: "Beginner" },
    ],
    devops: [
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" },
      { name: "Docker", level: "Beginner" },
    ],
    languages: [
      { name: "JavaScript", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "C++", level: "Intermediate" },
      { name: "PHP", level: "Beginner" },
    ],
  },
  experience: [
    {
      company: "Onvaca",
      role: "Backend Developer",
      location: "Cairo, Egypt",
      period: "September 2024 - May 2025",
      achievements: [
        "Developed and optimized scalable backend services using Node.js and GraphQL",
        "Ensured high performance, security, and seamless API integrations",
        "Implemented efficient data processing and caching strategies",
      ],
    },
  ],
  projects: [
    {
      id: "ecommerce-api",
      title: "E-Commerce API (Express.js)",
      overview: {
        businessProblem:
          "Building a comprehensive eCommerce platform capable of handling high traffic and large product datasets, inspired by leading solutions like Noon. The system needed to support secure transactions, real-time inventory management, and seamless user experiences. Full CRUD operations for products, users, orders, brands, carts, categories, coupons and reviews.",
        backendComplexity:
          "The backend complexity was critical due to the need for concurrent user handling, payment gateway integration, real-time cart synchronization, scalable product catalog management with efficient search and filtering capabilities, role-based access control (RBAC), and comprehensive order tracking.",
      },
      architecture: {
        type: "RESTful API with Modular Architecture",
        reasoning:
          "Modular structure allows for clear separation of concerns, easy maintenance, and future scalability. Each feature (products, users, orders, carts, etc.) has its own controller, service layer, and validation logic.",
        components: [
          "Express.js REST API Layer",
          "JWT Authentication & Authorization Service",
          "Role-Based Access Control (RBAC)",
          "Product Management Service",
          "Cart Management Service",
          "Order Processing Service",
          "User Management Service",
          "Brand Management Service",
          "Category & SubCategory Service",
          "Coupon Management Service",
          "Review Management Service",
          "Wishlist Service",
          "Address Management Service",
          "MongoDB with Mongoose ORM",
          "Express-Validator Middleware",
          "Error Handling Middleware",
        ],
      },
      dataModeling: {
        coreEntities: [
          "User (authentication, profile, addresses, preferences, roles)",
          "Product (details, inventory, pricing, categories, images)",
          "Brand (brand information, images)",
          "Category (product categories with hierarchy)",
          "SubCategory (subcategory management)",
          "Cart (user-specific, contains cart items with products)",
          "Order (transaction history, status tracking, items)",
          "Review (product reviews and ratings)",
          "Coupon (discount codes and validation)",
          "Wishlist (user product wishes)",
          "Address (user delivery addresses)",
        ],
        relationships: [
          "User → Cart (One-to-One)",
          "User → Orders (One-to-Many)",
          "User → Reviews (One-to-Many)",
          "User → Wishlist (One-to-Many)",
          "User → Addresses (One-to-Many)",
          "Product → Cart Items (Many-to-Many)",
          "Product → Orders (Many-to-Many)",
          "Product → Reviews (One-to-Many)",
          "Product → Wishlist (Many-to-Many)",
          "Product → Category (Many-to-One)",
          "Product → Brand (Many-to-One)",
          "Category → SubCategory (One-to-Many)",
          "Order → Address (Many-to-One)",
          "Coupon → Cart/Order (One-to-Many)",
        ],
        indexing: [
          "User email and username unique indexes for fast authentication",
          "Product category, brand, and price indexes for efficient filtering",
          "Product name index for search functionality",
          "Order user_id and date indexes for quick retrieval",
          "Review product_id index for efficient review queries",
          "Coupon code unique index for validation",
          "Wishlist user_id and product_id indexes for quick access",
        ],
        transactions:
          "MongoDB transactions for order creation, inventory updates, and cart operations to ensure data consistency",
      },
      apiDesign: {
        type: "RESTful API",
        authentication: "JWT-based authentication with token generation",
        authorization: "Role-based access control (Admin/Manager/User)",
        endpoints: [
          "Authentication: POST /api/v1/auth/signup, login, forgotPassword, verifyResetCode, resetPassword",
          "Products: GET/POST/PUT/DELETE /api/v1/products/:id",
          "Brands: GET/POST/PUT/DELETE /api/v1/brands/:id",
          "Categories: GET/POST/PATCH/DELETE /api/v1/categories/:id",
          "SubCategories: GET/POST/PATCH/DELETE /api/v1/subCategories/:id",
          "Cart: POST/GET/DELETE /api/v1/cart/, PATCH applyCoupon, update/remove items",
          "Orders: GET/POST /api/v1/orders",
          "Users: GET/POST/PATCH/DELETE /api/v1/users",
          "Coupons: GET/POST/PATCH/DELETE /api/v1/coupons/:id (Admin only)",
          "Reviews: GET/POST/PATCH/DELETE /api/v1/reviews/:id",
          "Wishlist: POST/GET/DELETE /api/v1/wishlist",
          "Addresses: GET/POST/DELETE /api/v1/addresses",
        ],
      },
      performance: {
        caching:
          "Caching strategies for frequently accessed products, categories, and brands",
        backgroundJobs:
          "Background job processing for order confirmation emails and inventory updates",
        loadHandling:
          "Connection pooling, query optimization, pagination, filtering, sorting, and search capabilities through APIFeatures utility",
      },
      security: {
        authFlow:
          "JWT tokens for stateless authentication with secure password hashing",
        validation:
          "Express-validator middleware for strict input validation on all endpoints",
        rateLimiting:
          "Rate limiting on authentication endpoints to prevent brute force attacks",
        errorHandling:
          "Centralized error handling middleware with proper error responses",
      },
      techStack: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "JWT",
        "Express-validator",
        "Bcryptjs",
      ],
      keyFeatures: [
        "Full CRUD operations for all entities",
        "Advanced filtering, sorting, pagination, and search",
        "JWT-based secure authentication",
        "Role-based access control (RBAC)",
        "Cart and checkout management with coupon support",
        "Order tracking and status management",
        "Product reviews and ratings",
        "Wishlist functionality",
        "User address management",
        "Image upload capability for products, brands, and categories",
        "Email notifications via nodemailer",
        "Modular and scalable architecture",
      ],
      impact:
        "Enterprise-grade eCommerce API capable of handling high traffic, comprehensive product management, and complex business logic for modern eCommerce platforms",
      github: "https://github.com/mohammedserry/E-Commerce-Api",
    },
    {
      id: "notes-api-express",
      title: "Notes API (Express.js)",
      overview: {
        businessProblem:
          "Creating a robust RESTful API for managing notes with proper authentication, validation, and clean architecture. The system needed to support CRUD operations for notes with user authentication for personal note-taking applications, task management systems, and any platform requiring note storage and retrieval.",
        backendComplexity:
          "Backend complexity involved implementing proper authentication middleware, input validation using express-validator, clean MVC architecture, proper error handling, and maintainable code structure for scalability.",
      },
      architecture: {
        type: "MVC Architecture with Express.js",
        reasoning:
          "MVC pattern provides clear separation of concerns with Models for data structure, Views/API responses, and Controllers for business logic. This makes the codebase maintainable and easily extensible.",
        components: [
          "Express.js REST API Layer",
          "Authentication Middleware (requireAuth.js)",
          "User Management Service",
          "Note Management Service",
          "Express-validator Middleware",
          "Error Handling Middleware",
          "Database Layer",
        ],
      },
      dataModeling: {
        coreEntities: [
          "User (authentication, profile, user-specific notes)",
          "Note (content, ownership, timestamps, metadata)",
        ],
        relationships: ["User → Notes (One-to-Many)"],
        indexing: [
          "User email unique index for authentication",
          "Note userId index for efficient user note retrieval",
          "Note createdAt index for timestamp-based queries",
        ],
        transactions:
          "Transactional integrity for note creation and deletion operations",
      },
      apiDesign: {
        type: "RESTful API",
        authentication: "JWT-based user authentication",
        authorization: "User-specific access control",
        endpoints: [
          "POST /api/v1/users/register - Register a new user",
          "POST /api/v1/users/login - Login an existing user",
          "POST /api/v1/users/logout - Logout a user",
          "GET /api/v1/notes - Retrieve all user notes",
          "GET /api/v1/notes/:id - Get a single note by ID",
          "POST /api/v1/notes - Create a new note",
          "PUT /api/v1/notes/:id - Update an existing note",
          "DELETE /api/v1/notes/:id - Remove a note",
        ],
      },
      performance: {
        caching:
          "Session caching for authentication and frequently accessed notes",
        backgroundJobs:
          "Ready for background job integration for future features",
        loadHandling:
          "Efficient queries with proper indexing and pagination support",
      },
      security: {
        authFlow: "JWT authentication with secure password handling",
        validation:
          "Strict input validation using express-validator on all endpoints",
        errorHandling:
          "Comprehensive error handling middleware with proper HTTP status codes",
      },
      techStack: ["Node.js", "Express.js", "Express-validator", "JWT"],
      keyFeatures: [
        "Full CRUD operations for notes",
        "User authentication and authorization",
        "Input validation on all endpoints",
        "Clean MVC architecture",
        "RESTful API design with proper HTTP methods",
        "Error handling middleware",
        "Organized route management",
        "Semantic versioning support",
      ],
      impact:
        "Foundational note management API with clean architecture, proper validation, and authentication for learning and building note-taking applications",
      github: "https://github.com/mohammedserry/Notes-Api",
    },
    {
      id: "auth-user-management-nestjs",
      title: "Authentication & User Management API (NestJs)",
      overview: {
        businessProblem:
          "Developing a secure and robust authentication and user management system for enterprise applications. The system needed to support user registration, secure login, password recovery, profile management, and role-based access control for admin functionality.",
        backendComplexity:
          "Backend complexity was essential for implementing JWT-based authentication, role-based access control (RBAC), proper input validation, database integration, and creating a scalable, maintainable architecture suitable for production environments.",
      },
      architecture: {
        type: "Clean MVC Architecture with NestJS",
        reasoning:
          "NestJS provides built-in support for modular architecture, dependency injection, decorators, guards, and middleware. This enables clean separation of concerns and makes implementing authentication, authorization, and CRUD operations straightforward and maintainable.",
        components: [
          "Auth Module (Authentication service and controller)",
          "User Module (User management service and controller)",
          "Utility Module (Guards, decorators, middleware)",
          "Authentication Guard (JWT verification)",
          "Authorization Guard (Role-based access control)",
          "Custom Decorators (authorize-roles, current-user)",
          "Middleware (current-user middleware)",
          "TypeORM for data persistence",
          "PostgreSQL Database",
        ],
      },
      dataModeling: {
        coreEntities: [
          "User (id, email, password, role, profile information, timestamps)",
        ],
        relationships: ["User roles management with Admin and Customer roles"],
        indexing: [
          "User email unique index for authentication and user lookup",
          "User ID index for quick user retrieval",
          "User role index for RBAC operations",
        ],
        transactions:
          "ACID transactions for user creation, authentication, and profile updates",
      },
      apiDesign: {
        type: "RESTful API",
        authentication: "JWT-based authentication with secure token generation",
        authorization:
          "Role-based access control (RBAC) with Admin and Customer roles",
        endpoints: [
          "POST /api/v1/auth/signup - Register a new user",
          "POST /api/v1/auth/signin - Login an existing user",
          "POST /api/v1/auth/forgetPassword - Send reset code",
          "POST /api/v1/auth/verifyResetCode - Verify password reset code",
          "PATCH /api/v1/auth/resetPassword - Reset user password",
          "GET /api/v1/auth/me - Get current user profile",
          "PATCH /api/v1/auth/me - Update current user profile",
          "DELETE /api/v1/auth/me - Delete current user profile",
          "POST /api/v1/user/ - Create new user (Admin only)",
          "GET /api/v1/user/ - Get all users (Admin only)",
          "GET /api/v1/user/:id - Get single user (Admin only)",
          "PATCH /api/v1/user/:id - Update user (Admin only)",
          "DELETE /api/v1/user/:id - Delete user (Admin only)",
        ],
      },
      performance: {
        caching: "Query result caching for frequently accessed user data",
        backgroundJobs: "Scheduled tasks for password reset code expiration",
        loadHandling:
          "Efficient database queries with TypeORM query builder and connection pooling",
      },
      security: {
        authFlow:
          "JWT tokens with secure password hashing and password recovery mechanism",
        validation:
          "Strict input validation using class-validator and class-transformer DTOs",
        authorization:
          "Role-based access control with custom guards and decorators",
        rateLimiting: "Rate limiting ready for authentication endpoints",
      },
      techStack: [
        "Node.js",
        "Nest.js",
        "TypeORM",
        "PostgreSQL",
        "JWT",
        "class-validator",
        "class-transformer",
      ],
      keyFeatures: [
        "Full CRUD operations for user management",
        "Secure JWT-based authentication",
        "Role-based access control (RBAC)",
        "Password recovery and reset functionality",
        "Profile update and management",
        "Custom guards and decorators for authorization",
        "DTO-based input validation",
        "Clean NestJS modular architecture",
        "Middleware for request processing",
        "Enum-based role definitions",
      ],
      impact:
        "Enterprise-grade authentication and user management system with secure practices, RBAC, and clean architecture for production applications",
      github: "https://github.com/mohammedserry/Auth-Project",
    },
    {
      id: "book-store-api",
      title: "Book Store API (NestJs)",
      overview: {
        businessProblem:
          "Developing a comprehensive e-commerce book store platform with user authentication, book management, shopping cart functionality, order processing, and payment handling. The system needed to support multiple payment methods, inventory management, and order tracking for a scalable online bookstore.",
        backendComplexity:
          "Backend complexity was critical for implementing secure authentication, inventory management, order processing, multiple payment method integration, payment status tracking, refund management, and building a robust architecture capable of handling concurrent transactions and high traffic.",
      },
      architecture: {
        type: "Modular Enterprise Architecture with NestJS",
        reasoning:
          "NestJS modular architecture enables clean separation of concerns with dedicated modules for authentication, books, orders, payments, and users. Each module has its own controller, service, and entity, allowing for scalability, maintainability, and future feature additions.",
        components: [
          "Auth Module (JWT authentication and registration)",
          "User Module (User profile and admin management)",
          "Book Module (Book catalog with categories and stock management)",
          "Order Module (Shopping cart and order processing)",
          "Payment Module (Multiple payment methods and transaction handling)",
          "Utilities (Guards, decorators, middleware for RBAC)",
          "TypeORM for database operations",
          "PostgreSQL Database",
          "Multer for file upload handling",
          "Class-validator for DTO validation",
        ],
      },
      dataModeling: {
        coreEntities: [
          "Users (authentication, profiles, roles, permissions)",
          "Books (catalog, categories, pricing, stock quantity, ISBN, cover images)",
          "Orders (customer orders, order status tracking, order items)",
          "OrderItems (individual items within orders with quantity and pricing)",
          "Payments (payment transactions, methods, status, refunds)",
          "Categories (book categorization: Fiction, Non-fiction, Science, etc.)",
        ],
        relationships: [
          "Users → Orders (One-to-Many)",
          "Users → Payments (One-to-Many)",
          "Orders → OrderItems (One-to-Many)",
          "Orders → Payments (One-to-One)",
          "Books → OrderItems (One-to-Many)",
          "Categories → Books (One-to-Many)",
        ],
        indexing: [
          "User email unique index for authentication",
          "Book ISBN unique index for quick lookup",
          "Book category index for category-based filtering",
          "Order user_id and status indexes for efficient queries",
          "Payment order_id and status indexes for payment tracking",
          "Stock quantity monitoring for low/out-of-stock alerts",
        ],
        transactions:
          "ACID transactions for order creation with automatic stock updates and payment processing",
      },
      apiDesign: {
        type: "RESTful API",
        authentication: "JWT-based authentication with token generation",
        authorization: "Role-based access control (Admin/User)",
        endpoints: [
          "Auth: POST /api/v1/auth/signup, signin, forgetPassword, verifyResetCode, resetPassword",
          "User: GET/POST/PATCH/DELETE /api/v1/user (Admin functions)",
          "Books: GET/POST/PUT/DELETE /api/v1/book with category filtering",
          "Orders: POST /api/v1/order/with-payment, GET order history, PATCH order status",
          "Payments: POST process payment, GET payment history, handle refunds (full/partial)",
          "Cart: Add/remove items, update quantities, checkout functionality",
        ],
      },
      performance: {
        caching:
          "Caching for frequently accessed books, categories, and user payment methods",
        backgroundJobs:
          "Background processing for order confirmation emails and payment notifications",
        loadHandling:
          "Connection pooling, query optimization, pagination for book listings, and pagination for order history",
      },
      security: {
        authFlow:
          "JWT tokens with bcrypt password hashing and secure password recovery",
        validation:
          "Comprehensive DTO validation using class-validator for all inputs",
        authorization:
          "Role-based access control with guards for admin-only operations",
        sqlInjection: "TypeORM parameterized queries prevent SQL injection",
        paymentSecurity:
          "PCI DSS compliant payment processing with transaction validation",
      },
      techStack: [
        "Node.js",
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "TypeORM",
        "JWT",
        "class-validator",
        "Multer",
      ],
      keyFeatures: [
        "User authentication with JWT and role-based access",
        "Complete book management with categories and stock tracking",
        "Shopping cart and order management",
        "Multiple payment methods (Credit Card, Debit Card, PayPal, Stripe, Bank Transfer, Cash on Delivery)",
        "Payment processing with full and partial refund support",
        "Order status tracking (Pending, Confirmed, Processing, Shipped, Delivered)",
        "Low stock and out-of-stock alerts",
        "Book cover image upload",
        "Pagination and sorting for books and orders",
        "Comprehensive error handling and logging",
        "Database migrations support",
        "RESTful API design",
      ],
      impact:
        "Enterprise-grade e-commerce bookstore API with complete payment integration, inventory management, and order processing capabilities for scalable online book retail platforms",
      github: "https://github.com/mohammedserry/Book-Store-Api",
    },
    {
      id: "blogs-app-laravel",
      title: "Blogs App (Laravel)",
      overview: {
        businessProblem:
          "Building a comprehensive blogging platform that allows users to create, read, and manage blog posts with a full feature set including user authentication, comments, categories, newsletter subscriptions, and contact forms. The platform needed to be responsive, user-friendly, and feature-rich for content creators and readers.",
        backendComplexity:
          "Backend complexity involved implementing user authentication and authorization, blog post management with CRUD operations, comment system, category management, newsletter subscription handling, contact form processing, and building a scalable architecture with proper data relationships.",
      },
      architecture: {
        type: "MVC Architecture with Laravel 11",
        reasoning:
          "Laravel's MVC framework provides a robust foundation for web applications with built-in features for authentication, routing, middleware, and database management. The framework enables rapid development with elegant syntax and comprehensive tooling.",
        components: [
          "User Authentication System (register, login, logout)",
          "Blog Post Management Module",
          "Category Management System",
          "Comment System with nested replies",
          "Newsletter Subscription Service",
          "Contact Form Handler",
          "Blade Templating Engine for views",
          "Eloquent ORM for database operations",
          "SQLite Database",
          "Tailwind CSS for responsive design",
          "Alpine.js for interactive features",
        ],
      },
      dataModeling: {
        coreEntities: [
          "Users (authentication, profile, author information)",
          "Blog Posts (content, metadata, timestamps, author)",
          "Categories (post categorization and organization)",
          "Comments (user feedback and discussion)",
          "Subscriptions (newsletter subscribers)",
        ],
        relationships: [
          "Users → Posts (One-to-Many)",
          "Users → Comments (One-to-Many)",
          "Posts → Categories (Many-to-Many)",
          "Posts → Comments (One-to-Many)",
          "Comments → Users (Many-to-One)",
        ],
        indexing: [
          "User email unique index for authentication",
          "Post slug index for URL-friendly access",
          "Category name index for filtering",
          "Published date index for sorting",
          "User ID indexes on posts and comments for quick retrieval",
        ],
        transactions:
          "Database transactions for post creation, comment handling, and subscription management",
      },
      apiDesign: {
        type: "Server-Rendered Web Application",
        authentication:
          "Session-based authentication with Laravel's built-in auth system",
        authorization:
          "User role-based authorization for post management and admin functions",
        endpoints: [
          "GET / - Home page with all posts",
          "GET /category/{slug} - Posts filtered by category",
          "POST /register - User registration",
          "POST /login - User authentication",
          "GET /my-blogs - User's blog posts dashboard",
          "POST /blogs - Create new blog post",
          "GET /blogs/{id} - View blog post with comments",
          "POST /blogs/{id}/comments - Add comment to post",
          "PATCH /blogs/{id} - Edit blog post",
          "DELETE /blogs/{id} - Delete blog post",
          "POST /subscribe - Newsletter subscription",
          "POST /contact - Contact form submission",
        ],
      },
      performance: {
        caching:
          "Laravel's caching system for frequently accessed posts and categories",
        backgroundJobs:
          "Job queue for processing newsletter emails and contact notifications",
        loadHandling:
          "Database indexing, pagination for post listings, and eager loading of relationships",
      },
      security: {
        authFlow: "Session-based authentication with CSRF protection",
        validation:
          "Form validation on server and client side using Blade directives",
        authorization:
          "Route middleware for protecting authenticated and admin routes",
        sqlInjection:
          "Eloquent ORM with parameterized queries prevent SQL injection",
      },
      techStack: [
        "Laravel 11",
        "PHP 8.4",
        "SQLite",
        "Tailwind CSS",
        "Alpine.js",
        "Vite",
        "Composer",
        "npm",
      ],
      keyFeatures: [
        "User registration and authentication",
        "Create, edit, and delete blog posts",
        "Post categorization system",
        "Comment system for reader engagement",
        "Newsletter subscription functionality",
        "Contact form for user inquiries",
        "Responsive design with Tailwind CSS",
        "Interactive features with Alpine.js",
        "Database seeding with sample data",
        "Clean and maintainable code structure",
        "Blade templating for dynamic views",
        "Laravel Vite build tool integration",
      ],
      impact:
        "Full-featured blogging platform enabling content creators and readers to interact, share knowledge, and build communities through engaging blog content",
      github: "https://github.com/mohammedserry/Blogs-App-Laravel",
    },
    {
      id: "notes-api-nestjs",
      title: "Notes API (Nest.js)",
      overview: {
        businessProblem:
          "Creating a secure, scalable note management system with role-based access control for personal and organizational use. The system needed to support multiple users with different permission levels.",
        backendComplexity:
          "Backend complexity was essential for implementing proper authentication, authorization, data validation, and ensuring scalability while maintaining clean, maintainable code architecture.",
      },
      architecture: {
        type: "Clean MVC Architecture with Nest.js",
        reasoning:
          "Nest.js provides built-in support for modular architecture, dependency injection, and clean separation of concerns, making it ideal for scalable enterprise applications.",
        components: [
          "Controllers Layer (Request handling)",
          "Services Layer (Business logic)",
          "Repositories Layer (Data access via TypeORM)",
          "DTOs (Data Transfer Objects for validation)",
          "Guards (Authentication & Authorization)",
          "PostgreSQL Database",
        ],
      },
      dataModeling: {
        coreEntities: [
          "User (id, email, password, role)",
          "Note (id, title, content, userId, createdAt, updatedAt)",
        ],
        relationships: ["User → Notes (One-to-Many)"],
        indexing: [
          "User email unique index for authentication",
          "Note userId index for efficient user note retrieval",
          "Note createdAt index for sorting",
        ],
        transactions: "ACID transactions for data consistency in PostgreSQL",
      },
      apiDesign: {
        type: "RESTful API",
        authentication: "JWT-based authentication",
        authorization:
          "Role-based access control (Admin/User) with Nest.js Guards",
        endpoints: [
          "POST /auth/register - User registration",
          "POST /auth/login - User authentication",
          "GET /notes - Get user's notes (with pagination)",
          "POST /notes - Create new note",
          "GET /notes/:id - Get specific note",
          "PATCH /notes/:id - Update note",
          "DELETE /notes/:id - Delete note",
        ],
      },
      performance: {
        caching: "Query result caching for frequently accessed notes",
        backgroundJobs: "Scheduled tasks for note cleanup and analytics",
        loadHandling:
          "Efficient database queries with TypeORM query builder and connection pooling",
      },
      security: {
        authFlow: "JWT tokens with secure password hashing using bcrypt",
        validation:
          "DTO validation using class-validator and class-transformer",
        rateLimiting: "Rate limiting middleware on authentication endpoints",
      },
      techStack: [
        "Nest.js",
        "TypeORM",
        "PostgreSQL",
        "JWT",
        "class-validator",
        "class-transformer",
      ],
      impact:
        "Secure, scalable note management system with clean architecture and proper validation",
      github: "https://github.com/mohammedserry/Notes-Api-Nestjs",
    },
    {
      id: "ecommerce-nestjs",
      title: "E-commerce API (Nest.js)",
      overview: {
        businessProblem:
          "Building a robust RESTful API for an eCommerce platform with full product and order management capabilities. The system needed to support essential eCommerce functionalities including product catalog, category management, user authentication, order processing, and product reviews.",
        backendComplexity:
          "Backend complexity was critical for implementing secure authentication with JWT, role-based access control for admin and customers, comprehensive product management, order tracking with status updates, review system integration, and clean modular architecture.",
      },
      architecture: {
        type: "Modular Enterprise Architecture with NestJS",
        reasoning:
          "NestJS modular architecture provides clean separation of concerns with dedicated modules for authentication, products, categories, orders, reviews, and users. Each module is independently testable and maintainable, allowing for scalability and easy feature additions.",
        components: [
          "Auth Module (JWT authentication and user registration)",
          "Products Module (Product catalog management)",
          "Categories Module (Product categorization)",
          "Orders Module (Order processing and tracking)",
          "Reviews Module (Product reviews and ratings)",
          "User Module (User profile and admin management)",
          "Utility Module (Guards, decorators, middleware for RBAC)",
          "TypeORM for database operations",
          "PostgreSQL Database",
          "Class-validator for DTO validation",
        ],
      },
      dataModeling: {
        coreEntities: [
          "Users (authentication, profiles, roles: Admin/Customer)",
          "Products (catalog, pricing, descriptions, categories)",
          "Categories (product categorization and organization)",
          "Orders (customer orders with status tracking)",
          "Reviews (product reviews and ratings from users)",
        ],
        relationships: [
          "Users → Orders (One-to-Many)",
          "Users → Reviews (One-to-Many)",
          "Products → Orders (Many-to-Many)",
          "Products → Reviews (One-to-Many)",
          "Products → Categories (Many-to-One)",
        ],
        indexing: [
          "User email unique index for authentication",
          "Product name and category indexes for search and filtering",
          "Order user_id and status indexes for efficient queries",
          "Review product_id index for product review retrieval",
          "Category name index for category-based filtering",
        ],
        transactions:
          "ACID transactions for order creation and inventory management",
      },
      apiDesign: {
        type: "RESTful API",
        authentication: "JWT-based authentication with token generation",
        authorization:
          "Role-based access control (RBAC) for Admin and Customer roles",
        endpoints: [
          "Auth: POST /api/v1/auth/signup, signin",
          "Products: GET/POST/PUT/DELETE /api/v1/products/:id with admin-only write operations",
          "Categories: GET/POST/PATCH/DELETE /api/v1/categories/:id with admin-only modifications",
          "Orders: GET/POST /api/v1/orders with order tracking and status management",
          "Reviews: GET/POST/DELETE /api/v1/reviews/:id for product reviews",
          "Users: GET/POST/PATCH/DELETE /api/v1/users with admin user management",
          "User Profile: GET /api/v1/users/me for logged-in user data",
        ],
      },
      performance: {
        caching:
          "Caching for frequently accessed products, categories, and reviews",
        backgroundJobs:
          "Background job processing for order confirmations and notifications",
        loadHandling:
          "Connection pooling, query optimization, pagination for product listings and reviews",
      },
      security: {
        authFlow:
          "JWT tokens with bcrypt password hashing for secure authentication",
        validation:
          "Comprehensive DTO validation using class-validator on all endpoints",
        authorization:
          "Role-based access control with guards for admin-only operations",
        sqlInjection:
          "TypeORM parameterized queries prevent SQL injection attacks",
      },
      techStack: [
        "Node.js",
        "Nest.js",
        "TypeScript",
        "PostgreSQL",
        "TypeORM",
        "JWT",
        "class-validator",
      ],
      keyFeatures: [
        "Full CRUD operations for products, categories, orders, and reviews",
        "User authentication with JWT and role-based access control",
        "Product catalog with category management",
        "Order processing with status tracking",
        "Product review and rating system",
        "Admin-only product and category management",
        "User profile management",
        "RESTful API design with proper HTTP methods",
        "Comprehensive error handling middleware",
        "Modular and scalable architecture",
        "Database migration support",
      ],
      impact:
        "Production-ready eCommerce API with comprehensive product management, order processing, and review system for scalable online retail platforms",
      github: "https://github.com/mohammedserry/E-Commerce_nestjs",
    },
    {
      id: "course-management-api",
      title: "Course Management API (Express.js)",
      overview: {
        businessProblem:
          "Developing a comprehensive course management system API for educational platforms and learning management systems. The system needed to support full CRUD operations for courses with proper validation, clean architecture, and scalability for educational institutions.",
        backendComplexity:
          "Backend complexity involved implementing proper course data management, input validation using express-validator, clean MVC architecture, proper error handling, and maintainable code structure for managing educational content.",
      },
      architecture: {
        type: "MVC Architecture with Express.js",
        reasoning:
          "MVC pattern provides clear separation of concerns with Models for course data structure, Controllers for business logic, and Routes for API endpoints. This architecture ensures maintainability and easy extension for future features.",
        components: [
          "Express.js REST API Layer",
          "Course Data Service",
          "Course Controller",
          "Express-validator Middleware",
          "Error Handling Middleware",
          "In-memory Data Storage Layer",
        ],
      },
      dataModeling: {
        coreEntities: [
          "Course (title, description, instructor, duration, level, status)",
        ],
        relationships: [
          "Course data stored in memory with unique ID identification",
        ],
        indexing: [
          "Course ID index for quick retrieval",
          "Course title index for search functionality",
        ],
        transactions:
          "Data consistency maintained through in-memory operations",
      },
      apiDesign: {
        type: "RESTful API",
        authentication: "Simple API access without authentication",
        authorization: "Public endpoints for course management",
        endpoints: [
          "GET /api/courses - Retrieve all courses",
          "GET /api/courses/:id - Get single course by ID",
          "POST /api/courses - Create new course",
          "PUT /api/courses/:id - Update existing course",
          "DELETE /api/courses/:id - Remove course",
        ],
      },
      performance: {
        caching: "In-memory storage for fast course data retrieval",
        backgroundJobs: "Ready for integration with scheduled course updates",
        loadHandling:
          "Efficient data access patterns with in-memory operations",
      },
      security: {
        authFlow: "Express-validator for input validation on all requests",
        validation:
          "Strict input validation using express-validator middleware",
        errorHandling:
          "Comprehensive error handling middleware with proper HTTP status codes",
      },
      techStack: ["Node.js", "Express.js", "Express-validator"],
      keyFeatures: [
        "Full CRUD operations for courses",
        "Input validation on all endpoints",
        "Clean MVC architecture",
        "RESTful API design with proper HTTP methods",
        "Error handling middleware",
        "In-memory data persistence",
        "Organized route and controller management",
        "Semantic versioning support",
      ],
      impact:
        "Foundational course management API with clean architecture and proper validation for educational platforms and learning management systems",
      github: "https://github.com/mohammedserry/Course-Management-API",
    },
  ],
  education: {
    degree: "Bachelor of Computer Science",
    major: "Software Engineering",
    university: "Beni Suef University",
    location: "Beni Suef, Egypt",
  },
  certificates: [
    // {
    //   name: "Back-end Diploma",
    //   issuer: "El-Madrasa",
    //   description: "Comprehensive back-end development diploma",
    //   filePath:
    //     "../certificates/Back-end-Diploma_دورة-تعليم-التطوير-الخلفي_Mohammed-Serry.pdf",
    // },
    {
      name: "Build E-Commerce API",
      issuer: "Udemy",
      description: "Build E-Commerce API with Node.js",
      filePath:
        "../certificates/Node.js E-Commerce.pdf",
    },
    {
      name: "Git and GitHub",
      issuer: "El-Madrasa",
      description: "Comprehensive course on Git and GitHub version control",
      filePath:
        "../certificates/Git & GitHub.pdf",
    },
    {
      name: "Build Professional LinkedIn Profile",
      issuer: "El-Madrasa",
      description:
        "Master building a professional LinkedIn profile with ChatGPT assistance",
      filePath:
        "../certificates/LinkedIn Profile.pdf",
    },
    {
      name: "Laravel for Beginners",
      issuer: "Udemy",
      description:
        "Comprehensive Laravel framework training for beginners",
      filePath: "../certificates/Laravel for Beginners.pdf",
    },
    {
      name: "Intro to Freelancing",
      issuer: "Udemy",
      description: "Comprehensive freelancing training for beginners",
      filePath: "../certificates/Freelancing.pdf",
    },
    {
      name: "Intro toContent Writing",
      issuer: "Udemy",
      description: "Comprehensive content writing training for beginners",
      filePath: "../certificates/Content Writing.pdf",
    },
    {
      name: "Intro to Marketing",
      issuer: "Udemy",
      description: "Comprehensive marketing training for beginners",
      filePath: "../certificates/Intro to Marketing.pdf",
    },
    {
      name: "Time Management",
      issuer: "Udemy",
      description: "Comprehensive time management training for freelancers",
      filePath: "../certificates/Time Management.pdf",
    },
  ],
};

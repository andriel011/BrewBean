# ☕ Brew & Bean Coffee Co.

Brew & Bean Coffee Co. is a web-based coffee shop application developed as an academic project. The platform allows users to browse the menu, create an account, log in, manage their profile, place orders, and view their order history.

## 🚀 Features

### Customer Features
 User registration and account creation
 Login and logout functionality
 Profile management
 Profile picture upload
 Browse food and beverage menus
 Dynamic shopping cart
 Select order type:
 Dine In
 To Go
 Choose pickup date and time
 Submit customer feedback
 View order history

### Administrator Features
 User management through phpMyAdmin
 View customer orders stored in the database
 Manage customer and order information

## 🛠️ Technologies Used

### Frontend
 HTML5
 CSS
 JavaScript

### Backend
 PHP

### Database
 MySQL / MariaDB

### Development Tools
  XAMPP
  phpMyAdmin

## 📂 Project Structure

```text
BrewBean/
│
├── index.html
├── Login.html
├── Signup.html
├── Profile.html
├── Checkout.html
├── Feedback.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── scripts.js
│
├── php/
│   ├── db.php
│   ├── login.php
│   ├── register.php
│   ├── save_order.php
│   ├── get_orders.php
│   └── feedback.php
│
├── images/
│
└── database/
    └── brewbean.sql
```

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/brew-bean-coffee.git
```

### 2. Move the Project to XAMPP

Copy the project folder into:

```text
C:\xampp\htdocs\
```

### 3. Start XAMPP Services

Open the XAMPP Control Panel and start:

- Apache
- MySQL

### 4. Create the Database

1. Open phpMyAdmin.
2. Create a database named:

```sql
brewbean
```

3. Import the database file:

```text
brewbean.sql
```

### 5. Configure the Database Connection

Open:

```php
db.php
```

Verify the database credentials:

```php
$host = "localhost";
$user = "root";
$password = "";
$database = "brewbean";
```

### 6. Run the Application

Open your browser and navigate to:

```text
http://localhost/BrewBean/
```

## 📋 Order Process

1. User logs into their account.
2. Selects products from the menu.
3. Adds items to the shopping cart.
4. Chooses an order type.
5. Selects a preferred pickup date and time.
6. Confirms the order.
7. Order information is stored in the MySQL database.
8. User can view the order in their Order History page.

## 🎯 Project Objectives

- Apply full-stack web development concepts.
- Implement user authentication and account management.
- Integrate a MySQL database with a web application.
- Store and manage persistent data using PHP and MySQL.
- Create a simple and user-friendly online ordering experience for a coffee shop.

## 👨‍💻 Author

- Andriel Morla
- Enmanuel Orellano 
- LaGuardia Community College

## 📄 License

This project was developed for educational and academic purposes only.
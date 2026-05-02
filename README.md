# ระบบจัดการสินค้าซูเปอร์มาร์เก็ต

LAB8เป็นระบบจัดการสินค้าซูเปอร์มาร์เก็ต โดยใช้ Node.js และเชื่อมต่อกับฐานข้อมูล MySQL เพื่อจัดการข้อมูลสินค้า

## ความสามารถของระบบ
- แสดงรายการสินค้าในหน้า Dashboard
- เพิ่มสินค้าใหม่พร้อมรูปภาพ
- แก้ไขข้อมูลสินค้า
- ลบสินค้า
- ลบรูปเก่าเมื่อมีการเปลี่ยนรูปใหม่
- ลบรูปออกจากโฟลเดอร์เมื่อมีการลบสินค้า

## เทคโนโลยีที่ใช้
- Node.js
- Express.js
- MySQL
- EJS
- Bootstrap 5
- Multer
- Body-parser

## โครงสร้างโปรเจกต์
- controllers/
- models/
- routes/
- views/
- public/uploads/
- app.js

## ฐานข้อมูล
ชื่อฐานข้อมูล: `supermarket_db`  
ชื่อตาราง: `products`

## วิธีใช้งาน
1. เปิด MAMP แล้ว start Apache กับ MySQL
2. เข้า phpMyAdmin
3. สร้างฐานข้อมูลชื่อ `supermarket_db`
4. สร้างตาราง `products`
5. เปิดโปรเจกต์ใน VS Code
6. ติดตั้ง package  โดยกดตรง Terminal เเล้วใส่คำสั่ง `npm install` 
7. รันโปรเจกต์ด้วยคำสั่ง `node app.js` เช็คตรง Terminal ต้องขึ้น  Server is running on port 3000 แสดงว่าใช้งานได้
8. เข้าเบาเซอร์ที่ใช้จากนั้นก็อปลิ้งนี้เพื่อเข้าใช้ `http://localhost:3000`

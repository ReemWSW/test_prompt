# 📝 Todo List Application

โปรเจกต์ To-Do List แบบ Full Stack พัฒนาด้วย Next.js 14, Go, และ SQLite

## ✨ ฟีเจอร์

- ✅ เพิ่ม / แก้ไข / ลบงาน
- ✅ แสดงสถานะงาน (รอดำเนินการ, กำลังทำ, เสร็จสิ้น)
- ✅ แสดงวันที่สร้างงาน
- ✅ UI สวยงามโทนสี Pastel
- ✅ Responsive Design
- ✅ Loading State
- ✅ Form Validation
- ✅ Refresh Button

## 🛠️ เทคโนโลยีที่ใช้

### Frontend
- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Axios

### Backend
- Go 1.21+
- Gin Framework
- GORM
- SQLite

## 📂 โครงสร้างโปรเจกต์

```
todolist-app/
├── backend/
│   ├── main.go              # Entry point และ API endpoints
│   ├── models/
│   │   └── todo.go          # Todo model
│   ├── database/
│   │   └── database.go      # Database configuration
│   ├── go.mod
│   └── todos.db             # SQLite database (สร้างอัตโนมัติ)
├── frontend/
│   ├── app/
│   │   ├── page.tsx         # Main page
│   │   ├── layout.tsx       # Root layout
│   │   ├── globals.css      # Global styles
│   │   └── components/
│   │       ├── TodoList.tsx # Main component
│   │       ├── TodoForm.tsx # Form component
│   │       └── TodoItem.tsx # Todo item component
│   ├── package.json
│   └── tailwind.config.ts
└── README.md
```

## 🚀 วิธีการรัน

### 1. รัน Backend (Go)

```bash
cd backend
go mod tidy
go run main.go
```

Backend จะรันที่ `http://localhost:8080`

### 2. รัน Frontend (Next.js)

เปิด Terminal ใหม่:

```bash
cd frontend
npm install
npm run dev
```

Frontend จะรันที่ `http://localhost:3000`

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/todos` | ดึงรายการ Todo ทั้งหมด |
| POST | `/todos` | เพิ่ม Todo ใหม่ |
| PUT | `/todos/:id` | แก้ไข Todo |
| DELETE | `/todos/:id` | ลบ Todo |

### ตัวอย่างการใช้งาน API

**GET /todos**
```bash
curl http://localhost:8080/todos
```

**POST /todos**
```bash
curl -X POST http://localhost:8080/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"ซื้อของ","description":"ซื้อนม ไข่","status":"pending"}'
```

**PUT /todos/1**
```bash
curl -X PUT http://localhost:8080/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"ซื้อของ","description":"ซื้อนม ไข่ ขนมปัง","status":"completed"}'
```

**DELETE /todos/1**
```bash
curl -X DELETE http://localhost:8080/todos/1
```

## 🗄️ Database Schema

```sql
CREATE TABLE todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 Features รายละเอียด

### Frontend
- ✅ Pastel Color Theme (Pink, Purple, Blue)
- ✅ Responsive Layout
- ✅ Loading Spinner
- ✅ Empty State Message
- ✅ Form Validation (Title required)
- ✅ Confirmation Dialog สำหรับการลบ
- ✅ Edit Mode สำหรับแต่ละ Todo
- ✅ Status Badge with Colors
- ✅ Thai Date Formatting
- ✅ Refresh Button

### Backend
- ✅ RESTful API
- ✅ CORS Support
- ✅ Input Validation
- ✅ Error Handling
- ✅ Auto Migration
- ✅ Ordered by created_at (DESC)

## 📝 ตัวอย่างการใช้งาน

1. เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`
2. กรอกชื่องานและรายละเอียด
3. กดปุ่ม "เพิ่มงาน"
4. งานจะแสดงในรายการพร้อมสถานะ "รอดำเนินการ"
5. กดปุ่ม "แก้ไข" เพื่อเปลี่ยนชื่อ, รายละเอียด หรือสถานะ
6. กดปุ่ม "ลบ" เพื่อลบงาน
7. กดปุ่ม "🔄 รีเฟรช" เพื่อโหลดข้อมูลใหม่

## 🐛 การแก้ไขปัญหา

### Backend ไม่สามารถเชื่อมต่อได้
- ตรวจสอบว่ารัน `go run main.go` แล้ว
- ตรวจสอบว่าไม่มีโปรแกรมอื่นใช้ port 8080

### Frontend แสดงข้อความ Error
- ตรวจสอบว่า Backend รันอยู่ที่ `http://localhost:8080`
- ตรวจสอบ CORS settings ใน backend
- เปิด Browser Console เพื่อดู error message

### Database Error
- ลบไฟล์ `todos.db` และรัน backend ใหม่
- GORM จะสร้างตารางใหม่อัตโนมัติ

## 📦 Dependencies

### Backend (Go)
```
github.com/gin-contrib/cors
github.com/gin-gonic/gin
gorm.io/driver/sqlite
gorm.io/gorm
```

### Frontend (Node.js)
```
next (14.2.3)
react (^18)
typescript (^5)
tailwindcss (^3.4.1)
axios (^1.7.2)
```

## 🎯 สิ่งที่สามารถเพิ่มเติมได้

- [ ] Authentication / Login
- [ ] Filter by Status
- [ ] Search Functionality
- [ ] Due Date
- [ ] Priority Levels
- [ ] Tags/Categories
- [ ] Dark Mode
- [ ] Export to CSV/PDF
- [ ] Drag & Drop Reordering
- [ ] Pagination

## 📄 License

MIT License - ใช้งานได้ฟรี

## 👨‍💻 ผู้พัฒนา

พัฒนาโดย Claude Code - AI Assistant

---

**Happy Coding! 🚀**

# Coffee Shop (273372)
# Coffee Shop ร้านกาแฟของ Nattapon

author: ณัฐพล คุ้มใหญ่โต 66xxxxxx

คำอธิบาย: แสดงเมนูกาแฟต่างๆ

how to start: npm install & npm run start

## Coffee API (Lab 04)

เว็บเซอร์วิสจัดการเมนูกาแฟด้วย Hono เก็บข้อมูลใน array ในหน่วยความจำ (ข้อมูลหายเมื่อรีสตาร์ท server) อยู่ในโฟลเดอร์ `server/`

| Method | Path | สำเร็จ | ผิดพลาด |
| ------ | ---- | ------ | ------- |
| GET | /api/coffees | 200 + array | – |
| GET | /api/coffees/:id | 200 | 404 |
| POST | /api/coffees | 201 | 400 (ขาด name, price หรือ type) |
| PATCH | /api/coffees/:id | 200 | 404 |
| DELETE | /api/coffees/:id | 204 | 404 |

### วิธีรัน server

```bash
cd server
npm install
npm run dev      # รันที่ http://localhost:8081 (เปลี่ยนพอร์ตด้วย PORT)
```

ทดสอบด้วยมือ: เปิด `docs/coffees.http` ใน VS Code (ส่วนขยาย REST Client) แล้วกด Send Request

### วิธีทดสอบ

```bash
cd server
npm run typecheck
npm test
```

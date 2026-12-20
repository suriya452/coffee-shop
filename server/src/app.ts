import { Hono } from 'hono'

export type CoffeeType = 'hot' | 'iced' | 'frappe'

interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

const coffeeTypes: CoffeeType[] = ['hot', 'iced', 'frappe']

// เก็บข้อมูลใน array ในหน่วยความจำ ข้อมูลจะหายเมื่อปิด server
const coffees: Coffee[] = [
  {
    id: 1,
    name: 'Espresso',
    price: 50,
    type: 'hot',
    description: 'กาแฟเอสเปรสโซเข้มข้น',
    available: true,
  },
  {
    id: 2,
    name: 'Iced Latte',
    price: 65,
    type: 'iced',
    description: 'ลาเต้เย็น นมสด',
    available: true,
  },
  {
    id: 3,
    name: 'Mocha Frappe',
    price: 75,
    type: 'frappe',
    description: 'มอคค่าปั่น',
    available: true,
  },
]
let nextId = 4

function isCoffeeType(value: unknown): value is CoffeeType {
  return typeof value === 'string' && (coffeeTypes as string[]).includes(value)
}

// ทุก endpoint อยู่ใต้ /api
export const app = new Hono()
  .get('/api/hello', (c) => c.json({ message: 'Hello Hono server' }))

  // อ่านเมนูทั้งหมด
  .get('/api/coffees', (c) => c.json(coffees))

  // อ่านเมนูตาม id
  .get('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    return c.json(coffee)
  })

  // สร้างเมนูใหม่ ตอบ 201 Created
  .post('/api/coffees', async (c) => {
    const body = await c.req.json<Partial<Coffee>>()
    if (
      typeof body.name !== 'string' ||
      body.name.trim() === '' ||
      typeof body.price !== 'number' ||
      !isCoffeeType(body.type)
    ) {
      return c.json({ error: 'กรุณาส่ง name, price (ตัวเลข) และ type (hot, iced หรือ frappe)' }, 400)
    }
    const coffee: Coffee = {
      id: nextId++,
      name: body.name,
      price: body.price,
      type: body.type,
      description: body.description ?? '',
      available: body.available ?? true,
    }
    coffees.push(coffee)
    return c.json(coffee, 201)
  })

  // แก้ไขบางฟิลด์ ฟิลด์ที่ไม่ได้ส่งมาจะคงค่าเดิม
  .patch('/api/coffees/:id', async (c) => {
    const id = Number(c.req.param('id'))
    const coffee = coffees.find((item) => item.id === id)
    if (!coffee) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)

    const body = await c.req.json<Partial<Coffee>>()
    if (body.name !== undefined) coffee.name = body.name
    if (body.price !== undefined) coffee.price = body.price
    if (body.type !== undefined) coffee.type = body.type
    if (body.description !== undefined) coffee.description = body.description
    if (body.available !== undefined) coffee.available = body.available
    return c.json(coffee)
  })

  // ลบเมนู ตอบ 204 No Content (ไม่มี body)
  .delete('/api/coffees/:id', (c) => {
    const id = Number(c.req.param('id'))
    const index = coffees.findIndex((item) => item.id === id)
    if (index === -1) return c.json({ error: 'ไม่พบเมนูกาแฟ' }, 404)
    coffees.splice(index, 1)
    return c.body(null, 204)
  })

export type AppType = typeof app

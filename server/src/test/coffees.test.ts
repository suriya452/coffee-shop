import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

// app.request() ส่ง Request เข้า app โดยตรง ไม่ต้องเปิด server จริง
function sendJson(method: string, path: string, body: unknown) {
  return app.request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('GET /api/hello', () => {
  it('ตอบข้อความทักทาย', async () => {
    const res = await app.request('/api/hello')
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ message: 'Hello Hono server' })
  })
})

describe('/api/coffees', () => {
  it('GET คืนรายการเมนูเป็น array', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })

  it('POST ข้อมูลครบได้ 201 แล้วนำ id ไป GET ได้ 200', async () => {
    const created = await sendJson('POST', '/api/coffees', {
      name: 'Cappuccino',
      price: 60,
      type: 'hot',
    })
    expect(created.status).toBe(201)
    const coffee = await created.json()
    expect(coffee).toMatchObject({
      name: 'Cappuccino',
      price: 60,
      type: 'hot',
      description: '',
      available: true,
    })

    const found = await app.request(`/api/coffees/${coffee.id}`)
    expect(found.status).toBe(200)
  })

  it('PATCH แก้เฉพาะฟิลด์ที่ส่งมา และเปลี่ยน available เป็น false ได้', async () => {
    const created = await sendJson('POST', '/api/coffees', {
      name: 'Americano',
      price: 55,
      type: 'iced',
    })
    const coffee = await created.json()

    const updated = await sendJson('PATCH', `/api/coffees/${coffee.id}`, { available: false })
    expect(updated.status).toBe(200)
    expect(await updated.json()).toMatchObject({ name: 'Americano', price: 55, available: false })
  })

  it('DELETE ได้ 204 และหลังลบ GET ได้ 404', async () => {
    const created = await sendJson('POST', '/api/coffees', {
      name: 'Matcha Frappe',
      price: 80,
      type: 'frappe',
    })
    const coffee = await created.json()

    const deleted = await app.request(`/api/coffees/${coffee.id}`, { method: 'DELETE' })
    expect(deleted.status).toBe(204)

    const missing = await app.request(`/api/coffees/${coffee.id}`)
    expect(missing.status).toBe(404)
  })

  it('POST ที่ข้อมูลไม่ครบได้ 400', async () => {
    const res = await sendJson('POST', '/api/coffees', { name: 'No Price' })
    expect(res.status).toBe(400)
    expect(await res.json()).toHaveProperty('error')
  })

  it('GET, PATCH และ DELETE id ที่ไม่มีอยู่ได้ 404', async () => {
    expect((await app.request('/api/coffees/999')).status).toBe(404)
    expect((await sendJson('PATCH', '/api/coffees/999', { name: 'x' })).status).toBe(404)
    expect((await app.request('/api/coffees/999', { method: 'DELETE' })).status).toBe(404)
  })
})

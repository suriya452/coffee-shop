import { readFile } from "node:fs/promises";
import { isCoffee, type Coffee } from "./coffee.ts";

export { isCoffee };

export async function loadMenuFromJson(path: string | URL): Promise<Coffee[]> {
  const raw = await readFile(path, "utf-8");
  const parsed: unknown = JSON.parse(raw);

  if (!Array.isArray(parsed)) {
    throw new Error("รูปแบบไฟล์ JSON ไม่ถูกต้อง: ต้องเป็น array");
  }

  const validItems: Coffee[] = [];

  for (const [index, item] of parsed.entries()) {
    if (isCoffee(item)) {
      validItems.push(item);
    } else {
      console.warn(`คำเตือน: ข้ามรายการที่ ${index + 1} เนื่องจากข้อมูลไม่ถูกต้อง`, item);
    }
  }

  return validItems;
}

export const loadMenu = loadMenuFromJson;
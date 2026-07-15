import { Router, type IRouter } from "express";
import { db, ordersTable, orderItemsTable, menuItemsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateOrderBody,
  CreateOrderResponse,
  GetOrderParams,
  GetOrderResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/orders", async (req, res): Promise<void> => {
  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { items, ...orderData } = parsed.data;

  const [order] = await db
    .insert(ordersTable)
    .values({
      ...orderData,
      status: "pending",
    })
    .returning();

  const insertedItems = await db
    .insert(orderItemsTable)
    .values(items.map(item => ({
      orderId: order.id,
      menuItemId: item.menuItemId,
      quantity: item.quantity,
      specialInstructions: item.specialInstructions ?? null,
    })))
    .returning();

  // Fetch menu item names for response
  const menuItems = await db
    .select({ id: menuItemsTable.id, name: menuItemsTable.name })
    .from(menuItemsTable)
    .where(
      eq(menuItemsTable.id, insertedItems[0].menuItemId)
    );

  const menuItemMap = new Map(menuItems.map(m => [m.id, m.name]));

  // Fetch all items with names
  const allItemIds = insertedItems.map(i => i.menuItemId);
  const allMenuItems = await db
    .select({ id: menuItemsTable.id, name: menuItemsTable.name })
    .from(menuItemsTable);

  const allMenuItemMap = new Map(allMenuItems.map(m => [m.id, m.name]));

  res.status(201).json(CreateOrderResponse.parse({
    ...order,
    createdAt: order.createdAt.toISOString(),
    items: insertedItems.map(item => ({
      menuItemId: item.menuItemId,
      menuItemName: allMenuItemMap.get(item.menuItemId) ?? null,
      quantity: item.quantity,
      specialInstructions: item.specialInstructions ?? null,
    })),
  }));
});

router.get("/orders/:id", async (req, res): Promise<void> => {
  const params = GetOrderParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [order] = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.id, params.data.id));

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  const items = await db
    .select({
      menuItemId: orderItemsTable.menuItemId,
      menuItemName: menuItemsTable.name,
      quantity: orderItemsTable.quantity,
      specialInstructions: orderItemsTable.specialInstructions,
    })
    .from(orderItemsTable)
    .leftJoin(menuItemsTable, eq(orderItemsTable.menuItemId, menuItemsTable.id))
    .where(eq(orderItemsTable.orderId, order.id));

  res.json(GetOrderResponse.parse({
    ...order,
    createdAt: order.createdAt.toISOString(),
    items: items.map(item => ({
      menuItemId: item.menuItemId,
      menuItemName: item.menuItemName ?? null,
      quantity: item.quantity,
      specialInstructions: item.specialInstructions ?? null,
    })),
  }));
});

export default router;

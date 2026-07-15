import { Router, type IRouter } from "express";
import { db, menuItemsTable, categoriesTable, ratingsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import {
  ListMenuItemsQueryParams,
  ListMenuItemsResponse,
  GetMenuItemParams,
  GetMenuItemResponse,
  CreateMenuItemBody,
  CreateMenuItemResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/menu-items", async (req, res): Promise<void> => {
  const query = ListMenuItemsQueryParams.safeParse(req.query);
  if (!query.success) {
    res.status(400).json({ error: query.error.message });
    return;
  }

  const baseQuery = db
    .select({
      id: menuItemsTable.id,
      name: menuItemsTable.name,
      description: menuItemsTable.description,
      price: sql<number>`${menuItemsTable.price}::float`.mapWith(Number),
      imageUrl: menuItemsTable.imageUrl,
      categoryId: menuItemsTable.categoryId,
      categoryName: categoriesTable.name,
      isAvailable: menuItemsTable.isAvailable,
      isFeatured: menuItemsTable.isFeatured,
      averageRating: sql<number | null>`avg(${ratingsTable.rating})`.mapWith(Number),
      ratingCount: sql<number>`count(${ratingsTable.id})`.mapWith(Number),
    })
    .from(menuItemsTable)
    .leftJoin(categoriesTable, eq(menuItemsTable.categoryId, categoriesTable.id))
    .leftJoin(ratingsTable, eq(menuItemsTable.id, ratingsTable.menuItemId))
    .groupBy(menuItemsTable.id, categoriesTable.name)
    .orderBy(menuItemsTable.name);

  const { categoryId, featured } = query.data;

  let rows;
  if (categoryId != null && featured != null) {
    rows = await baseQuery.where(
      sql`${menuItemsTable.categoryId} = ${categoryId} AND ${menuItemsTable.isFeatured} = ${featured}`
    );
  } else if (categoryId != null) {
    rows = await baseQuery.where(eq(menuItemsTable.categoryId, categoryId));
  } else if (featured != null) {
    rows = await baseQuery.where(eq(menuItemsTable.isFeatured, featured));
  } else {
    rows = await baseQuery;
  }

  res.json(ListMenuItemsResponse.parse(rows.map(r => ({
    ...r,
    averageRating: r.averageRating ?? null,
  }))));
});

router.post("/menu-items", async (req, res): Promise<void> => {
  const parsed = CreateMenuItemBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [item] = await db
    .insert(menuItemsTable)
    .values({
      ...parsed.data,
      price: String(parsed.data.price),
    })
    .returning();

  const [withCategory] = await db
    .select({
      id: menuItemsTable.id,
      name: menuItemsTable.name,
      description: menuItemsTable.description,
      price: sql<number>`${menuItemsTable.price}::float`.mapWith(Number),
      imageUrl: menuItemsTable.imageUrl,
      categoryId: menuItemsTable.categoryId,
      categoryName: categoriesTable.name,
      isAvailable: menuItemsTable.isAvailable,
      isFeatured: menuItemsTable.isFeatured,
      averageRating: sql<null>`null`,
      ratingCount: sql<number>`0`.mapWith(Number),
    })
    .from(menuItemsTable)
    .leftJoin(categoriesTable, eq(menuItemsTable.categoryId, categoriesTable.id))
    .where(eq(menuItemsTable.id, item.id));

  res.status(201).json(CreateMenuItemResponse.parse(withCategory));
});

router.get("/menu-items/:id", async (req, res): Promise<void> => {
  const params = GetMenuItemParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db
    .select({
      id: menuItemsTable.id,
      name: menuItemsTable.name,
      description: menuItemsTable.description,
      price: sql<number>`${menuItemsTable.price}::float`.mapWith(Number),
      imageUrl: menuItemsTable.imageUrl,
      categoryId: menuItemsTable.categoryId,
      categoryName: categoriesTable.name,
      isAvailable: menuItemsTable.isAvailable,
      isFeatured: menuItemsTable.isFeatured,
      averageRating: sql<number | null>`avg(${ratingsTable.rating})`.mapWith(Number),
      ratingCount: sql<number>`count(${ratingsTable.id})`.mapWith(Number),
    })
    .from(menuItemsTable)
    .leftJoin(categoriesTable, eq(menuItemsTable.categoryId, categoriesTable.id))
    .leftJoin(ratingsTable, eq(menuItemsTable.id, ratingsTable.menuItemId))
    .where(eq(menuItemsTable.id, params.data.id))
    .groupBy(menuItemsTable.id, categoriesTable.name);

  if (!row) {
    res.status(404).json({ error: "Menu item not found" });
    return;
  }

  res.json(GetMenuItemResponse.parse({
    ...row,
    averageRating: row.averageRating ?? null,
  }));
});

export default router;

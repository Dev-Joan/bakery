import { Router, type IRouter } from "express";
import { db, menuItemsTable, categoriesTable, ordersTable, ratingsTable } from "@workspace/db";
import { sql, desc } from "drizzle-orm";
import { GetSummaryStatsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/stats/summary", async (_req, res): Promise<void> => {
  const [totalItemsRow] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(menuItemsTable);

  const [totalCategoriesRow] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(categoriesTable);

  const [totalOrdersRow] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(ordersTable);

  const [avgRatingRow] = await db
    .select({ avg: sql<number | null>`avg(${ratingsTable.rating})`.mapWith(Number) })
    .from(ratingsTable);

  const topRatedItems = await db
    .select({
      id: menuItemsTable.id,
      name: menuItemsTable.name,
      imageUrl: menuItemsTable.imageUrl,
      price: sql<number>`${menuItemsTable.price}::float`.mapWith(Number),
      averageRating: sql<number>`avg(${ratingsTable.rating})`.mapWith(Number),
      ratingCount: sql<number>`count(${ratingsTable.id})`.mapWith(Number),
    })
    .from(menuItemsTable)
    .leftJoin(ratingsTable, sql`${ratingsTable.menuItemId} = ${menuItemsTable.id}`)
    .groupBy(menuItemsTable.id)
    .having(sql`count(${ratingsTable.id}) > 0`)
    .orderBy(desc(sql`avg(${ratingsTable.rating})`))
    .limit(5);

  res.json(GetSummaryStatsResponse.parse({
    totalItems: totalItemsRow?.count ?? 0,
    totalCategories: totalCategoriesRow?.count ?? 0,
    totalOrders: totalOrdersRow?.count ?? 0,
    averageRating: avgRatingRow?.avg ?? null,
    topRatedItems,
  }));
});

export default router;

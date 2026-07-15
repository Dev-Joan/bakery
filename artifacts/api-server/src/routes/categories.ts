import { Router, type IRouter } from "express";
import { db, categoriesTable, menuItemsTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import { ListCategoriesResponse } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/categories", async (req, res): Promise<void> => {
  const rows = await db
    .select({
      id: categoriesTable.id,
      name: categoriesTable.name,
      description: categoriesTable.description,
      imageUrl: categoriesTable.imageUrl,
      itemCount: sql<number>`(select count(*) from ${menuItemsTable} where ${menuItemsTable.categoryId} = ${categoriesTable.id})`.mapWith(Number),
    })
    .from(categoriesTable)
    .orderBy(categoriesTable.name);

  res.json(ListCategoriesResponse.parse(rows));
});

export default router;

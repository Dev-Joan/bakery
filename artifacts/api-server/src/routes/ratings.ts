import { Router, type IRouter } from "express";
import { db, ratingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateRatingBody,
  GetMenuItemRatingsParams,
  GetMenuItemRatingsResponse,
  CreateRatingResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/menu-items/:id/ratings", async (req, res): Promise<void> => {
  const params = GetMenuItemRatingsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const ratings = await db
    .select()
    .from(ratingsTable)
    .where(eq(ratingsTable.menuItemId, params.data.id))
    .orderBy(ratingsTable.createdAt);

  res.json(GetMenuItemRatingsResponse.parse(ratings.map(r => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }))));
});

router.post("/ratings", async (req, res): Promise<void> => {
  const parsed = CreateRatingBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { rating } = parsed.data;
  if (rating < 1 || rating > 5) {
    res.status(400).json({ error: "Rating must be between 1 and 5" });
    return;
  }

  const [inserted] = await db
    .insert(ratingsTable)
    .values(parsed.data)
    .returning();

  res.status(201).json(CreateRatingResponse.parse({
    ...inserted,
    createdAt: inserted.createdAt.toISOString(),
  }));
});

export default router;

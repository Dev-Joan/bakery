import { Router, type IRouter } from "express";
import healthRouter from "./health";
import categoriesRouter from "./categories";
import menuItemsRouter from "./menu-items";
import ratingsRouter from "./ratings";
import ordersRouter from "./orders";
import statsRouter from "./stats";
import whopRouter from "./whop";

const router: IRouter = Router();

router.use(healthRouter);
router.use(categoriesRouter);
router.use(menuItemsRouter);
router.use(ratingsRouter);
router.use(ordersRouter);
router.use(statsRouter);
router.use(whopRouter);

export default router;

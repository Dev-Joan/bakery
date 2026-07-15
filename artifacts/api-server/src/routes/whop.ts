import { Router, type IRouter } from "express";
import { logger } from "../lib/logger";

const router: IRouter = Router();

/**
 * POST /api/whop/checkout
 * Creates a Whop plan + checkout config for the given cart total.
 * Returns { purchase_url } — frontend redirects there.
 */
router.post("/whop/checkout", async (req, res): Promise<void> => {
  const { totalAmount, customerName, customerEmail: _email, orderRef } = req.body ?? {};

  if (typeof totalAmount !== "number" || totalAmount <= 0) {
    res.status(400).json({ error: "totalAmount must be a positive number" });
    return;
  }
  const companyId = process.env.WHOP_COMPANY_ID;
  const productId = "prod_QmDdAjwyOUaGK"; // Kanz Bakery Order product

  if (!companyId) {
    res.status(500).json({ error: "WHOP_COMPANY_ID not configured" });
    return;
  }

  try {
    const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
    const xReplitToken = process.env.REPL_IDENTITY
      ? "repl " + process.env.REPL_IDENTITY
      : process.env.WEB_REPL_RENEWAL
        ? "depl " + process.env.WEB_REPL_RENEWAL
        : null;

    if (!hostname || !xReplitToken) {
      res.status(500).json({ error: "Whop integration not configured" });
      return;
    }

    const headers = {
      "Content-Type": "application/json",
      "X-Replit-Token": xReplitToken,
      "Connector-Name": "whop",
    };

    // 1. Create a one-time plan with the exact cart total
    const planResp = await fetch(`https://${hostname}/api/v2/proxy/api/v1/plans`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        company_id: companyId,
        product_id: productId,
        plan_type: "one_time",
        initial_price: totalAmount,
        currency: "usd",
        metadata: { order_ref: orderRef ?? null, customer: customerName ?? null },
      }),
    });
    const plan = await planResp.json();

    if (!plan.id) {
      logger.error({ plan }, "Failed to create Whop plan");
      res.status(502).json({ error: "Failed to create payment plan", whop: plan });
      return;
    }

    // 2. Create checkout configuration with redirect back to success page
    const devDomain = process.env.REPLIT_DEV_DOMAIN ?? "localhost:3000";
    const redirectUrl = `https://${devDomain}/checkout/success?ref=${orderRef ?? ""}`;

    const checkoutResp = await fetch(`https://${hostname}/api/v2/proxy/api/v1/checkout_configurations`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        plan_id: plan.id,
        redirect_url: redirectUrl,
      }),
    });
    const checkout = await checkoutResp.json();

    if (!checkout.purchase_url) {
      logger.error({ checkout }, "Failed to create Whop checkout config");
      res.status(502).json({ error: "Failed to create checkout", whop: checkout });
      return;
    }

    res.json({ purchase_url: checkout.purchase_url, plan_id: plan.id, checkout_id: checkout.id });
  } catch (err) {
    logger.error({ err }, "Whop checkout error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

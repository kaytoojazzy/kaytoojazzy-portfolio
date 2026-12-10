import { Router } from "express";
import { db } from "@workspace/db";
import { siteContentTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const CONTENT_KEY = "kaytoojazzy_main";

const NO_CACHE = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  Pragma: "no-cache",
};

router.get("/content", async (req, res) => {
  res.set(NO_CACHE);
  try {
    const rows = await db
      .select()
      .from(siteContentTable)
      .where(eq(siteContentTable.key, CONTENT_KEY))
      .limit(1);

    if (rows.length === 0) {
      res.json({ data: null });
      return;
    }
    res.json({ data: rows[0].value });
  } catch (err) {
    req.log.error(err, "Failed to load content");
    res.status(500).json({ error: "Failed to load content" });
  }
});

router.put("/content", requireAuth, async (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== "object") {
    res.status(400).json({ error: "Invalid payload" });
    return;
  }
  try {
    await db
      .insert(siteContentTable)
      .values({ key: CONTENT_KEY, value: payload })
      .onConflictDoUpdate({
        target: siteContentTable.key,
        set: { value: payload, updatedAt: new Date() },
      });
    res.json({ ok: true });
  } catch (err) {
    req.log.error(err, "Failed to save content");
    res.status(500).json({ error: "Failed to save content" });
  }
});

export default router;

import { Router, type IRouter } from "express";
import healthRouter from "./health";
import storageRouter from "./storage";
import contentRouter from "./content";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(authRouter);
router.use(healthRouter);
router.use(storageRouter);
router.use(contentRouter);

export default router;

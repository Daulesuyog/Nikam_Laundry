import express from "express";
import {login,auth} from "../Controllers/auth.js";
import { getData, createOrder, setStatus, setRate } from '../Controllers/orders.js';
import { parseOrder } from '../Controllers/ai.js';

const router = express.Router();

router.post("/login", login);
router.use(auth);
router.get("/data", getData);
router.post("/order", createOrder);
router.patch("/order/:id/status", setStatus);
router.patch("/rate/:item", setRate);
router.post("/ai/parse", parseOrder);

export default router;
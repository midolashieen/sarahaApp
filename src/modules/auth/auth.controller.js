import { Router } from "express";
import { sucecessResponse } from "../../utils/response/success.response.js";
import * as authService from "./auth.service.js";

const router = Router();

router.get("/", (req, res) => {
  sucecessResponse({
    res,
    statusCode: 201,
    message: "hello from success Response",
  });
});

router.post("/signup", authService.signup);
router.post("/login", authService.login);

export default router;

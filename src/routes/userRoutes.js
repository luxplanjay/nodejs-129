import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { updateAvatar } from "../controllers/userController.js";
import { upload } from "../middleware/multer.js";

const router = Router();

router.patch(
  "/users/me/avatar",
  authenticate,
  upload.single("photo"),
  updateAvatar,
);

export default router;

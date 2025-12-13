
import express from "express";
import multer from "multer";
import { addFood, foodList, removeItems } from "../controllers/foodController.js";

const foodRouter = express.Router();

// ---- MULTER STORAGE ----
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

// ---- ROUTE ----

// this route add food items in database
foodRouter.post("/add", upload.single("image"), addFood);

// and this list route will be fetch/ find all the food list into the database
foodRouter.get("/list" , foodList )

// remove item route
foodRouter.post("/remove" , removeItems)


export default foodRouter;

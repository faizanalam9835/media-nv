const express = require("express")
const router = express.Router()
const controller = require("../controllers/DataBase")


router.post("/create", controller.createDb);
router.post("/check", controller.checkDb);
router.post("/migrate", controller.migrateDb)


module.exports = router
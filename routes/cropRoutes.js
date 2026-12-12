
const express = require("express");
const multer = require("multer");

const {
    cropImage,
    getImageInfo,
    resizeImage,
    compressImage
} = require("../controllers/cropController");

const router = express.Router();


// ==================================
// MULTER CONFIGURATION
// ==================================

const upload = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024
    },

    fileFilter: (req, file, cb) => {

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (allowedTypes.includes(file.mimetype)) {
            return cb(null, true);
        }

        const error = new Error(
            "Only JPG, PNG and WEBP images are allowed"
        );

        error.status = 400;

        return cb(error);
    }
});


// ==================================
// 1. SMART CROP API
// ==================================

router.post(
    "/smart",
    upload.single("image"),
    cropImage
);


// ==================================
// 2. IMAGE INFORMATION API
// ==================================

router.post(
    "/info",
    upload.single("image"),
    getImageInfo
);


// ==================================
// 3. IMAGE RESIZE API
// ==================================

router.post(
    "/resize",
    upload.single("image"),
    resizeImage
);


// ==================================
// 4. IMAGE COMPRESSION API
// ==================================

router.post(
    "/compress",
    upload.single("image"),
    compressImage
);


// ==================================
// EXPORT ROUTER
// ==================================

module.exports = router;


const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

// OUTPUT FOLDER
const outputDir = path.join(__dirname, "../outputs");

// Reusable output folder creation
const createOutputFolder = async () => {
    await fs.promises.mkdir(outputDir, {
        recursive: true
    });
};

// 1. SMART CROP API
const cropImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const width = Number(req.body.width);
        const height = Number(req.body.height);

        if (
            !Number.isInteger(width) ||
            !Number.isInteger(height) ||
            width < 1 ||
            height < 1 ||
            width > 4000 ||
            height > 4000
        ) {
            return res.status(400).json({
                success: false,
                message: "Width and height must be between 1 and 4000"
            });
        }

        await createOutputFolder();

        const filename = `cropped-${Date.now()}.webp`;
        const outputPath = path.join(outputDir, filename);

        await sharp(req.file.buffer)
            .rotate()
            .resize(width, height, {
                fit: "cover",
                position: sharp.strategy.attention
            })
            .webp({ quality: 85 })
            .toFile(outputPath);

        res.set({
            "Content-Type": "image/webp",
            "Content-Disposition": `inline; filename="${filename}"`
        });

        return res.sendFile(outputPath);

    } catch (error) {
        console.error("Crop Error:", error.message);
        next(error);
    }
};


// 2. IMAGE INFORMATION API
const getImageInfo = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const metadata = await sharp(req.file.buffer).metadata();
        const sizeKB = (req.file.size / 1024).toFixed(2);

        return res.status(200).json({
            success: true,
            message: "Image information retrieved successfully",
            image: {
                width: metadata.width,
                height: metadata.height,
                format: metadata.format,
                size: `${sizeKB} KB`
            }
        });

    } catch (error) {
        console.error("Image Info Error:", error.message);
        next(error);
    }
};


// 3. IMAGE RESIZE API
const resizeImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const width = Number(req.body.width);
        const height = Number(req.body.height);

        if (
            !Number.isInteger(width) ||
            !Number.isInteger(height) ||
            width < 1 ||
            height < 1 ||
            width > 4000 ||
            height > 4000
        ) {
            return res.status(400).json({
                success: false,
                message: "Width and height must be between 1 and 4000"
            });
        }

        await createOutputFolder();

        const filename = `resized-${Date.now()}.webp`;
        const outputPath = path.join(outputDir, filename);

        await sharp(req.file.buffer)
            .rotate()
            .resize(width, height, {
                fit: "inside",
                withoutEnlargement: true
            })
            .webp({ quality: 85 })
            .toFile(outputPath);

        res.set({
            "Content-Type": "image/webp",
            "Content-Disposition": `inline; filename="${filename}"`
        });

        return res.sendFile(outputPath);

    } catch (error) {
        console.error("Resize Error:", error.message);
        next(error);
    }
};


// 4. IMAGE COMPRESSION API
const compressImage = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const quality = Number(req.body.quality || 70);

        if (
            !Number.isInteger(quality) ||
            quality < 1 ||
            quality > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Quality must be between 1 and 100"
            });
        }

        await createOutputFolder();

        const filename = `compressed-${Date.now()}.webp`;
        const outputPath = path.join(outputDir, filename);

        await sharp(req.file.buffer)
            .rotate()
            .webp({ quality })
            .toFile(outputPath);

        res.set({
            "Content-Type": "image/webp",
            "Content-Disposition": `inline; filename="${filename}"`
        });

        return res.sendFile(outputPath);

    } catch (error) {
        console.error("Compression Error:", error.message);
        next(error);
    }
};


// 5. EXPORT ALL CONTROLLERS
module.exports = {
    cropImage,
    getImageInfo,
    resizeImage,
    compressImage
};

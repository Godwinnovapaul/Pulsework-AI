import multer from "multer";

const ErrorHandler = (error, req, res, next) => {
    console.log(error.message);

    if (error instanceof multer.MulterError) {
        const message =
            error.code === "LIMIT_UNEXPECTED_FILE"
                ? "Unexpected file field. Use 'file' as the form-data key"
                : error.message;
        return res.status(400).json({
            message,
            success: false,
        });
    }

    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID format",
            success: false,
        });
    }

    res.status(error.status || 500).json({
        message: error.message || "Something went wrong",
        success: false,
    });
};

export default ErrorHandler;

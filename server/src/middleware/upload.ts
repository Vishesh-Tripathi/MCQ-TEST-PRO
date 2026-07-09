import multer from "multer";

const ALLOWED_MIMETYPES = new Set([
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
]);

export const uploadExcel = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const looksLikeExcel = ALLOWED_MIMETYPES.has(file.mimetype) || /\.(xlsx|xls)$/i.test(file.originalname);
    if (looksLikeExcel) {
      cb(null, true);
    } else {
      cb(new Error("Only .xlsx or .xls files are allowed"));
    }
  },
});

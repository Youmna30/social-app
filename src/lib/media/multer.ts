import multer, { diskStorage, Field } from "multer";
import crypto from "crypto";
import { AppError } from "../../pkg/error/error";
import { allowedFiles } from "./file.validation";

function multerUpload(allowedTypes = allowedFiles.image) {
  return multer({
    fileFilter: function (req, file, cb) {
      if (!allowedTypes.includes(file.mimetype)) {
        return cb(new AppError("Invalid file type", 400));
      }
      cb(null, true);
    },
    storage: diskStorage({}),
  });
}

export function uploadSingleFile(
  fieldName: string,
  allowedTypes = allowedFiles.image,
) {
  return multerUpload(allowedTypes).single(fieldName);
}
export function uploadArrayFiles(fieldName: string, maxCount: number) {
  return multerUpload().array(fieldName, maxCount);
}
export function uploadFields(fields: Field[]) {
  return multerUpload().fields(fields);
}

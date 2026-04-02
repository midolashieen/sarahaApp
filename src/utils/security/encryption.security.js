import crypto from "node:crypto";
import { ENCRYPTION_SECRET} from "../../../config/config.service.js";

const iv_length = 16;

const ENCRYPTION_SECRET_KEY = ENCRYPTION_SECRET;

export const encrypt = async (text) => {
  const iv = crypto.randomBytes(iv_length);

  const cipher = crypto.createCipheriv(
    "aes-256-cbc",
    ENCRYPTION_SECRET_KEY,
    iv,
  );

  let encryptedData = cipher.update(text, "utf-8", "hex");

  encryptedData += cipher.final("hex");

  return `${iv.toString("hex")}:${encryptedData}`;
};

export const decrypt = async (encryptedData) => {
  const [ iv, encryptedText] = encryptedData.split(":");

  const binaryLike = Buffer.from(iv, "hex");
  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    ENCRYPTION_SECRET_KEY,
    binaryLike,
  );
  let decryptetData = decipher.update(encryptedText , "hex" , "utf-8")

  decryptetData += decipher.final("utf-8")

  return decryptetData
};

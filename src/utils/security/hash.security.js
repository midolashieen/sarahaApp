import { hash, compare } from "bcrypt";
import * as argon2 from "argon2";
import { SALT } from "../../../config/config.service.js";
import { hashEnums } from "../enums/hashEnums.js";

export const generateHash = async ({
  plainText,
  salt = SALT,
  alogorithm = hashEnums.bcrypt,
}) => {
  let hashResult = "";
  switch (alogorithm) {
    case hashEnums.bcrypt:
      hashResult = await hash(plainText, salt);
      break;
    case hashEnums.argon:
      hashResult = await argon2.hash(plainText);
      break;

    default:
      hashResult = await hash(plainText, salt);
      break;
  }
  return hashResult;
};

export const compareHash = async ({
  plainText,
  cipherText,
  alogorithm = hashEnums.bcrypt,
}) => {
  let match = false;

  switch (alogorithm) {
    case hashEnums.bcrypt:
      match = await compare(plainText, cipherText);
      break;

    case hashEnums.argon:
      match = await argon2.verify(cipherText, plainText);
      break;

    default:
      match = await compare(plainText, cipherText);
      break;
  }

  return match;
};

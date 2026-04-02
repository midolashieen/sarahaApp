import { SALT } from "../../../config/config.service.js";
import { create, findOne } from "../../DB/data.repository.js";
import userModel from "../../DB/models/userModel.js";
import { hashEnums } from "../../utils/enums/hashEnums.js";
import {
    badRequestException,
  conflictException,
  notFoundException,
} from "../../utils/response/error.response.js";
import { sucecessResponse } from "../../utils/response/success.response.js";
import { encrypt } from "../../utils/security/encryption.security.js";

import { compareHash, generateHash } from "../../utils/security/hash.security.js";

export const signup = async (req, res) => {
  const { firstName, lastName, email, password ,phone} = req.body;

  // check user already exist

  if (await findOne({ model: userModel, filter: { email } })) {
    throw conflictException({ message: "user is already exist " });
  }
  const passwordHash = await generateHash({plainText : password , salt :SALT ,alogorithm : hashEnums.argon})
   const encryptData = await encrypt(phone)
  const user = await create({
    model: userModel,
    data: [{ firstName, lastName, email, password:passwordHash , phone : encryptData}],
  });

  return sucecessResponse({
    res,
    statusCode:201,
    message: "user created succesfull",
    data: { user },
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await findOne({ model: userModel, filter: { email } });
  if (!user) {
    throw notFoundException({ message: "user not found" });
  }
  const matchPassword = await compareHash({plainText : password , cipherText : user.password , algorithm : hashEnums.argon})
  if(!matchPassword)
  {
    throw badRequestException({message : " the password is not correct"})
  }
  return sucecessResponse({
    res,
    statusCode: 200,
    message: " login is successful  ",
    data: { user },
  });
};

import { findById } from "../../DB/data.repository.js";
import userModel from "../../DB/models/userModel.js";
import { sucecessResponse } from "../../utils/response/success.response.js";
import { decrypt } from "../../utils/security/encryption.security.js";

export const getProfile = async (req, res) => {
  const { id } = req.params;
  const user = await findById({ model: userModel, id:id});
  if (user) {
    user.phone = await decrypt(user.phone);
  }
  return sucecessResponse({ res, statusCode: 200, data: { user } });
};

import mongoose from "mongoose";
import { genderEnums, providerEnums } from "../../utils/enums/userEnums.js";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: [3, "firstname is mandatory"],
      maxLength: 25,
    },
    lastName: {
      type: String,
      required: true,
      minLength: [3, "LastName is madantory"],
      maxLength: 25,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: function () {
        return this.provider == providerEnums.system
      },
    },
    gender: {
      type: String,
      enum : Object.values(genderEnums),
      default : genderEnums.Male
    },
    dob: {
      type: Date,
    },
    phone: String,
    role: {
      type: String,
    },
    provider: {
      type: String,
      enum : Object.values(providerEnums),
      default : providerEnums.system
    },
    confirmEmail: {
      type: String,
    },
    profilePic: String,
  },

  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
  },
);

userSchema
  .virtual("username")
  .set(function (value) {
    const { firstName, lastName } = value?.split(" ") || [];
    this.set({ firstName, lastName });
  })
  .get(function () {
    return `${this.firstName} ${this.lastName}`;
  });


  const userModel = mongoose.model("user" , userSchema);


  export default userModel
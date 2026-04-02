import { model } from "mongoose";

export const findOne = async ({
  model,
  filter = {},
  select = " ",
  options = {},
}) => {
  const doc = model
    .findOne(filter)
    .select(select || "")
    .lean(options.lean || "")
    .populate(options.populate);

  return await doc.exec();
};

export const findById = async ({ model, id, select = " ", options = {} }) => {
  const doc = model
    .findById(id)
    .select(select || "")
    .populate(options.populate)
    .lean(options.lean);

  return await doc.exec();
};

export const find = async ({
  model,
  filter = {},
  select = "",
  options = {},
}) => {
  const doc = model
    .find(filter)
    .select(select || "")
    .populate(options.populate)
    .lean(options.lean)
    .limit(options.limit)
    .skip(options.skip);

  return await doc.exec();
};

export const create = async ({
  model,
  data = [],
  options = { validateBeforSave: true },
}) => {
  const [doc] = (await model.create(data, options)) || [];
  return doc;
};

export const insertMany = async (model, data) => {
  return await model.insertMany(data);
};

export const updateOne = async (
  model,
  filter = {},
  update,
  options = { new: true, runValidator: true },
) => {
  return await model.updateOne(
    filter,
    { ...update, $inc: { __v: 1 } },
    options,
  );
};
export const findOneAndUpdate = async (
  model,
  filter = {},
  update,
  options = { new: true, runValidators: true },
) => {
  return await model.findOneAndUpdate(
    filter,
    { ...update, $inc: { __v: 1 } },
    options,
  );
};

export const findByIdAndUpdate = async (
  model,
  id,
  update,
  options = { new: true, runValidators: true },
) => {
  return await model.findByIdAndUpdate(
    id,
    { ...update, $inc: { __v: 1 } },
    options,
  );
};

export const deleteOne = async ({ model, filter = {} }) => {
  return await model.deleteOne(filter);
};
export const deleteMany = async ({ model, filter = {} }) => {
  return await model.deleteMany(filter);
};
export const findOneAndDelete = async ({ model, filter = {} }) => {
  return await model.findOneAndDelete(filter);
};

const asyncHandler = require("express-async-handler");
const ContactModel = require("../models/contact.model.js");

//@desc Get all contacts with the user who is logged in
//@route GET /api/contacts
//@access private

const getAllContacts = asyncHandler(async (req, res) => {
  const contacts = await ContactModel.find({ user_id: req.user.id });
  res.status(200).json(contacts);
});
// @desc Get contact by ID with the user who is logged in
// @route GET /api/contacts/:id
//@access Private

const getContactById = asyncHandler(async (req, res) => {
  const contact = await ContactModel.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }
  res
    .status(200)
    .json({ message: `Get the contact ${req.params.id}`, contact });
});

//@desc Create a new contact with the user who is logged in
//@route POST /api/contacts
//@access private

const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("all fields are mandatory");
  }
  const contact = await ContactModel.create({
    name, //Search why we used this syntax , it has some meaning with ES6
    email,
    phone,
    user_id : req.user.id, //req.user.id is the id of the user who is logged in
  });
  res.status(201).json({ message: `New contact created`, contact });
});

//@desc Update a contact with the user who is logged in
//@route PUT /api/contacts/:id
//@access private

const updateContact = asyncHandler(async (req, res) => {
  const contact = await ContactModel.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }
  if (contact.user_id.toString() !== req.user.id) {
    res.status(403);
    throw new Error("User don't have permission to update this contact");
  }
  const updatedContact = await ContactModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.status(200).json({ message: `Update contact for ${req.params.id}` , updatedContact });
});
//@desc Delete a contact with the user who is logged in
//@route DELETE /api/contacts/:id
//@access Public

const deleteContact = asyncHandler( async (req, res) => {
    const contact = await ContactModel.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }
  if (contact.user_id.toString() !== req.user.id) {
    res.status(403);
    throw new Error("User don't have permission to update this contact");
  }
  const DeletedContact = await ContactModel.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: `delete contact for ${req.params.id}`, DeletedContact });
});

module.exports = {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
};

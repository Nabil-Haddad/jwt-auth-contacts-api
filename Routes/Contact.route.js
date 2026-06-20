const express = require("express");
const router = express.Router();
const {
  getAllContacts,
  getContactById,
  createContact,
  updateContact,
  deleteContact,
} = require("../Controllers/Contact.controller.js");

const validateToken = require("../middlewares/validateTokenHandler.js");

router.use(validateToken); // Middleware to validate token
//route for showing all contacts and creating a new contact
router.route("/").get(getAllContacts).post(createContact);

//route for showing One specific contacts and Updating a contact and deleting a contact
router
  .route("/:id")
  .get(getContactById)
  .put(updateContact)
  .delete(deleteContact);

module.exports = router;

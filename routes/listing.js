const express = require("express");
const router  = express.Router();
const wrapAsync = require("../utills/wrapAsync.js");
const Listing = require("../models/listing");
const {isLoggedIn ,isOwner , validateListing} = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({storage })

router
.route("/")
.get( wrapAsync(listingController.index)) // Index Route
.post( isLoggedIn, upload.single('listing[image]'), validateListing ,
  wrapAsync(listingController.createListing));  // create Route
 

  // New route
    router.get("/new" ,isLoggedIn, listingController.renderNewForm); 
 

  router
  .route("/:id")
  .get( 
    wrapAsync(listingController.showListing))  // show Route
  .put( isLoggedIn,isOwner,  upload.single('listing[image]'),validateListing ,  // Update Route
     wrapAsync(listingController.updateListing))
  .delete( isLoggedIn ,isOwner,
     wrapAsync(listingController.deleteListing));    // Delete Route
 
   
      // Edit Route
       router.get("/:id/edit" ,isLoggedIn,isOwner,wrapAsync(listingController.EditForm));

  module.exports = router;
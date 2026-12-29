const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req,res) => {
    const { category, search } = req.query;
    let filter = {};
    if (category) {
        filter.category = category;
    }
    if (search && search.trim() !== "") {
        const regex = new RegExp(search.trim(), "i");
        filter.$or = [
        { title: regex },
        { location: regex },
        { country: regex },
        { category: regex },
        ];
    }

    const allListings = await Listing.find(filter);
    res.render("listings/index.ejs",{allListings, category, search});
};

module.exports.renderNewForm = (req,res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate({ path:"reviews", populate: { path: "author", },}).populate("owner");
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
};

module.exports.createListing = async (req,res) => {
    let response = await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 1
    })
    .send()

    if (!response.body.features || response.body.features.length === 0) {
        req.flash("error", "Location not found. Please enter a valid city or place.");
        return res.redirect("/listings/new");
    }
    
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.geometry = response.body.features[0].geometry;

    if (req.file){
        newListing.image = {
             url: req.file.path, 
             filename: req.file.filename
            };
    }
    let savedListing = await newListing.save();
    req.flash("success", "New Listing created!");
    res.redirect("/listings");
};

module.exports.renderEditForm = async (req,res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
    res.render("listings/edit.ejs",{listing, originalImageUrl});
};

module.exports.updateListing = async (req,res) => {
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if(req.body.listing.location) {
        let response = await geocodingClient
        .forwardGeocode({
            query: `${req.body.listing.location}`,
            limit:1,
        })
        .send();
        if (response.body.features && response.body.features.length > 0) {
            listing.geometry = response.body.features[0].geometry;
        }
    }

    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        
    }
    await listing.save();
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`); 
};

module.exports.destroyListing = async (req,res) =>{
        let {id} = req.params;
        let deleteListing = await Listing.findByIdAndDelete(id);
        console.log("deleted",deleteListing);
        req.flash("success", "Listing Deleted!");
        res.redirect("/listings");
};


const {v2} = require('cloudinary');
require('dotenv').config();

v2.config({
    cloudinary_url: process.env.CLOUDINARY_URL
});


module.exports = {v2};
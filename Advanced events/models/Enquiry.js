const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({

    name: {

        type: String,

        required: true,

        trim: true

    },

    email: {

        type: String,

        required: true,

        lowercase: true,

        trim: true

    },

    phone: {

        type: String,

        trim: true,

        default: ''

    },

    subject: {

        type: String,

        required: true,

        trim: true

    },

    category: {

        type: String,

        enum: [

            'General',
            'Booking',
            'Technical',
            'Partnership',
            'Complaint',
            'Other'

        ],

        default: 'General'

    },

    message: {

        type: String,

        required: true,

        minlength: 10,

        maxlength: 1000,

        trim: true

    },

    status: {

        type: String,

        enum: [

            'Pending',
            'In Progress',
            'Resolved'

        ],

        default: 'Pending'

    },

    user: {

        type: mongoose.Schema.Types.ObjectId,

        ref: 'User',

        default: null

    },

    adminReply: {

        type: String,

        default: ''

    },

    repliedAt: {

        type: Date,

        default: null

    },

    createdAt: {

        type: Date,

        default: Date.now

    }

});

// ======================================
// EXPORT MODEL
// ======================================

module.exports = mongoose.model(
    'Enquiry',
    enquirySchema
);
const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({

    user: {

        type: mongoose.Schema.Types.ObjectId,

        ref: 'User',

        required: true

    },

    event: {

        type: mongoose.Schema.Types.ObjectId,

        ref: 'Event',

        required: true

    },

    ticketsBooked: {

        type: Number,

        required: true,

        min: 1,

        default: 1

    },

    totalPrice: {

        type: Number,

        required: true,

        min: 0

    },

    bookingStatus: {

        type: String,

        enum: [

            'Upcoming',
            'Completed',
            'Cancelled'

        ],

        default: 'Upcoming'

    },

    paymentStatus: {

        type: String,

        enum: [

            'Pending',
            'Paid',
            'Refunded'

        ],

        default: 'Pending'

    },

    bookingReference: {

        type: String,

        unique: true

    },

    attendeeName: {

        type: String,

        required: true,

        trim: true

    },

    attendeeEmail: {

        type: String,

        required: true,

        lowercase: true,

        trim: true

    },

    specialRequests: {

        type: String,

        maxlength: 500,

        default: ''

    },

    bookedAt: {

        type: Date,

        default: Date.now

    }

});

// ======================================
// GENERATE BOOKING REFERENCE
// ======================================

bookingSchema.pre(
    'save',
    function(next){

        if(!this.bookingReference){

            this.bookingReference =

                'AE-' +

                Math.random()
                    .toString(36)
                    .substring(2,8)
                    .toUpperCase();

        }

        next();

    }
);

// ======================================
// EXPORT MODEL
// ======================================

module.exports = mongoose.model(
    'Booking',
    bookingSchema
);
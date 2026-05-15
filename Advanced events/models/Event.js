const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({

    title: {

        type: String,

        required: true,

        trim: true

    },

    description: {

        type: String,

        required: true,

        trim: true

    },

    category: {

        type: String,

        required: true,

        enum: [

            'Music',
            'Conference',
            'Workshop',
            'Sports',
            'Business',
            'Festival',
            'Technology',
            'Education'

        ]

    },

    location: {

        type: String,

        required: true,

        trim: true

    },

    date: {

        type: Date,

        required: true

    },

    time: {

        type: String,

        required: true

    },

    image: {

        type: String,

        default:
            'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600'

    },

    price: {

        type: Number,

        required: true,

        min: 0

    },
minTickets: {

    type: Number,

    default: 1

},

maxTickets: {

    type: Number,

    default: 5

},
    capacity: {

        type: Number,

        required: true,

        min: 1

    },

    bookedCount: {

        type: Number,

        default: 0

    },

    availableTickets: {

        type: Number,

        default: function(){

            return this.capacity;

        }

    },

    organizer: {

        type: mongoose.Schema.Types.ObjectId,

        ref: 'User'

    },

    isActive: {

        type: Boolean,

        default: true

    },

    createdAt: {

        type: Date,

        default: Date.now

    }

});

// ======================================
// VIRTUAL FIELD
// ======================================

eventSchema.virtual('isSoldOut')
.get(function(){

    return this.bookedCount >= this.capacity;

});

// ======================================
// PRE SAVE MIDDLEWARE
// ======================================

eventSchema.pre(
    'save',
    function(next){

        this.availableTickets =
            this.capacity - this.bookedCount;

        next();

    }
);



// ======================================
// EXPORT MODEL
// ======================================

module.exports = mongoose.model(
    'Event',
    eventSchema
);


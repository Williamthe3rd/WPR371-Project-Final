const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const session = require('express-session');
const MongoStore = require('connect-mongo');

const User = require('./models/User');
const Event = require('./models/Event');
const Booking = require('./models/Booking');
const Enquiry = require('./models/Enquiry');

const app = express();

const PORT = 5000;

// ======================================
// MIDDLEWARE
// ======================================

function isAdmin(req, res, next){

    if(
        req.session.user &&
        req.session.user.role === 'admin'
    ){

        next();

    }
    else{

        res.redirect('/login');

    }

} 

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(
    express.static(
        path.join(__dirname, 'public')
    )
);

// ======================================
// SESSIONS
// ======================================

app.use(session({

    secret: 'advancedEventsSecret',

    resave: false,

    saveUninitialized: false,

    store: MongoStore.create({

        mongoUrl:
            'mongodb://127.0.0.1:27017/advanced-events'

    }),

    cookie: {

        maxAge:
            1000 * 60 * 60 * 24

    }

}));
// ======================================
// VIEW ENGINE
// ======================================

app.set('view engine', 'ejs');

app.set(
    'views',
    path.join(__dirname, 'Views')
);

// ======================================
// DATABASE CONNECTION
// ======================================

mongoose.connect(
    'mongodb://127.0.0.1:27017/advanced-events'
)
.then(() => {

    console.log('MongoDB Connected');

    createDefaultUsers();

})
.catch((err) => {

    console.log(err);

});

// ======================================
// ADMIN PANEL
// ======================================

app.get(
    '/admin',
    isAdmin,
    async (req, res) => {

        try{

            const events =
                await Event.find()
                .sort({ createdAt: -1 });

            res.render(
                'admin',
                {

                    user:
                        req.session.user,

                    events

                }
            );

        }
        catch(err){

            console.log(err);

            res.send(
                'Admin page error'
            );

        }

    }
);

// ======================================
// ADMIN ENQUIRIES
// ======================================

app.get(
    '/admin/enquiries',
    isAdmin,
    async (req, res) => {

        try{

            const enquiries =
                await Enquiry.find()
                .sort({ createdAt: -1 });

            res.render(
                'admin-enquiries',
                {

                    user:
                        req.session.user,

                    enquiries

                }
            );

        }
        catch(err){

            console.log(err);

            res.send(
                'Enquiries page error'
            );

        }

    }
);


/*======================================
// CREATE EVENT
// ======================================

app.post(
    '/admin/events/create',
    isAdmin,
    async (req, res) => {

        try{

            const newEvent =
                new Event({

                    title:
                        req.body.title,

                    category:
                        req.body.category,

                    location:
                        req.body.location,

                    date:
                        req.body.date,

                    time:
                        req.body.time,

                    image:
                        req.body.image,

                    price:
                        req.body.price,

                    capacity:
                        req.body.capacity,

                    description:
                        req.body.description

                });

            await newEvent.save();

            res.redirect('/admin');

        }
        catch(err){

            console.log(err);

        }

    }
);
*/

// ======================================
// UPDATE EVENT
// ======================================



app.post(
    '/admin/events/update/:id',
    isAdmin,
    async (req, res) => {

        try{

            await Event.findByIdAndUpdate(

                req.params.id,

                {

                    title:
                        req.body.title,

                    category:
                        req.body.category,

                    location:
                        req.body.location,

                    date:
                        req.body.date,

                    time:
                        req.body.time,

                    image:
                        req.body.image,

                    price:
                        req.body.price,

                    capacity:
                        req.body.capacity,

                    description:
                        req.body.description

                }

            );

            res.redirect('/admin');

        }
        catch(err){

            console.log(err);

        }

    }
);

// ======================================
// DELETE EVENT
// ======================================

app.post(
    '/admin/events/delete/:id',
    isAdmin,
    async (req, res) => {

        try{

            await Event.findByIdAndDelete(
                req.params.id
            );

            res.redirect('/admin');

        }
        catch(err){

            console.log(err);

        }

    }
);
// ======================================
// UPDATE ENQUIRY
// ======================================

app.post(
    '/admin/enquiries/update/:id',
    isAdmin,
    async (req, res) => {

        try{

            await Enquiry.findByIdAndUpdate(

                req.params.id,

                {

                    status:
                        req.body.status,

                    adminReply:
                        req.body.adminReply

                }

            );

            res.redirect(
                '/admin/enquiries'
            );

        }
        catch(err){

            console.log(err);

        }

    }
);

// ======================================
// CREATE BUILT-IN USERS
// ======================================

async function createDefaultUsers(){

    try{

        const adminExists =
            await User.findOne({

                email: 'admin@events.com'

            });

        if(!adminExists){

            const hashedPassword =
                await bcrypt.hash(
                    'Admin123',
                    10
                );

            const admin =
                new User({

                    name: 'System Admin',

                    email: 'admin@events.com',

                    password: hashedPassword,

                    role: 'admin'

                });

            await admin.save();

            console.log(
                'Default admin created'
            );

        }

        const userExists =
            await User.findOne({

                email: 'user@events.com'

            });

        if(!userExists){

            const hashedPassword =
                await bcrypt.hash(
                    'User123',
                    10
                );

            const user =
                new User({

                    name: 'Demo User',

                    email: 'user@events.com',

                    password: hashedPassword,

                    role: 'user'

                });

            await user.save();

            console.log(
                'Default user created'
            );

        }

    }
    catch(err){

        console.log(err);

    }

}

// ======================================
// HOME PAGE
// ======================================

app.get('/', async (req, res) => {

    try{

        const events =
            await Event.find({

                isActive: true

            });

        res.render('index', {

            user:
                req.session.user || null,

            events,

            activeCategory: null,

            searchQuery: ''

        });

    }
    catch(err){

        console.log(err);

    }

});

// ======================================
// CONTACT PAGE
// ======================================

app.get('/contact', (req, res) => {

    res.render('contact', {

        user:
            req.session.user || null,

        success: null,

        error: null

    });

});

// ======================================
// LOGIN PAGE
// ======================================

app.get('/login', (req, res) => {

    res.render('auth', {

        success: null,

        error: null

    });

});

// ======================================
// REGISTER PAGE
// ======================================

app.get('/register', (req, res) => {

    res.render('auth', {

        success: null,

        error: null

    });

});

// ======================================
// DASHBOARD + ANALYTICS
// ======================================

app.get('/dashboard', async (req, res) => {

    try{

        if(!req.session.user){

            return res.redirect('/login');

        }

        const userBookings =
            await Booking.find({

                user:
                   req.session.user._id

            })
            .populate('event');

        const totalBookings =
            userBookings.length;

        const upcomingCount =
            userBookings.filter(b => {

                return b.bookingStatus ===
                    'Upcoming';

            }).length;

        const pastCount =
            userBookings.filter(b => {

                return b.bookingStatus ===
                    'Completed';

            }).length;

        let adminAnalytics = null;

        if(req.session.user.role === 'admin'){

            const totalEvents =
                await Event.countDocuments();

            const totalUsers =
                await User.countDocuments({

                    role: 'user'

                });

            const totalEnquiries =
                await Enquiry.countDocuments();

            const totalBookingsCount =
                await Booking.countDocuments();

            adminAnalytics = {

                totalEvents,

                totalUsers,

                totalEnquiries,

                totalBookings:
                    totalBookingsCount

            };

        }

        res.render('dashboard', {

            user:
                req.session.user,

            bookings:
                userBookings,

            totalBookings,

            upcomingCount,

            pastCount,

            adminAnalytics

        });

    }
    catch(err){

        console.log(err);

    }

});

// ======================================
// LOGOUT
// ======================================

app.get('/logout', (req, res) => {

    req.session.destroy(() => {

        res.redirect('/');

    });

});

// ======================================
// SEARCH EVENTS
// ======================================

app.get('/events/search', async (req, res) => {

    try{

        const query =
            req.query.q || '';

        const events =
            await Event.find({

                $or: [

                    {

                        title: {

                            $regex: query,

                            $options: 'i'

                        }

                    },

                    {

                        category: {

                            $regex: query,

                            $options: 'i'

                        }

                    }

                ]

            });

        res.render('index', {

            user:
                req.session.user || null,

            events,

            activeCategory: null,

            searchQuery: query

        });

    }
    catch(err){

        console.log(err);

    }

});

// ======================================
// SINGLE EVENT PAGE
// ======================================

app.get('/events/:id', async (req, res) => {

    try{

        const event =
            await Event.findById(
                req.params.id
            );

        if(!event){

            return res.send(
                'Event not found'
            );

        }

        res.render('event-details', {

            user:
                req.session.user || null,

            event,

            request: req

        });

    }
    catch(err){

        console.log(err);

    }

});


// ======================================
// BOOK EVENT
// ======================================

app.post(
    '/book/:id',
    async (req, res) => {

        try{

            // =========================
            // USER MUST BE LOGGED IN
            // =========================

            if(!req.session.user){

                return res.redirect(
                    '/login'
                );

            }

            // =========================
            // ADMINS CANNOT BOOK
            // =========================

            if(
                req.session.user.role ===
                'admin'
            ){

                return res.redirect(
                    `/events/${req.params.id}?error=admin`
                );

            }

            // =========================
            // FIND EVENT
            // =========================

            const event =
                await Event.findById(
                    req.params.id
                );

            if(!event){

                return res.send(
                    'Event not found'
                );

            }

            // =========================
            // FIND USER
            // =========================

            const user =
                await User.findById(
                    req.session.user._id
                );

            // =========================
            // TICKETS REQUESTED
            // =========================
console.log(req.body);
console.log(req.body.ticketsBooked);

         const ticketsRequested =
    parseInt(
        req.body.ticketsBooked || 1
    );
            
            // =========================
            // MINIMUM LIMIT
            // =========================

            if(

    isNaN(ticketsRequested) ||
    ticketsRequested < 1

){

                return res.send(

                    `Minimum booking is ${event.minTickets || 1} tickets`

                );

            }

            // =========================
            // MAXIMUM LIMIT
            // =========================

            if(

                ticketsRequested >
                (event.maxTickets || 10)

            ){

                return res.send(

                    `Maximum booking is ${event.maxTickets || 10} tickets`

                );

            }

            // =========================
            // CAPACITY CHECK
            // =========================

            if(

                ((event.bookedCount || 0)
                + ticketsRequested)

                >

                event.capacity

            ){

                return res.send(
                    'Not enough tickets available'
                );

            }

            // =========================
            // CREATE BOOKING
            // =========================

            const booking =
                new Booking({

                    user:
                        user._id,

                    event:
                        event._id,

                    attendeeName:
                        user.name,

                    attendeeEmail:
                        user.email,

                    ticketsBooked:
                        ticketsRequested,

                    totalPrice:
                        ticketsRequested *
                        event.price,

                    bookingStatus:
                        'Upcoming'

                });

            // =========================
            // SAVE BOOKING
            // =========================

            await booking.save();

            // =========================
            // UPDATE EVENT BOOKINGS
            // =========================

            event.bookedCount =
                (event.bookedCount || 0)
                + ticketsRequested;

            await event.save();

            // =========================
            // SUCCESS
            // =========================

            return res.redirect(
                '/dashboard'
            );

        }
        catch(err){

            console.log(err);

            return res.send(
                err.message
            );

        }

    }
);


// ======================================
// CANCEL BOOKING
// ======================================

app.post(
    '/bookings/:id/cancel',
    async (req, res) => {

        try{

            if(!req.session.user){

                return res.redirect(
                    '/login'
                );

            }

            const booking =
                await Booking.findById(
                    req.params.id
                );

            if(!booking){

                return res.send(
                    'Booking not found'
                );

            }

            const event =
                await Event.findById(
                    booking.event
                );

            if(event){

                event.bookedCount =
                    Math.max(
                        0,
                        (event.bookedCount || 0)
                        - booking.ticketsBooked
                    );

                await event.save();

            }

            await Booking.findByIdAndDelete(
                req.params.id
            );

            res.redirect(
                '/dashboard'
            );

        }
        catch(err){

            console.log(err);

            res.send(
                'Cancel booking error'
            );

        }

    }
);
// ======================================
// CREATE EVENT
// ======================================

app.post('/admin/events/create', async (req, res) => {

    try{

        if(

            !req.session.user ||

            req.session.user.role !== 'admin'

        ){

            return res.send(
                'Access denied'
            );

        }

        const event =
            new Event({

                title:
                    req.body.title,

                description:
                    req.body.description,

                category:
                    req.body.category,

                location:
                    req.body.location,

                date:
                    req.body.date,

                time:
                    req.body.time,

                image:
                    req.body.image,

                price:
                    req.body.price,
                minTickets:
                    req.body.minTickets,

                maxTickets:
                    req.body.maxTickets,

                capacity:
                    req.body.capacity,

                organizer:
    req.session.user._id
                    

            });

        await event.save();

        res.redirect('/dashboard');

    }
    catch(err){

        console.log(err);

    }

});

// ======================================
// UPDATE EVENT
// ======================================

app.post('/admin/events/update/:id', async (req, res) => {

    try{

        if(

            !req.session.user ||

            req.session.user.role !== 'admin'

        ){

            return res.send(
                'Access denied'
            );

        }

        await Event.findByIdAndUpdate(

            req.params.id,

            {

                title:
                    req.body.title,

                description:
                    req.body.description,

                category:
                    req.body.category,

                location:
                    req.body.location,

                date:
                    req.body.date,

                time:
                    req.body.time,

                image:
                    req.body.image,

                price:
                    req.body.price,

                capacity:
                    req.body.capacity,

                minTickets:
                    req.body.minTickets,

                maxTickets:
                    req.body.maxTickets

            }

        );

        res.redirect('/dashboard');

    }
    catch(err){

        console.log(err);

    }

});

// ======================================
// DELETE EVENT
// ======================================

app.post('/admin/events/delete/:id', async (req, res) => {

    try{

        if(

            !req.session.user ||

            req.session.user.role !== 'admin'

        ){

            return res.send(
                'Access denied'
            );

        }

        await Event.findByIdAndDelete(
            req.params.id
        );

        res.redirect('/dashboard');

    }
    catch(err){

        console.log(err);

    }

});

// ======================================
// LOGIN
// ======================================

// ======================================
// LOGIN
// ======================================

app.post(
    '/login',
    async (req, res) => {

        try{

            const {

                email,
                password,
                role

            } = req.body;

            const user =
                await User.findOne({

                    email

                });

            // =========================
            // USER NOT FOUND
            // =========================

            if(!user){

                return res.render(
                    'auth',
                    {

                        error:
                            'Account not found',

                        success: null

                    }
                );

            }

            // =========================
            // PASSWORD CHECK
            // =========================

            const passwordMatch =
                await bcrypt.compare(

                    password,
                    user.password

                );

            if(!passwordMatch){

                return res.render(
                    'auth',
                    {

                        error:
                            'Incorrect password',

                        success: null

                    }
                );

            }

            // =========================
            // ROLE VALIDATION
            // =========================

            if(

                role === 'admin' &&
                user.role !== 'admin'

            ){

                return res.render(
                    'auth',
                    {

                        error:
                            'This login is for admins only',

                        success: null

                    }
                );

            }

            if(

                role === 'user' &&
                user.role !== 'user'

            ){

                return res.render(
                    'auth',
                    {

                        error:
                            'This login is for users only',

                        success: null

                    }
                );

            }

            // =========================
            // CREATE SESSION
            // =========================

            req.session.user = {

                _id:
                    user._id,

                name:
                    user.name,

                email:
                    user.email,

                role:
                    user.role

            };

            res.redirect(
                '/dashboard'
            );

        }
        catch(err){

            console.log(err);

        }

    }
);

// ======================================
// REGISTER
// ======================================

app.post('/register', async (req, res) => {

    try{

        const {

            name,
            email,
            password,
            role

        } = req.body;

        // =========================
        // EMPTY FIELDS
        // =========================

        if(

            !name ||
            !email ||
            !password

        ){

            return res.render('auth', {

                success: null,

                error:
                    'Please fill in all fields'

            });

        }

        // =========================
        // PASSWORD LENGTH
        // =========================

        if(password.length < 8){

            return res.render('auth', {

                success: null,

                error:
                    'Password must be at least 8 characters'

            });

        }

        // =========================
        // PASSWORD STRENGTH
        // =========================

        const strongPassword =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

        if(!strongPassword.test(password)){

            return res.render('auth', {

                success: null,

                error:
                    'Password must contain uppercase, lowercase and a number'

            });

        }

        // =========================
        // DUPLICATE EMAIL CHECK
        // =========================

        const existingUser =
            await User.findOne({

                email:
                    email.toLowerCase()

            });

        if(existingUser){

            return res.render('auth', {

                success: null,

                error:
                    'User already exists'

            });

        }

        // =========================
        // LIMIT ADMIN ACCOUNTS
        // =========================

        if(role === 'admin'){

            const adminCount =
                await User.countDocuments({

                    role: 'admin'

                });

            if(adminCount >= 6){

                return res.render('auth', {

                    success: null,

                    error:
                        'Maximum admin accounts reached'

                });

            }

        }

        // =========================
        // HASH PASSWORD
        // =========================

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        // =========================
        // CREATE USER
        // =========================

        const newUser =
            new User({

                name,

                email:
                    email.toLowerCase(),

                password:
                    hashedPassword,

                role:
                    role || 'user'

            });

        await newUser.save();

        // =========================
        // SUCCESS
        // =========================

        res.render('auth', {

            success:
                'Registration successful. Please login.',

            error: null

        });

    }
    catch(err){

        console.log(err);

    }

});
// ======================================
// CREATE ADMIN
// ======================================

app.post(
    '/admin/create-admin',
    isAdmin,
    async (req, res) => {

        try{

            const {

                name,
                email,
                password

            } = req.body;

            // =========================
            // CHECK EXISTING EMAIL
            // =========================

            const existingAdmin =
                await User.findOne({

                    email:
                        email.toLowerCase()

                });

            if(existingAdmin){

                return res.send(
                    'Admin already exists'
                );

            }

            // =========================
            // LIMIT ADMINS
            // =========================

            const adminCount =
                await User.countDocuments({

                    role: 'admin'

                });

            if(adminCount >= 6){

                return res.send(
                    'Maximum admin accounts reached'
                );

            }

            // =========================
            // HASH PASSWORD
            // =========================

            const hashedPassword =
                await bcrypt.hash(
                    password,
                    10
                );

            // =========================
            // CREATE ADMIN
            // =========================

            const admin =
                new User({

                    name,

                    email:
                        email.toLowerCase(),

                    password:
                        hashedPassword,

                    role: 'admin'

                });

            await admin.save();

            res.redirect('/admin');

        }
        catch(err){

            console.log(err);

        }

    }
);
// ======================================
// CONTACT FORM
// ======================================

app.post('/contact', async (req, res) => {

    try{

        const {

            name,
            email,
            phone,
            subject,
            category,
            message

        } = req.body;

        if(

            !name ||
            !email ||
            !subject ||
            !message

        ){

            return res.render('contact', {

                user:
                    req.session.user || null,

                success: null,

                error:
                    'Please fill in all required fields'

            });

        }

        const enquiry =
            new Enquiry({

                name,

                email,

                phone,

                subject,

                category,

                message,

               user:
    req.session.user
    ? req.session.user._id
    : null

            });

        await enquiry.save();

        res.render('contact', {

            user:
                req.session.user || null,

            success:
                'Enquiry submitted successfully',

            error: null

        });

    }
    catch(err){

        console.log(err);

    }

});

// ======================================
// START SERVER
// ======================================

app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});
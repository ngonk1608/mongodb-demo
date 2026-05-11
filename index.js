const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mongo-demo')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));



const userSchema = new mongoose.Schema({
    name: { type: String, required: [true, 'Name is required']
        ,minlength: [3, 'Name must be at least 3 characters long'],
        maxLenngth: [50, 'Name must be less than 50 characters long'],
     },
    email: { type: String, unique: [true, 'Email is already used'], required: [true, 'Email is required'] },
    phone: { type: Number },
    password: { type: String, required: [true, 'Password is required'] },
    hobbies: { type: [String], validate: {
        validator: (v) => {
            return typeof v === 'array' && v.length > 1;
        },
        message: 'Hobbies must be more than one'
    } },
    isVerified: { type: Boolean, default: false },
    age: { type: Number, min: 0 },
    role: { type: String, enum: ['admin', 'user'], default: 'user' },
});

const User = mongoose.model('User', userSchema);

async function createUser() {
    try {
        const newUser = new User({
            name: 'Harley',
            email: 'harley1@example.com',
            phone: 1234567809,
            password: '123456789',
            hobbies: ['coding'],
            age: 25
        })

        const storedData = await newUser.save();

        console.log('storedData :>> ', storedData);
    } catch (error) {
        console.error('Error creating user:', error.message);
    }

}

createUser();

async function getUsers() {
    // const users = await User.find().select(
    //     '-password -isVerified'
    // ).sort({ name: -1});
    // const users = await User.find({age: { $nin: [25, 30, 18, 20] }});
    // const users = await User.find({ $and: [{ age: 30}, { name: 'Harley' }] });
    // const users = await User.find({ $nor: [{ age: 30}, { name: 'Harley' }] });
    // const users = await User.find({age: {$not: { $eq: 30}}});
    // const users = await User.find({name: /*H/});
    // const users = await User.find({ email: /example\.com$/i });
    // const users = await User.find({ email: /harley/i });
    // const users = await User.estimatedDocumentCount();
    const currentPage = 1;
    const perPageData = 4;
    const users = await User.find().skip((currentPage - 1) * perPageData).limit(perPageData);
    console.log('Users :>> ', users);
}

// getUsers();

async function updateUser() {
    const result = await User.updateMany(
        { age: 20 },
        { $set: { email: 'harleymail@gmail.com' } },
    );

    console.log('result :>> ', result);
}

// updateUser();

async function deleteUser() {
    const result = await User.findByIdAndDelete('69fa86998c5b482344882cda');
    console.log('result :>> ', result);
}
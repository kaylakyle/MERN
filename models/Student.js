const mongoose = require('mongoose');

// define scheme rules to follow to create collection AKA table in the database
const studentSchema = new mongoose.Schema({
    name: { type : String, required: true },
    age: { type : Number, required: true},
    email: { type :String, unique: true, required: true},
}, {timestamp: true});

// create the model reprent the collections aka tables
// const Student = mongoose.model('Student', studentSchema)

// module.export = Student;

module.exports = mongoose.model('Student', studentSchema);

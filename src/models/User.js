const mongoose = require(`mongoose`);
const bcrypt = require(`bcrypt`);
const Enums = require(`../utils/extra/enums`);
const { STUDENT,PARENT,ADMIN,DRIVER } = Enums;

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true,
        select: true
    },

    role: {
        type: String,
        enum: [ADMIN,STUDENT,PARENT,DRIVER],
        default: STUDENT
    },

    phone: {
        type: String,
        required: true,
        unique: true
    },
},{timestamps: true}
);

userSchema.pre(`save`, async function (next) {
    if(!this.isModified(`password`)) return;

    this.password = await bcrypt.hash(this.password,10);
    next();
});

module.exports = mongoose.model("User",userSchema);
const mongoose = require(`mongoose`);
const Enums = require("../utils/extra/enums");
const { BUS,CAR,CAB } = Enums;

const vehicleSchema = new mongoose.Schema({
    number:{
        type: String,
        required:true,
        unique: true,
        trim: true
    },

    type:{
        type: String,
        enums: [BUS,CAR,CAB],
        default: BUS
    },

    capacity:{
        type: Number,
        required: true
    },

    isActive:{
        type: Boolean,
        default: true
    },

    createdBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    }
},{timestamps:true});

module.exports = mongoose.model("Vehicle",vehicleSchema);
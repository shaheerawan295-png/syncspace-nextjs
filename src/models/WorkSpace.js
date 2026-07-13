import mongoose from "mongoose";
const WorkSpaceSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true,"WorkSpace is required"],
    },
    slug : {
        type : String,
        required : [true,"Slug is required"],
        unique : true,
        lowercase : true,
    },
    createdBy : {
        type: mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },
},
{timestamps : true},
);
const WorkSpace = mongoose.models.WorkSpace || mongoose.model("WorkSpace",WorkSpaceSchema);
export default WorkSpace;
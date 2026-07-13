import mongoose from "mongoose";
const MemberSchema = new mongoose.Schema(
    {
        workSpaceId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "WorkSpace",
            required : true,
        },
        userId : {
            type:mongoose.Schema.Types.ObjectId,
            ref : "User",
            required:true,
        },
        role:{
            type:String,
            enum : ["ADMIN","MEMBER","VIEWER"],
            default : "MEMBER",
            required : true,
        },
        invitedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {timestamps : true}
);
MemberSchema.index({workSpaceId : 1,userId: 1},{unique:true});
const Member = mongoose.models.Member || mongoose.model("Member",MemberSchema);
export default Member;

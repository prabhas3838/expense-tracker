const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");   // ✅ fixed spelling

const userschema = new mongoose.Schema(
  {
    fullname: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    profileimageurl: { type: String, default: null },
  },
  { timestamps: true }
);

userschema.pre("save", async function () {
    if (!this.isModified("password")) return;
  
    this.password = await bcrypt.hash(this.password, 10);
  });
  

userschema.methods.comparepassword = async function (candidatepassword) {
  return await bcrypt.compare(candidatepassword, this.password);
};

module.exports = mongoose.model("User", userschema);  // ✅ fixed spelling

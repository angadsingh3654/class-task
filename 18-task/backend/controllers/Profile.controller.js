const User = require("../models/User.model")

exports.getProfile = async (req,res)=>{

  const user = await User.findById(req.user.id).select("-password")

  res.json(user)

}
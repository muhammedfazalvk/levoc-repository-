import jwt from "jsonwebtoken";
export const signToken = u => jwt.sign({id:u.id,email:u.email,role:u.role,name:u.name},process.env.JWT_SECRET,{expiresIn:"12h"});
export function auth(req,res,next){const t=(req.headers.authorization||"").replace(/^Bearer\s+/i,"");if(!t)return res.status(401).json({error:"Login required"});try{req.user=jwt.verify(t,process.env.JWT_SECRET);next()}catch{return res.status(401).json({error:"Invalid or expired token"})}}
export function adminOnly(req,res,next){if(req.user?.role!=="admin")return res.status(403).json({error:"Admin access required"});next()}

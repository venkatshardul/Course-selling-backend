import {Router} from "express";
import {signup,signin} from "../controller/auth.controller.js"
const authrouter=Router();

authrouter.post('/signup', signup);
authrouter.post('/signin', signin);


export default authrouter;
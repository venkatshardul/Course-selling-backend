import {Router} from "express";
import {course1,course2} from "../controller/course.contrller";
const CourseRoute=Router();

CourseRoute.get("/course1",course1);
CourseRoute.get("/course2",course2);


export default CourseRoute;
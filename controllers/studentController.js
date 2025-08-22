import Student from "../models/student.js";
import user from "../models/user.js";

    
    export function getStudents(req,res){
        //read and get all the students information from the mongoDB database 
        Student.find().then(
            (students)=> {
                res.json(
                      students
                )
            }
        ).catch()

    }

    export function createStudent(req,res){

        if (req.user == null){
            res.status(401).json({
                message: "please login and try again"
            })
            return
        }

        if (req,user.role != "admin"){
            res.status(403).json({
                message:"You must be an admin to createa student"
            })
            return
        }

            const student = new Student(
                {
                    name : req.body.name,
                    age : req.body.age,
                    city : req.body.city
                }
            )
    
            student.save().then(
                ()=> {
                    res.json(
                        {
                            message : "Student created successfully"
                        }
                    )
                }
            ).catch(
                ()=> {
                    res.json(
                        {
                            message : "Failed to create student"
                        }
                    )
                }
            )
    
        }
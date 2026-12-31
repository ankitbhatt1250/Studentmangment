const express=require("express")
const app=express()
app.set("view engine","ejs")
app.get("/",(req,res)=>{
res.render("home")
})
app.get("/about",(req,res)=>{
res.render("about")
})
app.get("/dashboard",(req,res)=>{
 res.render("dashboard")
})
app.get("/student",(req,res)=>{
     const students = [
    {
        id: 1,
        name: "Rahul Sharma",
        course: "MERN Stack",
        age: 22,
        feesPaid: true,
        marks: 85
    },
    {
        id: 2,
        name: "Priya Verma",
        course: "UI/UX Design",
        age: 21,
        feesPaid: false,
        marks: 45
    },
    {
        id: 3,
        name: "Aman Gupta",
        course: "MERN Stack",
        age: 24,
        feesPaid: true,
        marks: 32
    }
];
res.render("student",{

    students:students
})
})
app.get("/student/:id", (req, res) => {

    const students = [
        {
            id: 1,
            name: "Rahul Sharma",
            course: "MERN Stack",
            age: 22,
            feesPaid: true,
            marks: 85
        },
        {
            id: 2,
            name: "Priya Verma",
            course: "UI/UX Design",
            age: 21,
            feesPaid: false,
            marks: 45
        },
        {
            id: 3,
            name: "Aman Gupta",
            course: "MERN Stack",
            age: 24,
            feesPaid: true,
            marks: 32
        }
    ];
    const id = Number(req.params.id);
    const student = students.find((s) => s.id === id);
    if (!student) {
        return res.status(404).send("Student not found");
    }
    res.render("studentDetails", {
        student: student
    });
});
app.listen(3000,()=>{
    console.log("3000");
    
})

cd student-system
npm init -y

npm install express mysql2 cors body-parser xlsx multer

Start server
node server.js

Database name = student_management

table courses = {
    course_id
    course_name
    duration_years
}

table students = {
    id,reg_no,fullname,gender,dob,admission_date,course,intake,year,status,phone,created_at
}

table student_results = {
    id,reg_no,subject_id,subject_name,test_date,marks,grade,created_at
}

table subjects = {
    id,course_id,year_number,phase_number,subject_name
}
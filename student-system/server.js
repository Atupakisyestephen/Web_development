const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const XLSX = require("xlsx");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve uploads folder
app.use("/uploads", express.static("uploads"));

app.use(express.static("public"));

// Multer storage config
const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {

    const uniqueName =
      Date.now() + path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "student_management"
});

// Connect to DB
db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL Database!");
  }
});

// Register student
app.post(
  "/register",
  upload.single("profile_photo"),
  (req, res) => {

    const {reg_no, fullname, gender,course,intake,year,status,dob,admission_date,phone} = req.body;

    // uploaded filename
    const profile_photo =
      req.file ? req.file.filename : null;

    const sql = `
      INSERT INTO students
      (reg_no,fullname,gender,course,intake,year,status,dob,admission_date,phone,profile_photo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [reg_no,fullname,gender,course,intake,year,status,dob,admission_date,phone,profile_photo],
      (err, result) => {

        if (err) {

          console.log(err);

          return res.status(500).json({
            message: "Error registering student",
            error: err
          });
        }

        res.json({
          message: "Student registered successfully!"
        });

      }
    );

  }
);


// Search student profile by reg_no
app.get("/student/:reg_no", (req, res) => {

  const regNo = req.params.reg_no;

  const sql = `
    SELECT 
      students.*,
      courses.duration_years
    FROM students
    LEFT JOIN courses
      ON students.course = courses.course_name
    WHERE students.reg_no = ?
    LIMIT 1
  `;

  db.query(sql, [regNo], (err, result) => {

    if (err) {
      return res.status(500).json({
        message: "Error retrieving student",
        error: err
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.json(result[0]);

  });

});

// Get all students
app.get("/students", (req, res) => {
  const sql = "SELECT * FROM students ORDER BY fullname ASC";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error retrieving students",
        error: err
      });
    }

    res.json(result);
  });
});

// Update student
app.put("/student/:reg_no", (req, res) => {
  const regNo = req.params.reg_no;

  const { fullname, gender, course, intake, year, phone } = req.body;

  const sql = `
    UPDATE students
    SET fullname=?, gender=?, course=?, intake=?, year=?, phone=?
    WHERE reg_no=?
  `;

  db.query(
    sql,
    [fullname, gender, course, intake, year, phone, regNo],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Error updating student",
          error: err
        });
      }

      res.json({ message: "Student updated successfully!" });
    }
  );
});


// Delete student
app.delete("/student/:reg_no", (req, res) => {
  const regNo = req.params.reg_no;

  const sql = "DELETE FROM students WHERE reg_no=?";

  db.query(sql, [regNo], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error deleting student",
        error: err
      });
    }

    res.json({ message: "Student deleted successfully!" });
  });
});

// Export students to Excel
app.get("/export/excel", (req, res) => {

  const sql = "SELECT * FROM students";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json({
        message: "Error exporting students",
        error: err
      });
    }

    // Convert JSON to worksheet
    const worksheet = XLSX.utils.json_to_sheet(result);

    // Create workbook
    const workbook = XLSX.utils.book_new();

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Students"
    );

    // Generate Excel file buffer
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "buffer"
    });

    // Set headers
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=students.xlsx"
    );

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    // Send file
    res.send(excelBuffer);

  });
});


// Get single student by ID
app.get("/student/:id", (req, res) => {
  const id = req.params.id;

  const sql = "SELECT * FROM students WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(result[0]);
  });
});


app.post("/save-results", (req, res) => {

  const {
    reg_no,
    subject_id,
    subject_name,
    test_date,
    marks,
    grade
  } = req.body;

  const sql = `
    INSERT INTO student_results
    (reg_no, subject_id, subject_name, test_date, marks, grade)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [reg_no, subject_id, subject_name, test_date, marks, grade],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: "Error saving results",
          error: err
        });
      }

      res.json({
        message: "Results saved successfully!"
      });

    }
  );

});


// DELETE RESULT
app.delete("/result/:id", (req, res) => {

  const id = req.params.id;

  const sql =
    "DELETE FROM student_results WHERE id = ?";

  db.query(sql, [id], (err, result) => {

    if(err){

      return res.status(500).json({
        message: "Error deleting result",
        error: err
      });

    }

    res.json({
      message: "Result deleted successfully!"
    });

  });

});


// UPDATE RESULT
app.put("/result/:id", (req, res) => {

  const id = req.params.id;

  const {
    marks,
    grade,
    test_date
  } = req.body;

  const sql = `
    UPDATE student_results
    SET marks = ?,
        grade = ?,
        test_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [marks, grade, test_date, id],
    (err, result) => {

      if(err){

        return res.status(500).json({
          message: "Error updating result",
          error: err
        });

      }

      res.json({
        message: "Result updated successfully!"
      });

    }
  );

});


// GET ALL COURSES
app.get("/courses", (req, res) => {

    const sql = `
        SELECT course_id, course_name, duration_years
        FROM courses
        ORDER BY course_name ASC
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                message: "Error fetching courses"
            });
        }

        res.json(result);

    });

});

// GET SUBJECTS BY COURSE + YEAR + PHASE
app.get(
    "/subjects/:course_id/:year_number/:phase_number",
    (req, res) => {

        const {
            course_id,
            year_number,
            phase_number
        } = req.params;

        const sql = `
            SELECT *
            FROM subjects
            WHERE course_id = ?
            AND year_number = ?
            AND phase_number = ?
            ORDER BY subject_name ASC
        `;

        db.query(
            sql,
            [course_id, year_number, phase_number],
            (err, result) => {

                if (err) {

                    console.log(err);

                    return res.status(500).json({
                        message: "Error fetching subjects"
                    });

                }

                res.json(result);

            }
        );

    }
);

app.post("/register-subject", (req, res) => {

    const {

        course_id,
        year_number,
        phase_number,
        subject_name

    } = req.body;

    const sql = `
        INSERT INTO subjects
        (course_id, year_number, phase_number, subject_name)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            course_id,
            year_number,
            phase_number,
            subject_name
        ],
        (err, result) => {

            if (err) {

                console.log(err);

                return res.json({
                    message: "Error saving subject"
                });
            }

            res.json({
                message: "Subject registered successfully"
            });

        }
    );

});


// GET STUDENT RESULTS WITH SUBJECT DETAILS
app.get("/student-results/:reg_no", (req, res) => {

    const regNo = req.params.reg_no;

    const sql = `
        SELECT
            sr.id,
            sr.subject_name,
            sr.marks,
            sr.grade,
            sr.test_date,
            s.year_number,
            s.phase_number
        FROM student_results sr
        LEFT JOIN subjects s
            ON sr.subject_id = s.id
        WHERE sr.reg_no = ?
        ORDER BY sr.test_date DESC
    `;

    db.query(sql, [regNo], (err, result) => {

        if (err) {

            return res.status(500).json({
                message: "Error fetching results",
                error: err
            });

        }

        res.json(result);

    });

});


// GET ALL SUBJECTS WITH COURSE NAMES
app.get("/subjects", (req, res) => {

    const sql = `
        SELECT
            subjects.id,
            subjects.subject_name,
            subjects.phase_number,
            subjects.year_number,
            courses.course_name
        FROM subjects
        JOIN courses
        ON subjects.course_id = courses.course_id
        ORDER BY
            courses.course_name,
            subjects.year_number,
            subjects.phase_number
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json({
                error: "Failed to load subjects"
            });
        }

        res.json(result);

    });

});

// UPDATE SUBJECT
app.put("/subject/:id", (req, res) => {

    const id = req.params.id;

    const { subject_name } = req.body;

    const sql = `
        UPDATE subjects
        SET subject_name = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [subject_name, id],
        (err, result) => {

            if(err){

                return res.status(500).json({
                    message: "Error updating subject",
                    error: err
                });

            }

            res.json({
                message: "Subject updated successfully!"
            });

        }
    );

});


// DELETE SUBJECT
app.delete("/subject/:id", (req, res) => {

    const id = req.params.id;

    const sql =
        "DELETE FROM subjects WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if(err){

            return res.status(500).json({
                message: "Error deleting subject",
                error: err
            });

        }

        res.json({
            message: "Subject deleted successfully!"
        });

    });

});


// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
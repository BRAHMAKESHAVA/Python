INSERT INTO admin (id, username, password) VALUES
(1, 'admin1', 'admin123'),
(2, 'admin2', 'admin123'),
(3, 'admin3', 'admin123'),
(4, 'admin4', 'admin123'),
(5, 'admin5', 'admin123'),
(6, 'admin6', 'admin123'),
(7, 'admin7', 'admin123'),
(8, 'admin8', 'admin123'),
(9, 'admin9', 'admin123'),
(10,'admin10','admin123');


INSERT INTO department (id, name) VALUES
(1,'Computer Science'),
(2,'Information Technology'),
(3,'Electronics'),
(4,'Electrical'),
(5,'Mechanical'),
(6,'Civil'),
(7,'Chemical'),
(8,'Biotechnology'),
(9,'Mathematics'),
(10,'Physics');


INSERT INTO course (id, name, duration_years, department_id) VALUES
(1,'B.Tech CSE',4,1),
(2,'M.Tech CSE',2,1),
(3,'B.Tech IT',4,2),
(4,'M.Tech IT',2,2),
(5,'B.Tech ECE',4,3),
(6,'B.Tech EEE',4,4),
(7,'B.Tech Mechanical',4,5),
(8,'B.Tech Civil',4,6),
(9,'M.Sc Mathematics',2,9),
(10,'M.Sc Physics',2,10);


INSERT INTO semester (id, semester_number, course_id) VALUES
(1,1,1),
(2,2,1),
(3,3,1),
(4,4,1),
(5,1,3),
(6,2,3),
(7,1,5),
(8,2,5),
(9,1,7),
(10,2,7);


INSERT INTO subject (id, name, credits, subject_type, semester_id) VALUES
(1,'Programming in C',4,'THEORY',1),
(2,'Data Structures',4,'THEORY',2),
(3,'Database Management Systems',4,'THEORY',3),
(4,'Operating Systems',4,'THEORY',4),
(5,'Java Programming',4,'THEORY',5),
(6,'Web Technologies',3,'THEORY',6),
(7,'Electronic Devices',4,'THEORY',7),
(8,'Digital Circuits',4,'THEORY',8),
(9,'Manufacturing Process',3,'THEORY',9),
(10,'Engineering Drawing',2,'LAB',10);

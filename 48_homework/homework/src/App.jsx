import { useState } from "react";

import { Container, Grid, Paper, Typography, Box } from "@mui/material";

import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

import "./App.css";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Іван Петренко",
      email: "ivan@example.com",
    },
    {
      id: 2,
      name: "Марія Коваль",
      email: "maria@example.com",
    },
    {
      id: 3,
      name: "Олександр Шевченко",
      email: "alex@example.com",
    },
  ]);

  const handleAddStudent = (student) => {
    setStudents((previousStudents) => [...previousStudents, student]);
  };

  const handleDeleteStudent = (studentId) => {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== studentId)
    );
  };

  return (
    <Box className="app">
      <Header />

      <Container maxWidth="md" sx={{ py: 5 }}>
        <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Панель керування студентами
          </Typography>

          <Typography color="text.secondary">
            Додавайте, переглядайте та видаляйте студентів.
          </Typography>

          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Paper variant="outlined" sx={{ p: 2, textAlign: "center" }}>
                <Typography variant="h4" color="primary">
                  {students.length}
                </Typography>

                <Typography color="text.secondary">Усього студентів</Typography>
              </Paper>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Paper variant="outlined" sx={{ p: 2, textAlign: "center" }}>
                <Typography variant="h4" color="success.main">
                  8
                </Typography>

                <Typography color="text.secondary">
                  Навчальних курсів
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Paper>

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 5 }}>
            <StudentForm onAddStudent={handleAddStudent} />
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <StudentList
              students={students}
              onDeleteStudent={handleDeleteStudent}
            />
          </Grid>
        </Grid>
      </Container>

      <footer className="app-footer">
        <Typography variant="body2" color="text.secondary">
          Домашня робота №48.1 • React • Material UI
        </Typography>
      </footer>
    </Box>
  );
}

export default App;

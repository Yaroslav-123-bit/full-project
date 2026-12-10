import { Box, Typography, Stack, Chip } from "@mui/material";

import PeopleIcon from "@mui/icons-material/People";

import StudentCard from "./StudentCard";

function StudentList({ students, onDeleteStudent }) {
  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <PeopleIcon color="primary" />

        <Typography variant="h5">Список студентів</Typography>

        <Chip
          label={`Усього: ${students.length}`}
          color="primary"
          variant="outlined"
        />
      </Stack>

      {students.length === 0 ? (
        <Typography color="text.secondary">
          Студентів поки немає. Додайте першого студента.
        </Typography>
      ) : (
        <Stack spacing={2}>
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={onDeleteStudent}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default StudentList;

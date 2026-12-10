import { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Stack,
} from "@mui/material";

import PersonAddIcon from "@mui/icons-material/PersonAdd";

function StudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim()) {
      return;
    }

    onAddStudent({
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
    });

    setName("");
    setEmail("");
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Додати студента
        </Typography>

        <Stack component="form" spacing={2} onSubmit={handleSubmit}>
          <TextField
            label="Ім'я студента"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            fullWidth
          />

          <TextField
            label="Електронна пошта"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            startIcon={<PersonAddIcon />}
          >
            Додати студента
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default StudentForm;

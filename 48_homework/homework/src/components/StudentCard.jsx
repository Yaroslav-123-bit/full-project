import {
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Stack,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

function StudentCard({ student, onDelete }) {
  return (
    <Card>
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar>{student.name.charAt(0).toUpperCase()}</Avatar>

          <Stack sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1" fontWeight="bold">
              {student.name}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {student.email}
            </Typography>
          </Stack>

          <Button
            color="error"
            variant="outlined"
            startIcon={<DeleteIcon />}
            onClick={() => onDelete(student.id)}
          >
            Видалити
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default StudentCard;

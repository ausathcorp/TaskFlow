import { Box, Typography } from "@mui/material";

export default function TaskSample() {
  return (
    <Box
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
        height: "100vh",
        p: 2,
      }}
    >
      <Typography>Welcome to Task sample</Typography>
    </Box>
  );
}
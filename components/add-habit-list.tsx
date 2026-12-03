import { CheckCircle } from "@mui/icons-material";
import DeleteSharpIcon from "@mui/icons-material/DeleteSharp"; 
import useHabitStore, { type Habit } from "../store/store";
import { Box, Paper, Grid, Typography , Button, LinearProgress} from "@mui/material";
 
 function AddHabitList() {
    const {habits, removeHabit, toggleHabit}= useHabitStore();

    const today = new Date().toISOString().split("T")[0]; //spliting date & time from and taking 0index value

    const getStreak = (habit: Habit) =>{
      let streak = 0;
      const currentDate = new Date();
      while(true){
        const dateString = currentDate.toISOString().split("T")[0];

        if(habit.completedDates.includes(dateString)){
          streak++;
          currentDate.setDate(currentDate.getDate()-1) //decrementing date by 1
        }else {
          break;
        }
      }
      return streak;
    }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        flexDirection: "column",
        gap: 2,
        mt: 4,
      }}
    >
      {habits.map((habit) => (
        <Paper key={habit.id} elevation={2} sx={{ p: 2 }}>
          <Grid
            container
            sx={{
              p: 2,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography variant="h6">{habit.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {habit.frequency}
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
                <Button
                  variant="outlined"
                  color={
                    habit.completedDates.includes(today) ? "success" : "primary"
                  }
                  onClick={() => toggleHabit(habit.id, today)}
                  startIcon={<CheckCircle />}
                >
                  {habit.completedDates.includes(today)
                    ? "Completed"
                    : "Mark Complete"}
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => removeHabit(habit.id)}
                >
                  Remove <DeleteSharpIcon />
                </Button>
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2">
              Current Streak: {getStreak(habit)} days
            </Typography>
            <LinearProgress
              variant="determinate"
              value={(getStreak(habit) / 30) * 100}
              sx={{ mt: 1 }}
            />
          </Box>
        </Paper>
      ))}
    </Box>
  );
}
export default AddHabitList;

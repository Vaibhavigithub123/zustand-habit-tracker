import { useState } from "react";
import {
  Box,
  TextField,
  Select,
  InputLabel,
  FormControl,
  MenuItem,
  Button,
} from "@mui/material";
import useHabitStore from "../store/store";

function AddHabitForm() {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");

  //global state access
  const {habits, addHabits} = useHabitStore()
  console.log(habits)

  const handleSubmit = (e:React.SubmitEvent)=>{
    e.preventDefault()
    if(name.trim()){
        addHabits(name, frequency)
        setName("")
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <TextField
          label="habit name"
          value={name}
          placeholder="Enter habit name"
          fullWidth
          onChange={(e) => setName(e.target.value)}
        />

        <FormControl fullWidth>
          <InputLabel>Frequency</InputLabel>
          <Select
            value={frequency}
            label="Frequency"
            onChange={(e) => setFrequency(e.target.value as "daily" | "weekly")}  //why?
          >
            <MenuItem value="daily">daily</MenuItem>
            <MenuItem value="weekly">weekly</MenuItem>
          </Select>
        </FormControl>
        <Button type="submit" variant="contained" color="primary">
          Contained
        </Button>
      </Box>
    </form>
  );
}
export default AddHabitForm;

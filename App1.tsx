import { Container, Typography, Box } from "@mui/material";
import useHabitStore from "./store/store"
import AddHabitForm from "./components/add-habit-form";
import AddHabitList from "./components/add-habit-list";
import { useEffect } from "react";



function App1(){

    const store = useHabitStore();
    const {fetchHabits}= store;

    useEffect(()=>{
        fetchHabits();
    },[])
    console.log(store);
    return(
        <Container>
            <Box>
                <Typography variant="h2" component="h1" gutterBottom align="center">
                    Habit Tracker
                </Typography>
                <AddHabitForm/>
                <AddHabitList/>
                

            </Box>
        </Container>
    )
}

export default App1
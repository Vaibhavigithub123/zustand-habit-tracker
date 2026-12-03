//global state and function which can be used in any component

import {create} from 'zustand';
import { persist } from 'zustand/middleware';

//types for habbit store- its for 1 single habbit
export interface Habit {
    id: string;
    name: string;
    frequency :"daily" | "weekly";
    completedDates: string[];
    createdAt: string;
}

//HABIT state which will be provided to zustand which is array of habbits
interface HabitState {
  habits: Habit[];
  addHabits: (name: string, frequency: "daily" | "weekly") => void;
  removeHabit: (id: string) => void;
  toggleHabit: (id: string, date: string) => void;
  fetchHabits: ()=> Promise<void>;
  isLoading: boolean; //for loading state when we fetch data 
  error: string | null;

}

const useHabitStore = create<HabitState>()(persist((set,get)=>{ //2 para-set for setting value to our store, get for getting value from our store
    //initial state of our store - anything func/state for which is at initial level
    return {
        habits: [], 
        isLoading: false,
        error: null,
        addHabits: (name,frequency)=>
            set((state)=>{
                // console.log(state)
                return {
                    //initial state of habit + new inputed habbit
                  habits: [
                    ...state.habits,
                    {
                      id: Date.now().toString(),
                      name,
                      frequency,
                      completedDates: [],
                      createdAt: new Date().toISOString(),
                    },
                  ],
                };
            }),
    removeHabit: (id)=>
      set((state)=>({
        habits: state.habits.filter((habit)=>habit.id!==id)
      })),

      toggleHabit: (id,date)=>
        set((state)=>({
          habits: state.habits.map((habit)=> //map over each habit from habits[]
          habit.id===id ? //check if habit id is same as id passed in toggleHabit function parameter
          {
            ...habit, //we will take that habit
            completedDates:habit.completedDates.includes(date) //check if date is already present in completedDates array of that habit 
            ? habit.completedDates.filter((d)=> d!==date) : //then we will remove that date when we again click on completed btn which indicates mark as complete
            [...habit.completedDates, date], //if not then we will take all the remaining dates and add new date into completed dates array
          }
          : habit
        )
        })),
        
        fetchHabits: async () => {
          set({isLoading:true})
          try{
            //to get habits from local storage if already present, if not then we will set mock data to our store
            const currentHabits = get().habits;
            if(currentHabits.length>0){
              set({isLoading:false})
              return;
            }
            await new Promise((resolve)=> setTimeout(resolve, 1000)) //simulating api call with 1 sec delay
            const mockHabits: Habit[] = [
            {
              id: "1",
              name: "Read",
              frequency: "daily",
              completedDates: [],
              createdAt: new Date().toISOString(),
            },
            {
              id: "2",
              name: "Exercise",
              frequency: "daily",
              completedDates: [],
              createdAt: new Date().toISOString(),
            },
          ];


            set({
              habits:mockHabits, //we will set the mockHabits data to our store
              isLoading:false,
            })

          }catch(error){
            set({error: (error as Error).message, isLoading: false})
          }
        },
      };
    }, {
      name: "habit-storage",
    }))


export default useHabitStore;
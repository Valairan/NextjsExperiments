import { db } from "@/src/lib/firebase";
import { ref, push, set, onValue } from "firebase/database";
import { User } from "firebase/auth";

export interface Task {
  id: string;
  taskname: string;
  taskstatus: string;
}

// Create a task
export const createTask = async (user: User, taskname: string) => {
  const tasksRef = ref(db, `users/${user.uid}/tasks`);
  const newTaskRef = push(tasksRef); // generates unique ID
  await set(newTaskRef, {
    taskname,
    taskstatus: "To Do",
  });
  return { id: newTaskRef.key!, taskname, taskstatus: "To Do" };
};
// Delete a task
export const deleteTask = async (user: User, taskId: string) => {
  const taskRef = ref(db, `users/${user.uid}/tasks/${taskId}`);
  await set(taskRef, null); // Setting null deletes the node
};

// Mark task as complete
export const completeTask = async (user: User, taskId: string) => {
  const taskRef = ref(db, `users/${user.uid}/tasks/${taskId}/taskstatus`);
  await set(taskRef, "Done"); // keep it simple
};
// Subscribe to tasks
export const subscribeTasks = (user: User, callback: (tasks: Task[]) => void) => {
  const tasksRef = ref(db, `users/${user.uid}/tasks`);
  return onValue(tasksRef, (snapshot) => {
    const data = snapshot.val();
    if (!data) {
      callback([]);
      return;
    }
    const tasks: Task[] = Object.keys(data).map((key) => ({
      id: key,
      taskname: data[key].taskname,
      taskstatus: data[key].taskstatus,
    }));
    callback(tasks);
  });
};
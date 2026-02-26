"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/src/auth/useAuth";
import { createTask, subscribeTasks, deleteTask, completeTask, Task } from "@/src/task/service";

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [taskNameInput, setTaskNameInput] = useState("");
    const [showInput, setShowInput] = useState(false);

    useEffect(() => {
        if (!user) return;

        const unsubscribe = subscribeTasks(user, setTasks);
        return () => unsubscribe();
    }, [user]);

    const handleAddTask = async () => {
        if (!taskNameInput.trim() || !user) return;
        await createTask(user, taskNameInput.trim());
        setTaskNameInput("");
        setShowInput(false);
    };

    if (loading) return <div>Loading...</div>;
    if (!user) return <div>Please log in</div>;

    return (
        <div className="min-h-screen p-6 bg-gray-100 text-black">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Tasks</h2>
                    <button
                        onClick={() => setShowInput(!showInput)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        + Add Task
                    </button>
                </div>

                {showInput && (
                    <div className="mb-4 flex gap-2">
                        <input
                            type="text"
                            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Task name"
                            value={taskNameInput}
                            onChange={(e) => setTaskNameInput(e.target.value)}
                        />
                        <button
                            onClick={handleAddTask}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                            Save
                        </button>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className="bg-white p-4 rounded-lg shadow-md flex flex-col justify-between"
                        >
                            <div>
                                <h3 className="font-semibold">{task.taskname}</h3>
                                <span className="text-sm text-gray-500">{task.taskstatus}</span>
                            </div>

                            <div className="mt-4 flex gap-2">
                               {task.taskstatus != "Done" && <button
                                    onClick={async () => {
                                        await completeTask(user, task.id);
                                    }}
                                    className="flex-1 bg-green-600 text-white py-1 rounded-lg hover:bg-green-700 transition"
                                >
                                    Complete
                                </button>}

                                <button
                                    onClick={async () => {
                                        await deleteTask(user, task.id);
                                    }}
                                    className="flex-1 bg-red-600 text-white py-1 rounded-lg hover:bg-red-700 transition"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
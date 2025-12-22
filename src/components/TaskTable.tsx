import type { JSX } from "react";
import type { Task } from "../Pages/Dashboard/Types/TaskTypes";

interface Props {
  title: string;
  tasks: Task[];
}

const TaskTable = ({ title, tasks }: Props): JSX.Element => {
  return (
    <div className="bg-white rounded shadow">
      <h3 className="text-lg font-semibold p-4 border-b">{title}</h3>

      {tasks.length === 0 ? (
        <p className="p-4 text-gray-500">No tasks found</p>
      ) : (
        <div className="overflow-x-auto p-10">
          <table className="min-w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Title</th>
                <th className="p-3 text-left">Description</th>
                <th className="p-3 text-left">Due Date</th>
                <th className="p-3 text-left">Priority</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-t">
                  <td className="p-3 font-medium">{task.title}</td>
                  <td className="p-3 text-sm text-gray-600">
                    {task.description}
                  </td>
                  <td className="p-3">
                    {new Date(task.dueDate).toLocaleDateString()}
                  </td>
                  <td className="p-3">{task.priority}</td>
                  <td className="p-3">{task.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TaskTable;
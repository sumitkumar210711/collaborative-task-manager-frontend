import type {JSX} from 'react';
import TaskTable from '../../components/TaskTable';
import type { Task } from '../Dashboard/Types/TaskTypes';

interface DashboardData {
  totalTasks: Task[];
}

const Tasks = () : JSX.Element =>{

     const data: DashboardData = {
    totalTasks: [
      {
        id: 1,
        title: "Fix login bug",
        description: "Resolve login failure when password is incorrect",
        dueDate: "2025-01-20T10:00:00Z",
        priority: "High",
        status: "In Progress",
      },
      {
   
        id: 2,
        title: "Design dashboard UI",
        description: "Create responsive dashboard layout",
        dueDate: "2025-01-22T18:00:00Z",
        priority: "Medium",
        status: "To Do",
      },

  
      {
        id: 3,
        title: "Submit report",
        description: "Monthly project status report",
        dueDate: "2025-01-10T09:00:00Z",
        priority: "Urgent",
        status: "Review",
      },
    ]
  };

    return(
        <div className="space-y-8">
      <TaskTable title="All Tasks" tasks={data.totalTasks} />
      
    </div>
    )
}

export default Tasks;
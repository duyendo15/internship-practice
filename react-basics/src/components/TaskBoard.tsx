import TaskCard from './TaskCard';
import Card from './Card';
import TaskForm from './TaskForm';
import { useState } from 'react';
const task1 = {
  id: 1,
  title: 'Học React Props',
  estimateHours: 3,
  assignee: {
    name: 'Mdien',
    role: 'Intern',
  },
  tags: ['react', 'props'],
  status: 'Đang làm',
};

const task2 = {
  id: 2,
  title: 'Sửa lỗi CSS trang chủ',
  estimateHours: 2,
  assignee: {
    name: 'An',
    role: 'Intern',
  },
  tags: ['css', 'bug'],
  status: 'Chưa làm',
};

const task3 = {
  id: 3,
  title: 'Kiểm tra code',
  estimateHours: 1,
  assignee: {
    name: 'Bình',
    role: 'Mentor',
  },
  tags: ['review', 'git'],
  status: 'Hoàn thành',
};
const task4 = {
  id: 4,
  title: 'Thực hành React useState',
  estimateHours: 4,
  assignee: {
    name: 'Duyen',
    role: 'Intern',
  },
  tags: ['react', 'useState', 'practice'],
  status: 'Chưa làm',
};

const initialTasks = [task1, task2, task3, task4];
function TaskBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const handleAdd = (title: string) => {
    const newTask = {
      id: Date.now(),
      title: title,
      estimateHours: 1,
      assignee: { name: 'Mdien', role: 'Intern' },
      tags: ['new'],
      status: 'Chưa làm',
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div>
      <h1>Danh sách công việc</h1>
      <TaskForm onAdd={handleAdd} />

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          estimateHours={task.estimateHours}
          assignee={task.assignee}
          tags={task.tags}
          status={task.status}
        />
      ))}

      <Card>
        <h3>Ghi chú</h3>
        <p>Nhớ push code sau mỗi bài.</p>
      </Card>
    </div>
  );
}

export default TaskBoard;

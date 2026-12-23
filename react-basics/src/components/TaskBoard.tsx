import TaskCard from './TaskCard';
import Card from './Card';

const task1 = {
  title: 'Học React Props',
  estimateHours: 3,
  assignee: {
    name: 'Mdien',
    role: 'Intern',
  },
  tags: ['react', 'props'],
  status: 'Đang làm ',
};

const task2 = {
  title: 'Sửa lỗi CSS trang chủ',
  estimateHours: 2,
  assignee: {
    name: 'An',
    role: 'Intern',
  },
  tags: ['css', 'bug'],
};

const task3 = {
  title: 'Kiểm tra code',
  estimateHours: 1,
  assignee: {
    name: 'Bình',
    role: 'Mentor',
  },
  tags: ['review', 'git'],
  status: 'Hoàn thành  ',
};

function TaskBoard() {
  return (
    <div>
      <h1>Danh sách công việc</h1>

      <TaskCard
        title={task1.title}
        estimateHours={task1.estimateHours}
        assignee={task1.assignee}
        tags={task1.tags}
        status={task1.status}
      />

      <TaskCard
        title={task2.title}
        estimateHours={task2.estimateHours}
        assignee={task2.assignee}
        tags={task2.tags}
      />

      <TaskCard
        title={task3.title}
        estimateHours={task3.estimateHours}
        assignee={task3.assignee}
        tags={task3.tags}
        status={task3.status}
      />
      <Card>
        <h3>Ghi chú</h3>
      </Card>
    </div>
  );
}

export default TaskBoard;

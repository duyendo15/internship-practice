import Card from './Card';

type TaskCardProps = {
  title: string;
  estimateHours: number;
  assignee: {
    name: string;
    role: string;
  };
  tags: string[];
  status?: string;
};

function TaskCard({
  title,
  estimateHours,
  assignee,
  tags,
  status = 'Chưa làm',
}: TaskCardProps) {
  const { name, role } = assignee;
  const handleDetail = () => {
    alert(`${title} - ${estimateHours} giờ`);
  };

  const handleDone = (taskTitle: string) => {
    alert(`Đã xong: ${taskTitle}`);
  };

  return (
    <Card>
      <h3>{title}</h3>
      <p>Số giờ: {estimateHours}</p>
      <p>
        Người làm: {name} ({role})
      </p>
      <p>
        Nhãn: {tags[0]}, {tags[1]}
      </p>
      <p>Trạng thái: {status}</p>
      <button onClick={handleDetail}>Xem chi tiết</button>
      <button onClick={() => handleDone(title)}>Hoàn thành</button>
    </Card>
  );
}

export default TaskCard;

import Card from './Card';
import { useState } from 'react';
type TaskCardProps = {
  id: number;
  title: string;
  estimateHours: number;
  assignee: {
    name: string;
    role: string;
  };
  tags: string[];
  status?: string;
};
const DONE_STATUS = 'Hoàn thành';
function TaskCard({
  id,
  title,
  estimateHours,
  assignee,
  tags,
  status = 'Chưa làm',
}: TaskCardProps) {
  const { name, role } = assignee;
  const [currentStatus, setCurrentStatus] = useState(status);
  const isLongTask = estimateHours >= 3;
  const handleDetail = () => {
    alert(`${title} - ${estimateHours} giờ`);
  };

  const handleDone = () => {
    setCurrentStatus(DONE_STATUS);
  };
  return (
    <Card>
      <h3>{title}</h3>
      <p>Mã số: {id}</p>
      <p>Số giờ: {estimateHours}</p>
      <p>
        Người làm: {name} ({role})
      </p>
      <p>
        Nhãn:
        {tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </p>
      <p>Trạng thái: {currentStatus}</p>
      <button onClick={handleDetail}>Xem chi tiết</button>
      {currentStatus === DONE_STATUS ? (
        <span>Đã xong</span>
      ) : (
        <button onClick={handleDone}>Hoàn thành</button>
      )}

      {isLongTask && <p>Việc dài</p>}
    </Card>
  );
}

export default TaskCard;

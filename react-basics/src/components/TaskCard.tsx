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
  return (
    <div>
      <h3>{title}</h3>
      <p>Số giờ: {estimateHours}</p>
      <p>
        Người làm: {name} ({role})
      </p>
      <p>
        Nhãn: {tags[0]}, {tags[1]}
      </p>
      <p>Trạng thái: {status}</p>
    </div>
  );
}

export default TaskCard;

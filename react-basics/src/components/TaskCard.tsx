type TaskCardProps = {
  title: string;
  estimateHours: number;
  assignee: {
    name: string;
    role: string;
  };
  tags: string[];
};

function TaskCard(props: TaskCardProps) {
  return (
    <div>
      <h3>{props.title}</h3>
      <p>Số giờ: {props.estimateHours}</p>
      <p>
        Người làm: {props.assignee.name} ({props.assignee.role})
      </p>
      <p>
        Nhãn: {props.tags[0]}, {props.tags[1]}
      </p>
    </div>
  );
}

export default TaskCard;

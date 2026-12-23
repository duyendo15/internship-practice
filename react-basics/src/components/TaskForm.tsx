import { useState } from 'react';
type TaskFormProps = {
  onAdd: (title: string) => void;
};
function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (title.trim() === '') return;
        onAdd(title);
        setTitle('');
      }}
    >
      <label>
        Tên công việc:
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
      </label>
      <button type="submit">Thêm</button>
      <p>Xem trước: {title ? title : 'Chưa nhập tên'}</p>
      <p>Số ký tự: {title.length}</p>
    </form>
  );
}
export default TaskForm;

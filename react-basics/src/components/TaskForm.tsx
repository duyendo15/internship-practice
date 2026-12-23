import { useState } from 'react';

function TaskForm() {
  const [title, setTitle] = useState('');

  return (
    <form>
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
      <p>Xem trước: {title ? title : 'Chưa nhập tên'}</p>
      <p>Số ký tự: {title.length}</p>
    </form>
  );
}
export default TaskForm;

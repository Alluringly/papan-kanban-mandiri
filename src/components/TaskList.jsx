// src/components/TaskList.jsx (Iterasi 2 + pencarian Iterasi 3)
import { useState } from 'react';
import SearchBar from './SearchBar';

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState('Semua');
  const [query, setQuery] = useState('');

  const kataKunci = query.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const lolosStatus =
      filter === 'Aktif' ? !task.completed :
      filter === 'Selesai' ? task.completed :
      true;
    const lolosCari = task.title.toLowerCase().includes(kataKunci);
    return lolosStatus && lolosCari;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div>
      <div className="baris" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="baris">
          {['Semua', 'Aktif', 'Selesai'].map((status) => (
            <button
              key={status}
              type="button"
              className={`tombol tombol-filter ${filter === status ? 'aktif' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '13px', color: '#4B5563' }}>
          {completedCount} dari {tasks.length} selesai
        </span>
      </div>

      <SearchBar value={query} onChange={setQuery} />

      {filteredTasks.length === 0 ? (
        <p className="kosong">Tidak ada tugas pada kategori ini.</p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />
              <span className={`judul-tugas ${task.completed ? 'selesai' : ''}`}>
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>{task.priority}</span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;

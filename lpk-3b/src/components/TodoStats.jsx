function TodoStats({ todos }) {
  const belumSelesai = todos.filter((todo) => !todo.completed).length;
  return <p className="stats">{belumSelesai} tugas belum selesai</p>;
}

export default TodoStats;
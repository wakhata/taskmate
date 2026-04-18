export const AddTask = ({ tasklist, setTasklist, task, setTask }) => {

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.id) {
      const date = new Date();
      const updatedTask = tasklist.map((t) => t.id === task.id ? { id: task.id, name: e.target.task.value, time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}` } : t);
      setTasklist(updatedTask);
      setTask({});
      return;

    } else {
      const date = new Date();
      const newTask = {
        id: date.getTime(),
        name: e.target.task.value,
        time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
      };
      setTasklist([...tasklist, newTask]);
      setTask({});
    }
  }

  return (
    <section className="addTask">
      <form onSubmit={handleSubmit}>
        <input type="text" name="task" value={task.name || ''} autoCapitalize="off" placeholder="Add a new task" onChange={(e) => setTask({ ...task, name: e.target.value })} />
        <button type="submit">{task.id ? 'Update' : 'Add'}</button>
      </form>
    </section>
  )
}

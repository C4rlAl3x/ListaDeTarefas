const { useState } = React;

function TodoListApp() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    const handleAddTask = (e) => {
        e.preventDefault();
        if (newTask.trim() === '') return;

        const newId = Date.now(); 
        setTasks([...tasks, { id: newId, text: newTask.trim() }]);
        setNewTask('');
    };

    const handleDeleteTask = (taskId) => {
        setTasks(tasks.filter(task => task.id !== taskId));
    };

    return (
        <div className="todo-container">
            <header className="todo-header">
                <h1>✅ Minhas Tarefas</h1>
                <p className="subtitle">Adicione e gerencie seus afazeres diários.</p>
            </header>

            <form onSubmit={handleAddTask} className="task-form">
                <input
                    type="text"
                    placeholder="Nova tarefa..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    className="task-input"
                />
                <button type="submit" className="add-button">
                    Adicionar
                </button>
            </form>

            <div className="task-list">
                {tasks.length === 0 ? (
                    <p className="empty-message">Nenhuma tarefa ainda. Vamos começar!</p>
                ) : (
                    tasks.map(task => (
                        <div key={task.id} className="task-item">
                            <span className="task-text">{task.text}</span>
                            <button 
                                onClick={() => handleDeleteTask(task.id)}
                                className="delete-button"
                            >
                                Excluir
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

ReactDOM.render(<TodoListApp />, document.getElementById("root"));
import PriorityBadge from "./PriorityBadge.jsx";

function TaskItem({ task, onToggle, onDelete }) {
  const { id, title, priority = "normale", done = false } = task;
  return (
    <li className={done ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={done}
        onChange={() => onToggle(id)}
        aria-label={`Marquer « ${title} » comme terminée`}
      />
      <span className="task-title">{title}</span>
      <PriorityBadge level={priority} />
      <button
        className="btn-icon"
        onClick={() => onDelete(id)}
        aria-label={`Supprimer « ${title} »`}
        title="Supprimer"
      >
        ×
      </button>
    </li>
  );
}

export default TaskItem;
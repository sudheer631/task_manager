import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { fetchTasks, updateTask, deleteTask } from "../services/api";
import FilterBar from "../components/FilterBar";
import TaskCard from "../components/TaskCard";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [showCreated, setShowCreated] = useState(Boolean(location.state?.created));

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Couldn't reach the server. Is the backend running on the expected port?"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- standard fetch-on-mount
    loadTasks();
  }, [loadTasks]);

  useEffect(() => {
    if (showCreated) {
      navigate(".", { replace: true, state: {} });
      const timer = setTimeout(() => setShowCreated(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showCreated, navigate]);

  const visibleTasks = useMemo(() => {
    if (filter === "All") return tasks;
    return tasks.filter((task) => task.status === filter);
  }, [tasks, filter]);

  const handleComplete = async (task) => {
    setBusyId(task.id);
    try {
      const updated = await updateTask(task.id, { status: "Completed" });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update the task. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (task) => {
    setBusyId(task.id);
    try {
      await deleteTask(task.id);
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete the task. Please try again.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Task board</h1>
          <p className="page-sub">
            {loading ? "Checking the queue…" : `${visibleTasks.length} of ${tasks.length} tasks shown`}
          </p>
        </div>
        <Link to="/add" className="btn btn-primary">
          + Add Task
        </Link>
      </div>

      <FilterBar active={filter} onChange={setFilter} />

      {showCreated && <div className="success-note">Task added to the board.</div>}
      {error && <div className="banner-error">{error}</div>}

      {loading ? (
        <Loader />
      ) : visibleTasks.length === 0 ? (
        <EmptyState filtered={tasks.length > 0} />
      ) : (
        <div className="task-grid">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={handleComplete}
              onDelete={handleDelete}
              busy={busyId === task.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}

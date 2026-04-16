import { motion } from 'framer-motion';
import { 
  TrendingUp, Users, Clock, Target, Zap, ArrowUpRight,
  Calendar, CheckCircle, Award, Brain
} from 'lucide-react';
import { useDashboardStore, useProductivityStore } from '../store';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Dashboard() {
  const { metrics, recommendations, alerts } = useDashboardStore();
  const { tasks, goals, habits } = useProductivityStore();

  const stats = [
    { label: 'Tareas Completadas', value: '24', change: '+12%', icon: CheckCircle, color: '#10b981' },
    { label: 'Horas Productivas', value: '6.5h', change: '+8%', icon: Clock, color: '#6366f1' },
    { label: 'Objetivos Activos', value: '5', change: '+2', icon: Target, color: '#f59e0b' },
    { label: 'Puntos de Reputación', value: '847', change: '+34', icon: Award, color: '#a855f7' }
  ];

  return (
    <motion.div
      className="dashboard"
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      {/* Welcome Section */}
      <motion.header className="dashboard-header" variants={itemVariants}>
        <div>
          <h1 className="text-gradient">Buenos días</h1>
          <p className="subtitle">Tu centro de comando inteligente para productividad y crecimiento</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <Zap size={18} />
            Acción Rápida
          </button>
        </div>
      </motion.header>

      {/* Stats Grid */}
      <motion.div className="stats-grid" variants={itemVariants}>
        {stats.map((stat, index) => (
          <motion.div key={index} className="stat-card" whileHover={{ scale: 1.02 }}>
            <div className="stat-icon" style={{ background: `${stat.color}20` }}>
              <stat.icon size={24} style={{ color: stat.color }} />
            </div>
            <div className="stat-info">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
            <div className="stat-change positive">
              <ArrowUpRight size={16} />
              {stat.change}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* AI Insights */}
        <motion.div className="card insights-card" variants={itemVariants}>
          <div className="card-header">
            <Brain size={20} className="text-gradient" />
            <h3>Insights de IA</h3>
          </div>
          <div className="insights-list">
            <div className="insight-item">
              <p>Tu productividad es un 23% mayor los martes por la mañana</p>
              <span className="insight-tag">Patrón detectado</span>
            </div>
            <div className="insight-item">
              <p>Has completado el 80% de tus objetivos semanales</p>
              <span className="insight-tag success">Excelente progreso</span>
            </div>
            <div className="insight-item">
              <p>Recomendamos tomar un descanso en 45 minutos</p>
              <span className="insight-tag warning">Bienestar</span>
            </div>
          </div>
        </motion.div>

        {/* Tasks Overview */}
        <motion.div className="card tasks-card" variants={itemVariants}>
          <div className="card-header">
            <CheckCircle size={20} />
            <h3>Tareas Pendientes</h3>
          </div>
          <div className="tasks-list">
            {tasks.slice(0, 4).map((task) => (
              <div key={task.id} className="task-item">
                <div className="task-checkbox" />
                <span>{task.title || 'Tarea sin título'}</span>
                <span className={`task-priority ${task.priority || 'medium'}`}>
                  {task.priority || 'Media'}
                </span>
              </div>
            ))}
            {tasks.length === 0 && (
              <p className="empty-state">No hay tareas pendientes. ¡Gran trabajo!</p>
            )}
          </div>
        </motion.div>

        {/* Goals Progress */}
        <motion.div className="card goals-card" variants={itemVariants}>
          <div className="card-header">
            <Target size={20} />
            <h3>Progreso de Objetivos</h3>
          </div>
          <div className="goals-list">
            {goals.slice(0, 3).map((goal) => (
              <div key={goal.id} className="goal-item">
                <div className="goal-info">
                  <span>{goal.title || 'Objetivo sin título'}</span>
                  <span>{goal.progress || 0}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${goal.progress || 0}%` }}
                  />
                </div>
              </div>
            ))}
            {goals.length === 0 && (
              <p className="empty-state">Crea tu primer objetivo para comenzar</p>
            )}
          </div>
        </motion.div>

        {/* Recommendations */}
        <motion.div className="card recommendations-card" variants={itemVariants}>
          <div className="card-header">
            <Sparkles size={20} className="text-gradient" />
            <h3>Recomendaciones</h3>
          </div>
          <div className="recommendations-list">
            <div className="recommendation-item">
              <Calendar size={18} />
              <div>
                <p>Agenda una sesión de planificación semanal</p>
                <span className="rec-time">Mejor momento: Mañana 9:00 AM</span>
              </div>
            </div>
            <div className="recommendation-item">
              <Users size={18} />
              <div>
                <p>Conecta con 3 nuevos profesionales de tu industria</p>
                <span className="rec-time">Sugerencia basada en tus objetivos</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .dashboard {
          max-width: 1400px;
          margin: 0 auto;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-2xl);
        }

        .dashboard-header h1 {
          font-size: 2rem;
          margin-bottom: var(--spacing-sm);
        }

        .subtitle {
          color: var(--color-text-secondary);
          font-size: 1rem;
        }

        .header-actions {
          display: flex;
          gap: var(--spacing-md);
        }

        .btn-primary {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          background: var(--color-accent-gradient);
          color: white;
          padding: var(--spacing-md) var(--spacing-lg);
          border-radius: var(--radius-lg);
          font-weight: 500;
          transition: all var(--transition-fast);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-glow);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-2xl);
        }

        .stat-card {
          background: var(--color-bg-card);
          border: 1px solid var(--color-border-primary);
          border-radius: var(--radius-xl);
          padding: var(--spacing-lg);
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          transition: all var(--transition-base);
        }

        .stat-card:hover {
          border-color: var(--color-accent-primary);
          transform: translateY(-4px);
        }

        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-info {
          flex: 1;
        }

        .stat-value {
          display: block;
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--color-text-primary);
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }

        .stat-change {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .stat-change.positive {
          color: var(--color-success);
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: var(--spacing-lg);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-lg);
        }

        .card-header h3 {
          font-size: 1.125rem;
        }

        .insights-list, .tasks-list, .goals-list, .recommendations-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .insight-item, .recommendation-item {
          padding: var(--spacing-md);
          background: var(--color-bg-glass);
          border-radius: var(--radius-lg);
          border-left: 3px solid var(--color-accent-primary);
        }

        .insight-item p, .recommendation-item p {
          font-size: 0.875rem;
          margin-bottom: var(--spacing-xs);
        }

        .insight-tag {
          font-size: 0.75rem;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: var(--color-accent-primary);
          color: white;
        }

        .insight-tag.success {
          background: var(--color-success);
        }

        .insight-tag.warning {
          background: var(--color-warning);
        }

        .task-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          padding: var(--spacing-sm);
          background: var(--color-bg-glass);
          border-radius: var(--radius-md);
        }

        .task-checkbox {
          width: 20px;
          height: 20px;
          border: 2px solid var(--color-border-primary);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .task-checkbox:hover {
          border-color: var(--color-accent-primary);
        }

        .task-priority {
          margin-left: auto;
          font-size: 0.75rem;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          background: var(--color-bg-tertiary);
        }

        .task-priority.high {
          background: #ef444420;
          color: #ef4444;
        }

        .task-priority.medium {
          background: #f59e0b20;
          color: #f59e0b;
        }

        .goal-item {
          padding: var(--spacing-md);
          background: var(--color-bg-glass);
          border-radius: var(--radius-lg);
        }

        .goal-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: var(--spacing-sm);
          font-size: 0.875rem;
        }

        .progress-bar {
          height: 6px;
          background: var(--color-bg-tertiary);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: var(--color-accent-gradient);
          border-radius: var(--radius-full);
          transition: width var(--transition-slow);
        }

        .recommendation-item {
          display: flex;
          gap: var(--spacing-md);
        }

        .recommendation-item div {
          flex: 1;
        }

        .rec-time {
          font-size: 0.75rem;
          color: var(--color-text-tertiary);
        }

        .empty-state {
          text-align: center;
          color: var(--color-text-secondary);
          padding: var(--spacing-xl);
        }

        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--spacing-lg);
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </motion.div>
  );
}

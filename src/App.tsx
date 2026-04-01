import React, { useState, useEffect } from 'react';
import { 
  Users, 
  CheckSquare, 
  TrendingUp, 
  Settings, 
  Play, 
  Plus, 
  Activity,
  ChevronRight,
  Shield,
  Zap,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Agent, Task, Company, KPIReport } from './types';

export default function App() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [company, setCompany] = useState<Company | null>(null);
  const [kpis, setKpis] = useState<KPIReport[]>([]);
  const [activeTab, setActiveTab] = useState<'agents' | 'tasks' | 'kpis' | 'ceo'>('ceo');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [agentsRes, tasksRes, companyRes, kpiRes] = await Promise.all([
        fetch('/api/agents'),
        fetch('/api/tasks'),
        fetch('/api/company'),
        fetch('/api/kpi')
      ]);
      
      setAgents(await agentsRes.json());
      setTasks(await tasksRes.json());
      setCompany(await companyRes.json());
      setKpis(await kpiRes.json());
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleGenerateTasks = async () => {
    await fetch('/api/generate-tasks', { method: 'POST' });
    fetchData();
  };

  const handleExecute = async () => {
    await fetch('/api/execute', { method: 'POST' });
    fetchData();
  };

  if (loading) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center">
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-[#F27D26] font-mono text-xl tracking-widest"
      >
        INITIALIZING AI-COS...
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#F27D26] selection:text-black">
      {/* Sidebar */}
      <nav className="fixed left-0 top-0 h-full w-20 bg-[#0A0A0A] border-r border-white/10 flex flex-col items-center py-8 gap-8 z-50">
        <div className="w-12 h-12 bg-[#F27D26] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(242,125,38,0.3)]">
          <Shield className="text-black w-7 h-7" />
        </div>
        
        <div className="flex flex-col gap-4">
          <NavIcon icon={<Activity />} active={activeTab === 'ceo'} onClick={() => setActiveTab('ceo')} label="CEO" />
          <NavIcon icon={<Users />} active={activeTab === 'agents'} onClick={() => setActiveTab('agents')} label="Agents" />
          <NavIcon icon={<CheckSquare />} active={activeTab === 'tasks'} onClick={() => setActiveTab('tasks')} label="Tasks" />
          <NavIcon icon={<TrendingUp />} active={activeTab === 'kpis'} onClick={() => setActiveTab('kpis')} label="KPIs" />
        </div>

        <div className="mt-auto">
          <NavIcon icon={<Settings />} active={false} onClick={() => {}} label="Settings" />
        </div>
      </nav>

      {/* Main Content */}
      <main className="pl-20 min-h-screen">
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-12 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
          <div>
            <h1 className="text-2xl font-mono font-bold tracking-tighter uppercase">
              AI-COS <span className="text-[#F27D26]">v1.0</span>
            </h1>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Autonomous Company Operating System</p>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={handleGenerateTasks}
              className="flex items-center gap-2 px-6 py-2 bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-[#F27D26] transition-colors rounded-sm"
            >
              <Plus size={14} /> Generate Tasks
            </button>
            <button 
              onClick={handleExecute}
              className="flex items-center gap-2 px-6 py-2 bg-[#F27D26] text-black font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors rounded-sm shadow-[0_0_15px_rgba(242,125,38,0.2)]"
            >
              <Play size={14} /> Execute Cycle
            </button>
          </div>
        </header>

        <div className="p-12 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'ceo' && (
              <motion.section 
                key="ceo"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h2 className="text-5xl font-mono font-bold tracking-tighter uppercase leading-none">
                      Company <br /> <span className="text-[#F27D26]">Vision</span>
                    </h2>
                    <p className="text-xl text-white/60 font-light leading-relaxed italic">
                      "{company?.vision}"
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {company?.resources.tools.map(tool => (
                        <span key={tool} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-white/40">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 p-8 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Zap size={120} />
                    </div>
                    <h3 className="text-xs font-mono text-[#F27D26] uppercase tracking-[0.3em] mb-6">Strategic Goals</h3>
                    <ul className="space-y-4">
                      {company?.goals.short_term.map((goal, i) => (
                        <li key={i} className="flex items-start gap-4 group/item">
                          <span className="text-[#F27D26] font-mono text-sm">0{i+1}</span>
                          <span className="text-lg text-white/80 group-hover/item:text-white transition-colors">{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <StatCard label="Active Agents" value={agents.length} trend="+2 this week" />
                  <StatCard label="Tasks Completed" value={tasks.filter(t => t.status === 'completed').length} trend="84% success rate" />
                  <StatCard label="System Health" value="99.9%" trend="Nominal" />
                </div>
              </motion.section>
            )}

            {activeTab === 'agents' && (
              <motion.section 
                key="agents"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {agents.map(agent => (
                  <AgentCard key={agent.id} agent={agent} />
                ))}
              </motion.section>
            )}

            {activeTab === 'tasks' && (
              <motion.section 
                key="tasks"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-mono font-bold uppercase tracking-tighter">Task Orchestration</h2>
                  <div className="flex gap-4 text-[10px] uppercase tracking-widest text-white/40">
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-500" /> Pending</span>
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> In Progress</span>
                    <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500" /> Completed</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {tasks.length === 0 ? (
                    <div className="h-64 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center text-white/20">
                      <CheckSquare size={48} className="mb-4 opacity-20" />
                      <p className="font-mono uppercase tracking-widest">No tasks generated</p>
                    </div>
                  ) : (
                    tasks.map(task => (
                      <TaskRow key={task.id} task={task} />
                    ))
                  )}
                </div>
              </motion.section>
            )}

            {activeTab === 'kpis' && (
              <motion.section 
                key="kpis"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {kpis.map(report => (
                  <div key={report.agent_id} className="bg-white/5 border border-white/10 p-8 rounded-2xl">
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="font-mono font-bold uppercase text-sm tracking-widest">
                        {agents.find(a => a.id === report.agent_id)?.role} Performance
                      </h3>
                      <TrendingUp size={16} className="text-[#F27D26]" />
                    </div>
                    <div className="space-y-6">
                      {report.kpis.map(kpi => (
                        <div key={kpi.name} className="space-y-2">
                          <div className="flex justify-between text-[10px] uppercase tracking-widest">
                            <span className="text-white/40">{kpi.name}</span>
                            <span className={kpi.status === 'on_track' ? 'text-green-500' : 'text-yellow-500'}>
                              {kpi.score}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${kpi.score}%` }}
                              className={`h-full rounded-full ${kpi.status === 'on_track' ? 'bg-green-500' : 'bg-yellow-500'}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavIcon({ icon, active, onClick, label }: { icon: React.ReactNode, active: boolean, onClick: () => void, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`group relative p-3 rounded-xl transition-all duration-300 ${active ? 'bg-[#F27D26] text-black shadow-[0_0_15px_rgba(242,125,38,0.4)]' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
    >
      {icon}
      <span className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
        {label}
      </span>
    </button>
  );
}

function StatCard({ label, value, trend }: { label: string, value: string | number, trend: string }) {
  return (
    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-[#F27D26]/30 transition-colors">
      <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4">{label}</p>
      <h4 className="text-4xl font-mono font-bold mb-2">{value}</h4>
      <p className="text-[10px] text-green-500 font-mono uppercase tracking-widest">{trend}</p>
    </div>
  );
}

function AgentCard({ agent }: { agent: Agent, key?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-[#0A0A0A] border border-white/10 p-6 rounded-2xl flex flex-col gap-4 group hover:border-[#F27D26]/50 transition-all"
    >
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-[#F27D26] group-hover:text-black transition-colors">
          <Users size={20} />
        </div>
        <span className="text-[8px] font-mono px-2 py-1 bg-white/5 rounded uppercase tracking-widest text-white/40">
          {agent.decision_scope}
        </span>
      </div>
      
      <div>
        <h3 className="text-lg font-bold tracking-tight">{agent.name}</h3>
        <p className="text-xs text-[#F27D26] font-mono uppercase tracking-widest">{agent.role}</p>
      </div>

      <p className="text-xs text-white/40 leading-relaxed line-clamp-2">
        {agent.description}
      </p>

      <div className="pt-4 border-t border-white/5 mt-auto">
        <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-white/60">
          <span>KPI: {agent.kpis[0].name}</span>
          <span className="text-[#F27D26]">{agent.kpis[0].target}%</span>
        </div>
      </div>
    </motion.div>
  );
}

function TaskRow({ task }: { task: Task, key?: string }) {
  const statusColors = {
    pending: 'bg-yellow-500',
    in_progress: 'bg-blue-500',
    completed: 'bg-green-500',
    blocked: 'bg-red-500'
  };

  return (
    <div className="group bg-white/5 border border-white/10 p-4 rounded-xl flex items-center gap-6 hover:bg-white/[0.08] transition-colors">
      <div className={`w-2 h-2 rounded-full ${statusColors[task.status]}`} />
      
      <div className="flex-1">
        <h4 className="text-sm font-bold tracking-tight group-hover:text-[#F27D26] transition-colors">{task.title}</h4>
        <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">Assigned to: {task.assigned_to.replace('agent_', '')}</p>
      </div>

      <div className="hidden md:flex gap-2">
        {task.inputs.map(input => (
          <span key={input} className="px-2 py-1 bg-white/5 rounded text-[8px] uppercase tracking-widest text-white/30 border border-white/5">
            IN: {input}
          </span>
        ))}
      </div>

      <div className="w-32 text-right">
        <span className={`text-[10px] font-mono uppercase tracking-widest ${task.status === 'completed' ? 'text-green-500' : 'text-white/40'}`}>
          {task.status.replace('_', ' ')}
        </span>
      </div>
      
      <ChevronRight size={16} className="text-white/20 group-hover:text-white transition-colors" />
    </div>
  );
}

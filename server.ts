import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { INITIAL_AGENTS, INITIAL_COMPANY } from "./src/constants";
import { Task, Agent, TaskStatus } from "./src/types";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory state for demo purposes
  let agents: Agent[] = [...INITIAL_AGENTS];
  let tasks: Task[] = [];
  let company = { ...INITIAL_COMPANY };

  // API Routes
  app.get("/api/agents", (req, res) => {
    res.json(agents);
  });

  app.get("/api/company", (req, res) => {
    res.json(company);
  });

  app.get("/api/tasks", (req, res) => {
    res.json(tasks);
  });

  app.post("/api/generate-tasks", (req, res) => {
    // Basic Task Generation Engine logic
    const newTasks: Task[] = [];
    
    // Map goals to tasks
    company.goals.short_term.forEach((goal, index) => {
      // Assign to PM first
      const pmTask: Task = {
        id: `task_pm_${Date.now()}_${index}`,
        title: `Plan: ${goal}`,
        description: `Create a detailed execution plan for the goal: ${goal}`,
        assigned_to: "agent_pm",
        status: "pending",
        priority: "high",
        dependencies: [],
        inputs: [goal],
        outputs: ["Execution Plan"]
      };
      newTasks.push(pmTask);

      // Assign to Engineer dependent on PM
      const engTask: Task = {
        id: `task_eng_${Date.now()}_${index}`,
        title: `Implement: ${goal}`,
        description: `Execute the technical components for: ${goal}`,
        assigned_to: "agent_engineer",
        status: "pending",
        priority: "medium",
        dependencies: [pmTask.id],
        inputs: ["Execution Plan"],
        outputs: ["Working Feature"]
      };
      newTasks.push(engTask);
    });

    tasks = [...tasks, ...newTasks];
    res.json(newTasks);
  });

  app.post("/api/execute", (req, res) => {
    // Execution Engine logic
    let updated = false;
    tasks = tasks.map(task => {
      if (task.status === 'pending') {
        const depsMet = task.dependencies.every(depId => 
          tasks.find(t => t.id === depId)?.status === 'completed'
        );
        if (depsMet) {
          updated = true;
          return { ...task, status: 'in_progress' };
        }
      }
      if (task.status === 'in_progress') {
        // Simulate execution
        updated = true;
        return { ...task, status: 'completed' };
      }
      return task;
    });
    res.json({ updated, tasks });
  });

  app.get("/api/kpi", (req, res) => {
    const reports = agents.map(agent => ({
      agent_id: agent.id,
      timestamp: Date.now(),
      kpis: agent.kpis.map(kpi => ({
        name: kpi.name,
        score: Math.floor(Math.random() * 100),
        status: Math.random() > 0.3 ? 'on_track' : 'at_risk'
      }))
    }));
    res.json(reports);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

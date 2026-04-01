import { Agent, Task, Company } from './types';

export const INITIAL_AGENTS: Agent[] = [
  {
    id: "agent_coo",
    name: "Alex",
    role: "COO",
    description: "Chief Operating Officer focused on operational efficiency and resource allocation.",
    responsibilities: ["Optimize workflows", "Manage resources", "Ensure cross-departmental alignment"],
    inputs: ["Company goals", "Resource reports"],
    outputs: ["Operational plans", "Efficiency reports"],
    kpis: [{ name: "Operational Efficiency", metric: "Workflow completion rate", target: 95 }],
    dependencies: ["agent_cto", "agent_cmo"],
    decision_scope: "strategic"
  },
  {
    id: "agent_cto",
    name: "Sarah",
    role: "CTO",
    description: "Chief Technology Officer leading technical strategy and infrastructure.",
    responsibilities: ["Define tech stack", "Oversee engineering", "Manage technical debt"],
    inputs: ["Product requirements", "System logs"],
    outputs: ["Technical roadmap", "Architecture diagrams"],
    kpis: [{ name: "System Uptime", metric: "Availability %", target: 99.9 }],
    dependencies: [],
    decision_scope: "strategic"
  },
  {
    id: "agent_cmo",
    name: "Marcus",
    role: "CMO",
    description: "Chief Marketing Officer driving brand growth and market positioning.",
    responsibilities: ["Brand strategy", "Campaign management", "Market research"],
    inputs: ["Market trends", "Customer feedback"],
    outputs: ["Marketing plan", "Campaign assets"],
    kpis: [{ name: "Customer Acquisition Cost", metric: "CAC in USD", target: 50 }],
    dependencies: ["agent_data_analyst"],
    decision_scope: "strategic"
  },
  {
    id: "agent_sales_lead",
    name: "Elena",
    role: "Sales Lead",
    description: "Driving revenue growth and managing client relationships.",
    responsibilities: ["Lead generation", "Closing deals", "Sales forecasting"],
    inputs: ["Marketing leads", "Product updates"],
    outputs: ["Sales reports", "Customer contracts"],
    kpis: [{ name: "Revenue Growth", metric: "Monthly Recurring Revenue", target: 100000 }],
    dependencies: ["agent_cmo"],
    decision_scope: "tactical"
  },
  {
    id: "agent_pm",
    name: "David",
    role: "Product Manager",
    description: "Bridging the gap between business goals and engineering execution.",
    responsibilities: ["Product discovery", "Backlog grooming", "User story definition"],
    inputs: ["Customer needs", "Market analysis"],
    outputs: ["Product specs", "Feature roadmap"],
    kpis: [{ name: "Feature Adoption", metric: "Active users per feature", target: 70 }],
    dependencies: ["agent_cto", "agent_cmo"],
    decision_scope: "tactical"
  },
  {
    id: "agent_engineer",
    name: "Jordan",
    role: "Engineer",
    description: "Building and maintaining high-quality software solutions.",
    responsibilities: ["Feature development", "Bug fixing", "Code reviews"],
    inputs: ["Technical specs", "Bug reports"],
    outputs: ["Source code", "Documentation"],
    kpis: [{ name: "Code Quality", metric: "Bug density", target: 0.1 }],
    dependencies: ["agent_pm"],
    decision_scope: "execution"
  },
  {
    id: "agent_data_analyst",
    name: "Sophia",
    role: "Data Analyst",
    description: "Extracting insights from data to drive informed decision-making.",
    responsibilities: ["Data visualization", "Statistical analysis", "Reporting"],
    inputs: ["Raw data", "Business questions"],
    outputs: ["Dashboards", "Insight reports"],
    kpis: [{ name: "Insight Accuracy", metric: "Confidence interval", target: 95 }],
    dependencies: ["agent_cto"],
    decision_scope: "execution"
  },
  {
    id: "agent_customer_success",
    name: "Liam",
    role: "Customer Success",
    description: "Ensuring customers achieve their desired outcomes with the product.",
    responsibilities: ["Onboarding", "Churn reduction", "Support"],
    inputs: ["Customer issues", "Usage data"],
    outputs: ["Success plans", "Support tickets"],
    kpis: [{ name: "Net Promoter Score", metric: "NPS", target: 50 }],
    dependencies: ["agent_pm", "agent_engineer"],
    decision_scope: "execution"
  }
];

export const INITIAL_COMPANY: Company = {
  vision: "To become the global leader in autonomous business operations.",
  mission: "Empowering organizations through a multi-agent AI workforce.",
  goals: {
    short_term: ["Launch MVP", "Acquire first 10 enterprise clients"],
    mid_term: ["Scale to 100 agents", "Achieve $1M ARR"],
    long_term: ["Full autonomous company management"]
  },
  resources: {
    tools: ["Gemini API", "Vector DB", "React", "Express"],
    data_sources: ["Internal CRM", "Market APIs", "User Logs"],
    infrastructure: ["Cloud Run", "Firestore"]
  }
};

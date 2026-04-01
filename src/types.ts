export type DecisionScope = 'strategic' | 'tactical' | 'execution';
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'blocked';
export type Priority = 'low' | 'medium' | 'high';
export type MessageType = 'request' | 'response' | 'update';

export interface KPI {
  name: string;
  metric: string;
  target: number;
  current?: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  responsibilities: string[];
  inputs: string[];
  outputs: string[];
  kpis: KPI[];
  dependencies: string[];
  decision_scope: DecisionScope;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assigned_to: string;
  status: TaskStatus;
  priority: Priority;
  dependencies: string[];
  inputs: string[];
  outputs: string[];
  logs?: string[];
}

export interface Company {
  vision: string;
  mission: string;
  goals: {
    short_term: string[];
    mid_term: string[];
    long_term: string[];
  };
  resources: {
    tools: string[];
    data_sources: string[];
    infrastructure: string[];
  };
}

export interface Message {
  from: string;
  to: string;
  type: MessageType;
  payload: any;
  timestamp: number;
}

export interface KPIReport {
  agent_id: string;
  timestamp: number;
  kpis: {
    name: string;
    score: number;
    status: 'on_track' | 'at_risk' | 'behind';
  }[];
}

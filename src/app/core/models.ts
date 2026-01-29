export type TaskState =
  | 'PENDING'
  | 'READY'
  | 'RUNNING'
  | 'BLOCKED'
  | 'COMPLETED'
  | 'ERRORED';

export interface Task {
  id: string;
  name: string;
  state: TaskState;
}

export interface ChatMessage {
  role: 'system' | 'user';
  content: string;
}

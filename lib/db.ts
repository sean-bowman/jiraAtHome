import path from 'path';
import fs from 'fs';

interface AppState {
  tasks?: Record<string, unknown>;
  taskOrder?: string[];
  topLevel?: string[];
  sprints?: unknown[];
  allPeople?: string[];
}

const dataDir = path.join(process.cwd(), 'data');
const statePath = path.join(dataDir, 'planner.json');

function readFile(): Record<string, string> {
  if (!fs.existsSync(statePath)) return {};
  return JSON.parse(fs.readFileSync(statePath, 'utf-8')) as Record<string, string>;
}

function writeFile(data: Record<string, string>): void {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(statePath, JSON.stringify(data), 'utf-8');
}

export function loadState(): AppState {
  const store = readFile();
  const result: AppState = {};

  if (store['tasks_state']) {
    const parsed = JSON.parse(store['tasks_state']) as AppState;
    result.tasks = parsed.tasks;
    result.taskOrder = parsed.taskOrder;
    result.topLevel = parsed.topLevel;
    result.allPeople = parsed.allPeople;
  }
  if (store['sprints_state']) {
    result.sprints = JSON.parse(store['sprints_state']) as unknown[];
  }
  return result;
}

export function saveState(body: AppState): void {
  const store = readFile();
  store['tasks_state'] = JSON.stringify({
    tasks: body.tasks,
    taskOrder: body.taskOrder,
    topLevel: body.topLevel,
    allPeople: body.allPeople ?? [],
  });
  store['sprints_state'] = JSON.stringify(body.sprints ?? []);
  writeFile(store);
}

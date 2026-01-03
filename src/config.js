import Conf from 'conf';

const config = new Conf({ projectName: 'nlsh' });
const MAX_HISTORY = 8;

export function getApiKey() {
  return process.env.GROQ_API_KEY || config.get('groqApiKey');
}

export function setApiKey(key) {
  config.set('groqApiKey', key);
}

export function clearApiKey() {
  config.delete('groqApiKey');
}

export function getConfigPath() {
  return config.path;
}

export function getHistory() {
  return config.get('history', []);
}

export function addHistoryEntry(entry) {
  const history = getHistory();
  history.push(entry);
  while (history.length > MAX_HISTORY) history.shift();
  config.set('history', history);
}

export function clearHistory() {
  config.set('history', []);
}

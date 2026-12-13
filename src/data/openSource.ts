import type { OpenSourceContribution } from '../types/index';

export const openSourceData: OpenSourceContribution[] = [
  {
    id: 'mem0',
    project: 'mem0',
    repoUrl: 'https://github.com/mem0ai/mem0',
    stars: '69k',
    summary: 'Universal memory layer for AI agents. Added a Baidu vector store provider to the TypeScript SDK.'
  },
  {
    id: 'code-review-graph',
    project: 'code-review-graph',
    repoUrl: 'https://github.com/tirth8205/code-review-graph',
    stars: '33k',
    summary: 'Local-first code intelligence graph for MCP and CLI. Added MiMo Code as a supported platform.'
  },
  {
    id: 'intellagent',
    project: 'intellagent',
    repoUrl: 'https://github.com/plurai-ai/intellagent',
    stars: '1.3k',
    summary: 'Framework for diagnosing and optimizing agents with simulated interactions. Added Ollama tool-calling support and expanded the test suite.'
  }
];

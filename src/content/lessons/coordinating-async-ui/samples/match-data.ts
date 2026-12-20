import type { ComponentType } from 'react'
import { PossessionChart } from './chart'

export type Score = { home: string; away: string; homeGoals: number; awayGoals: number }
export type Lineups = { home: string[]; away: string[] }
export type Comment = { minute: number; text: string }
export type Stats = { possession: [number, number]; shots: [number, number] }
export type Match = { id: string; title: string }

export const matches: Match[] = [
  { id: 'm1', title: 'Rovers v United' },
  { id: 'm2', title: 'City v Athletic' },
]

const scores: Record<string, Score> = {
  m1: { home: 'Rovers', away: 'United', homeGoals: 2, awayGoals: 1 },
  m2: { home: 'City', away: 'Athletic', homeGoals: 0, awayGoals: 0 },
}
const lineups: Record<string, Lineups> = {
  m1: { home: ['Okafor', 'Byrne', 'Silva'], away: ['Hughes', 'Tanaka', 'Moreau'] },
  m2: { home: ['Kowalski', 'Adeyemi', 'Lund'], away: ['Ferreira', 'Doyle', 'Nakamura'] },
}
const commentary: Record<string, Comment[]> = {
  m1: [{ minute: 12, text: 'Silva scores for Rovers.' }, { minute: 40, text: 'Tanaka heads in for United.' }],
  m2: [{ minute: 5, text: 'Kick-off at the City Ground.' }],
}
const stats: Record<string, Stats> = {
  m1: { possession: [55, 45], shots: [9, 6] },
  m2: { possession: [48, 52], shots: [3, 4] },
}

/** How long the server takes for each part, in milliseconds, and what it was asked, in order. Tests change these. */
export const server = { score: 300, lineups: 500, commentary: 900, stats: 700, chart: 600, commentaryFails: false, asked: [] as string[] }

function answer<T>(what: string, ms: number, value: T, fails = false): Promise<T> {
  server.asked.push(what)
  return new Promise((resolve, reject) => setTimeout(() => (fails ? reject(new Error(`${what} failed`)) : resolve(value)), ms))
}

export const fetchScore = (id: string) => answer(`score ${id}`, server.score, scores[id]!)
export const fetchLineups = (id: string) => answer(`lineups ${id}`, server.lineups, lineups[id]!)
export const fetchCommentary = (id: string) => answer(`commentary ${id}`, server.commentary, commentary[id]!, server.commentaryFails)
export const fetchStats = (id: string) => answer(`stats ${id}`, server.stats, stats[id]!)

/** The chart's code, which the page loads only when it needs it. */
export const loadChart = () => answer<{ default: ComponentType<{ stats: Stats }> }>('chart code', server.chart, { default: PossessionChart })

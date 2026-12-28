import 'server-only'
import type { Report } from '@/lib/checks/types'
import { readJson } from './store'

export const getReport = async (id: string) => /^[a-f0-9]{32}$/.test(id) ? readJson<Report>(`reports/${id}.json`) : undefined

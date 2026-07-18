import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Metric } from '../../types'

export interface TrendPoint {
  date: string
  value: number
}

function formatShortDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function formatValue(value: number, metric: Metric): string {
  return metric === 'hold' ? `${value}s` : `${value}`
}

function TooltipContent({
  active,
  payload,
  metric,
}: {
  active?: boolean
  payload?: Array<{ payload: TrendPoint }>
  metric: Metric
}) {
  if (!active || !payload || payload.length === 0) return null
  const point = payload[0].payload
  return (
    <div className="rounded-[2px] border border-border bg-surface px-2 py-1.5 font-mono text-[11px]">
      <p className="text-text-muted">{formatShortDate(point.date)}</p>
      <p className="tabular-nums font-bold text-primary">{formatValue(point.value, metric)}</p>
    </div>
  )
}

export function TrendChart({ data, target, metric }: { data: TrendPoint[]; target: number; metric: Metric }) {
  if (data.length < 2) {
    return (
      <div className="flex h-[140px] items-center justify-center rounded-[3px] border border-border-dim bg-base px-4 text-center">
        <p className="font-mono text-[11px] text-text-disabled">
          Log a few more sessions to see your trend here.
        </p>
      </div>
    )
  }

  const chartData = data.map((point) => ({ ...point, dateLabel: formatShortDate(point.date) }))

  return (
    <div className="h-[140px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
          <CartesianGrid stroke="#1A1B1F" strokeDasharray="2 4" vertical={false} />
          <XAxis
            dataKey="dateLabel"
            stroke="#4A4D55"
            tick={{ fill: '#6E727B', fontSize: 9, fontFamily: 'JetBrains Mono, monospace' }}
            tickLine={false}
            axisLine={{ stroke: '#23252B' }}
            minTickGap={24}
          />
          <YAxis
            stroke="#4A4D55"
            tick={{ fill: '#6E727B', fontSize: 9, fontFamily: 'JetBrains Mono, monospace' }}
            tickLine={false}
            axisLine={false}
            width={28}
          />
          <ReferenceLine y={target} stroke="#05D9E8" strokeDasharray="3 3" strokeOpacity={0.5} />
          <Tooltip content={<TooltipContent metric={metric} />} cursor={{ stroke: '#2A2C33' }} />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#FCEE0A"
            strokeWidth={2}
            strokeLinecap="round"
            dot={{ r: 3, fill: '#FCEE0A', strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#FCEE0A' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

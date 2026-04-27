"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const weeklyMinutes = [
  { day: "Mon", minutes: 35, goal: 60 },
  { day: "Tue", minutes: 52, goal: 60 },
  { day: "Wed", minutes: 28, goal: 60 },
  { day: "Thu", minutes: 64, goal: 60 },
  { day: "Fri", minutes: 45, goal: 60 },
  { day: "Sat", minutes: 80, goal: 60 },
  { day: "Sun", minutes: 38, goal: 60 },
]

const lessonsCompleted = [
  { week: "W1", html: 4, python: 2, js: 1 },
  { week: "W2", html: 3, python: 5, js: 2 },
  { week: "W3", html: 2, python: 6, js: 4 },
  { week: "W4", html: 1, python: 7, js: 5 },
]

const xpTrend = [
  { day: "Mon", xp: 180 },
  { day: "Tue", xp: 240 },
  { day: "Wed", xp: 130 },
  { day: "Thu", xp: 320 },
  { day: "Fri", xp: 280 },
  { day: "Sat", xp: 410 },
  { day: "Sun", xp: 320 },
]

const tooltipStyle = {
  background: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: "12px",
  fontSize: "12px",
  color: "var(--popover-foreground)",
}

export function StudyTimeChart() {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={weeklyMinutes} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="studyTimeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.55} />
              <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="day" stroke="var(--muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis stroke="var(--muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "var(--foreground)" }}
            cursor={{ stroke: "var(--chart-1)", strokeWidth: 1, strokeDasharray: "3 3" }}
          />
          <Area
            type="monotone"
            dataKey="minutes"
            name="Minutes"
            stroke="var(--chart-1)"
            strokeWidth={2}
            fill="url(#studyTimeFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function LessonsChart() {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={lessonsCompleted} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="week" stroke="var(--muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis stroke="var(--muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "var(--foreground)" }}
            cursor={{ fill: "var(--muted)", opacity: 0.4 }}
          />
          <Bar dataKey="html" stackId="a" fill="var(--chart-3)" />
          <Bar dataKey="python" stackId="a" fill="var(--chart-1)" />
          <Bar dataKey="js" stackId="a" fill="var(--chart-2)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function XpTrendChart() {
  return (
    <div className="h-44">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={xpTrend} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="day" stroke="var(--muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis stroke="var(--muted-foreground)" tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip
            contentStyle={tooltipStyle}
            labelStyle={{ color: "var(--foreground)" }}
            cursor={{ stroke: "var(--chart-2)", strokeWidth: 1, strokeDasharray: "3 3" }}
          />
          <Line
            type="monotone"
            dataKey="xp"
            stroke="var(--chart-2)"
            strokeWidth={2.5}
            dot={{ r: 3, strokeWidth: 0, fill: "var(--chart-2)" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}


import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Activity } from "lucide-react";

const waveformData = Array.from({ length: 51 }, (_, i) => ({
  time: i,
  voltage: 12 + Math.sin(i * 0.7) * 0.12,
  reference: 12,
}));

export default function WaveformPanel() {
  return (
    <section className="panel waveform-panel">
      <div className="panel-heading">
        <div>
          <div className="panel-title">
            <Activity size={18} />
            <h3>Output Waveform</h3>
          </div>
          <p>Illustrative output voltage · Not measured data</p>
        </div>

        <span className="wave-legend">
          <span />
          OUTPUT VOLTAGE
        </span>
      </div>

      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={waveformData}
            margin={{ top: 10, right: 15, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              stroke="#27272a"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="time"
              stroke="#71717a"
              tick={{ fill: "#a1a1aa", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              label={{
                value: "Time (ms)",
                position: "insideBottom",
                offset: -2,
                fill: "#71717a",
                fontSize: 11,
              }}
            />

            <YAxis
              domain={[11.5, 12.5]}
              stroke="#71717a"
              tick={{ fill: "#a1a1aa", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}V`}
              width={48}
            />

            <Tooltip
              contentStyle={{
                background: "#18181b",
                border: "1px solid #3f3f46",
                borderRadius: "8px",
                color: "#fafafa",
              }}
            />

            <Line
              type="monotone"
              dataKey="reference"
              stroke="#71717a"
              strokeDasharray="5 5"
              dot={false}
              isAnimationActive={false}
            />

            <Line
              type="monotone"
              dataKey="voltage"
              stroke="#38bdf8"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

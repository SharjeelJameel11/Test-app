import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  Area
} from 'recharts';

const CircularProgress = ({ percentage, color }) => {
  const radius = 40;
  const stroke = 6;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <svg height={radius * 2} width={radius * 2}>
      <circle
        stroke="#f3f4f6"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <circle
        stroke={color}
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        r={normalizedRadius}
        cx={radius}
        cy={radius}
        style={{
          transition: 'stroke-dashoffset 0.5s ease',
          transform: 'rotate(-90deg)',
          transformOrigin: '50% 50%',
        }}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy=".3em"
        fontSize="12"
        fill={color}
        fontWeight="bold"
      >
        +{percentage}%
      </text>
    </svg>
  );
};

const StatCard = ({ title, value, percentage, color }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-full flex justify-between items-center gap-3">
      <div>
        <p className="text-[1.2rem] font-[inter] font-medium text-[#0D112666]">{title}</p>
        <p className="text-[1.8rem] font-[inter] font-bold">{value}</p>
        <div
          className=" bg-[#D1FAE4] text-[1.2rem] font-[inter] text-[#166E3F] px-2 py-1 rounded-md"
       
        >
          ↑ +{percentage}%
        </div>
      </div>
      <div>
        <CircularProgress percentage={percentage} color={color} />
      </div>
    </div>
  );
};

const Dashboard = () => {
  const chartData = [
    { day: 'Mon', Applications: 600, Shortlisted: 200, Rejected: 300, OnHold: 100 },
    { day: 'Tue', Applications: 500, Shortlisted: 150, Rejected: 250, OnHold: 100 },
    { day: 'Wed', Applications: 400, Shortlisted: 100, Rejected: 200, OnHold: 100 },
    { day: 'Thu', Applications: 300, Shortlisted: 80, Rejected: 150, OnHold: 70 },
    { day: 'Fri', Applications: 450, Shortlisted: 120, Rejected: 220, OnHold: 110 },
    { day: 'Sat', Applications: 550, Shortlisted: 180, Rejected: 280, OnHold: 90 },
    { day: 'Sun', Applications: 650, Shortlisted: 220, Rejected: 330, OnHold: 100 },
  ];

  const data = [
    { time: '8AM', applications: 4 },
    { time: '9AM', applications: 6 },
    { time: '10AM', applications: 9 },
    { time: '11AM', applications: 5 },
    { time: '12PM', applications: 12 },
    { time: '1PM', applications: 10 },
    { time: '2PM', applications: 7 },
    { time: '3PM', applications: 14 },
    { time: '4PM', applications: 11 },
    { time: '5PM', applications: 8 },
    { time: '6PM', applications: 6 },
    { time: '7PM', applications: 4 },
    { time: '8PM', applications: 2 },
  ];

  return (
    <div className="dashboard grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6 bg-[#f8fafc]">
      <StatCard title="Total Applications" value="5345" percentage={72} color="#FE8F96" />
      <StatCard title="Shortlisted Candidates" value="5345" percentage={60} color="#3b82f6" />
      <StatCard title="Rejected Candidates" value="5345" percentage={14} color="#ef4444" />

      <div className="col-span-full mt-6 bg-white p-4 rounded-xl shadow">
        <h2 className="text-[1.6rem] font-medium mb-4">Statistics of Active Applications</h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }} barSize={20}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Applications" stackId="a" fill="rgba(54, 162, 235, 0.6)" />
            <Bar dataKey="Shortlisted" stackId="a" fill="rgba(255, 206, 86, 0.6)" />
            <Bar dataKey="Rejected" stackId="a" fill="rgba(255, 99, 132, 0.6)" />
            <Bar dataKey="OnHold" stackId="a" fill="rgba(201, 203, 207, 0.6)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="col-span-full mt-6 bg-white p-4 rounded-xl shadow">
        <h2 className="text-[1.6rem] font-medium mb-4">Applications Over Time</h2>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="applications"
              stroke="transparent"
              fill="#FFB596" // Corrected to valid hex color
            />
            <Line
              type="monotone"
              dataKey="applications"
              stroke="#FE8F96"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
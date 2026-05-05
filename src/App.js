import React, { useState } from "react";

const data = {
  leadTime: 5,
  cycleTime: 3,
  bugRate: 0.18,
  deploymentFrequency: 2,
  prThroughput: 12,
};

function getInsights(d) {
  let insights = [];

  if (d.leadTime > 4) {
    insights.push({
      issue: "High lead time",
      reason: "PRs are taking too long to merge",
      action: "Break PRs into smaller chunks",
    });
  }

  if (d.bugRate > 0.15) {
    insights.push({
      issue: "High bug rate",
      reason: "Insufficient testing",
      action: "Increase code reviews & test coverage",
    });
  }

  if (d.deploymentFrequency < 3) {
    insights.push({
      issue: "Low deployment frequency",
      reason: "Large batch releases",
      action: "Deploy smaller changes more frequently",
    });
  }

  return insights;
}

export default function App() {
  const insights = getInsights(data);
  const [hoveredCard, setHoveredCard] = useState(null);

  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    padding: "40px 24px",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  };

  const containerStyle = {
    maxWidth: "1120px",
    margin: "0 auto",
  };

  const headerStyle = {
    marginBottom: "28px",
  };

  const titleStyle = {
    fontSize: "34px",
    fontWeight: "700",
    margin: "0 0 10px 0",
    color: "#0f172a",
    letterSpacing: "-0.02em",
  };

  const subtitleStyle = {
    fontSize: "15px",
    color: "#64748b",
    margin: 0,
    lineHeight: "1.6",
  };

  const sectionStyle = {
    marginBottom: "36px",
  };

  const sectionTitleStyle = {
    fontSize: "22px",
    fontWeight: "700",
    margin: "0 0 16px 0",
    color: "#0f172a",
  };

  const baseCardStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.06)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  const getHoverStyle = (key) => ({
    transform: hoveredCard === key ? "scale(1.02)" : "scale(1)",
    boxShadow:
      hoveredCard === key
        ? "0 14px 30px rgba(15, 23, 42, 0.12)"
        : "0 6px 18px rgba(15, 23, 42, 0.06)",
  });

  const overallHealth =
    insights.length >= 3 ? "Needs Attention" : insights.length === 2 ? "Fair" : "Good";

  const overallHealthColor =
    overallHealth === "Needs Attention"
      ? "#ef4444"
      : overallHealth === "Fair"
      ? "#3b82f6"
      : "#22c55e";

  const healthCardStyle = {
    ...baseCardStyle,
    padding: "22px 24px",
    marginBottom: "32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
  };

  const metricGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
    gap: "16px",
  };

  const metricLabelStyle = {
    fontSize: "14px",
    color: "#64748b",
    marginBottom: "12px",
    fontWeight: "600",
  };

  const metricValueStyle = {
    fontSize: "30px",
    fontWeight: "700",
    margin: "0 0 8px 0",
    color: "#0f172a",
  };

  const metricFootStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
  };

  const metricUnitStyle = {
    fontSize: "13px",
    color: "#94a3b8",
  };

  const trendStyle = {
    fontSize: "15px",
    fontWeight: "700",
  };

  const insightGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
  };

  const issueStyle = {
    fontSize: "18px",
    fontWeight: "700",
    margin: "0 0 14px 0",
    color: "#0f172a",
  };

  const textLabelStyle = {
    fontWeight: "600",
    color: "#0f172a",
  };

  const textStyle = {
    margin: "0 0 10px 0",
    fontSize: "14px",
    lineHeight: "1.7",
    color: "#475569",
  };

  const metrics = [
    {
      label: "Lead Time",
      value: data.leadTime,
      unit: "days",
      trend: "↑",
      trendColor: "#ef4444",
      accent: "#ef4444",
    },
    {
      label: "Cycle Time",
      value: data.cycleTime,
      unit: "days",
      trend: "→",
      trendColor: "#3b82f6",
      accent: "#3b82f6",
    },
    {
      label: "Bug Rate",
      value: `${data.bugRate * 100}%`,
      unit: "quality signal",
      trend: "↑",
      trendColor: "#ef4444",
      accent: "#ef4444",
    },
    {
      label: "Deployment Frequency",
      value: data.deploymentFrequency,
      unit: "/month",
      trend: "↓",
      trendColor: "#ef4444",
      accent: "#ef4444",
    },
    {
      label: "PR Throughput",
      value: data.prThroughput,
      unit: "pull requests",
      trend: "↑",
      trendColor: "#22c55e",
      accent: "#22c55e",
    },
  ];

  const insightBorderColors = ["#ef4444", "#ef4444", "#3b82f6"];

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <div style={headerStyle}>
          <h1 style={titleStyle}>Developer Productivity Dashboard</h1>
          <p style={subtitleStyle}>
            A simple overview of engineering delivery metrics and recommended
            actions.
          </p>
        </div>

        <div style={sectionStyle}>
          <div style={healthCardStyle}>
            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#64748b",
                  marginBottom: "8px",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                }}
              >
                Overall Health
              </div>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  color: "#0f172a",
                  marginBottom: "6px",
                }}
              >
                {overallHealth}
              </div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#64748b",
                }}
              >
                Based on current delivery metrics and insight signals
              </div>
            </div>

            <div
              style={{
                minWidth: "64px",
                height: "64px",
                borderRadius: "50%",
                backgroundColor: `${overallHealthColor}18`,
                color: overallHealthColor,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: "700",
              }}
            >
              {overallHealth === "Good" ? "↑" : overallHealth === "Fair" ? "→" : "↓"}
            </div>
          </div>
        </div>

        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Metrics</h2>
          <div style={metricGridStyle}>
            {metrics.map((metric, index) => (
              <div
                key={metric.label}
                onMouseEnter={() => setHoveredCard(`metric-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  ...baseCardStyle,
                  ...getHoverStyle(`metric-${index}`),
                  padding: "20px",
                  borderTop: `4px solid ${metric.accent}`,
                }}
              >
                <div style={metricLabelStyle}>{metric.label}</div>
                <p style={metricValueStyle}>{metric.value}</p>
                <div style={metricFootStyle}>
                  <span style={metricUnitStyle}>{metric.unit}</span>
                  <span style={{ ...trendStyle, color: metric.trendColor }}>
                    {metric.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={sectionStyle}>
          <h2 style={sectionTitleStyle}>Insights & Actions</h2>
          <div style={insightGridStyle}>
            {insights.map((i, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredCard(`insight-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  ...baseCardStyle,
                  ...getHoverStyle(`insight-${index}`),
                  padding: "20px",
                  borderLeft: `5px solid ${
                    insightBorderColors[index] || "#3b82f6"
                  }`,
                }}
              >
                <h3 style={issueStyle}>{i.issue}</h3>
                <p style={textStyle}>
                  <span style={textLabelStyle}>Reason:</span> {i.reason}
                </p>
                <p style={{ ...textStyle, marginBottom: 0 }}>
                  <span style={textLabelStyle}>Suggested Action:</span> {i.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

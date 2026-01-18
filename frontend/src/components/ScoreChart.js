import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const ScoreChart = ({ label, value }) => {
  const data = {
    labels: [label, "Remaining"],
    datasets: [
      {
        data: [value, 100 - value],
        backgroundColor: ["#4f46e5", "#e5e7eb"],
      },
    ],
  };

  return <Doughnut data={data} />;
};

export default ScoreChart;

import "./Legend.css";
import "./LastUpdated.css";

export default function LastUpdated({ time }) {
  return <div className="updateTime">Weather Updated: {time} UTC</div>;
}

import "./Legend.css";

export default function Legend() {
  return (
    <div className="legend">
      <h4>Flight Rules</h4>

      <div>
        <span className="dot vfr"></span> VFR
      </div>
      <div>
        <span className="dot mvfr"></span> MVFR
      </div>
      <div>
        <span className="dot ifr"></span> IFR
      </div>
      <div>
        <span className="dot lifr"></span> LIFR
      </div>
    </div>
  );
}

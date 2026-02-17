import "./section.css";
import logo from "./assets/react.svg";

function Section() {
  return (
    <div className="section">
      <img src={logo} alt="logo" />
      <h2>React</h2>
      <p>The library for web and native user interfaces</p>
      <div className="margin">
        <div className="buttons">
          <button className="btn-1">Learn React</button>
          <button className="btn-2">API Reference</button>
        </div>
      </div>
    </div>
  );
}
export default Section;

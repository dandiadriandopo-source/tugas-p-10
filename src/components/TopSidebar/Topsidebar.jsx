import logoPetik from "../../../public/petik-logo.jpg";
import "./Topsidebar.css";

const Topsidebar = () => {
  return (
    <div>
      <div className="logo">
        <img src={logoPetik} alt="logo-petik" />
      </div>
    </div>
  );
};

export default Topsidebar;

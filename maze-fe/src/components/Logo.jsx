import "../styles/Logo.css";
import logoImage from "../assets/logoNoBackground.png";

function Logo() {
  return (
    <div className="logo">
      <div className="logo-ring" />
      <img
        src={logoImage}
        className="logo-image"
        alt="Logo of the maze with the letters spelling out Amazing Journey"
      />
      <p className="logo-hint">Infinite paths, minimalist design</p>
    </div>
  );
}

export default Logo;

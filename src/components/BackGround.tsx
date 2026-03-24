import "../style/mainComponent/Background.css";
import MaskGroup from "./MaskGroup";
export default function Background() {
  return (
    <>
      <div className="hero-background">
        <img
          className="hero-bg-image"
          src="/Images/Container.png"
        />
        <div className="hero-overlay"></div>
      </div>
      <MaskGroup />
    </>
  );
}

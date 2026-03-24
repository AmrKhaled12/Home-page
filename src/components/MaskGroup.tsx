import "../style/mainComponent/MaskGroup.css";
import SignIn from "./SignIn";
export default function MaskGroup() {
  return (
    <>
      <div className="hero-mask">

      <div className="hero-mask-gradient">
        <img className="mask-Img" src="/Images/Mask_Group.png"/>
      </div>

      <SignIn />

    </div>
    </>
  );
}

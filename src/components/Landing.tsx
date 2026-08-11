import { PropsWithChildren } from "react";
import SocialIcons from "./SocialIcons";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              AYUSH
              <br />
              <span>DUTTA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>CS &amp; IT Student</h3>
            <h2 className="landing-info-h2 landing-h2-outline">
              DEVELOPER
            </h2>
            <h2>ENGINEER</h2>
          </div>
        </div>
        {children}
        <SocialIcons />
      </div>
    </>
  );
};

export default Landing;

import { useCallback, useState } from "react";
import HireModal from "./HireModal";
import "./styles/CallToAction.css";

const CallToAction = () => {
  const [hiring, setHiring] = useState(false);
  const close = useCallback(() => setHiring(false), []);

  return (
    <div className="cta-section">
      {hiring && <HireModal onClose={close} />}
      <div className="cta-buttons">
        <a href="/Imad_ELMIRI.pdf" target="_blank" rel="noopener noreferrer" className="cta-btn cta-btn-play" data-cursor="disable">
          View CV →
        </a>
        <button type="button" className="cta-btn cta-btn-hire" data-cursor="disable" onClick={() => setHiring(true)}>
          Hire Me →
        </button>
      </div>
    </div>
  );
};

export default CallToAction;

import { useIdleTimer } from "react-idle-timer";
import { FaRegClock } from "react-icons/fa";

function IdleTimerComponent({ onIdle, onActive }) {
  useIdleTimer({
    timeout: 60 * 1000,
    throttle: 500,
    onIdle,
    onActive,
  });

  return (
    <div className="activity-indicator">
      <FaRegClock />
      <span>Контроль активності увімкнено</span>
    </div>
  );
}

export default IdleTimerComponent;

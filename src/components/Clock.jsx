import { useClock } from "@/hooks/useClock";

const Clock = ({ className = "" }) => {
  const time = useClock();
  return <time className={className}>{time}</time>;
};

export default Clock;

import { useState } from 'react';
import StatelessComponent from './StatelessComponent';

function StatefulComponent() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrease = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <StatelessComponent
      count={count}
      onIncrease={handleIncrease}
      onDecrease={handleDecrease}
      onReset={handleReset}
    />
  );
}

export default StatefulComponent;
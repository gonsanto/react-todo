import './Spinner.css';
import { constants } from '../../constants';
const { spinnerClassName, overlayClassName } = constants;

const Spinner = () => {
  return (
    <div className={overlayClassName}>
      <p>Loading todos...</p>
      <div className={spinnerClassName}></div>
    </div>
  );
};

export default Spinner;

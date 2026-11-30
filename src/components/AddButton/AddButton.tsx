import "./AddButton.css";
import { useFormStatus } from "react-dom";

import { constants } from "../../constants";
const {
    addButtonClassName,
    addButtonAriaLabel,
    addButtonText,
    addButtonPendingText,
} = constants;

const AddButton = () => {
    const { pending } = useFormStatus();

    return (
        <button
            className={addButtonClassName}
            type="submit"
            disabled={pending}
            aria-label={addButtonAriaLabel}
        >
            {pending ? addButtonPendingText : addButtonText}
        </button>
    );
};

export default AddButton;
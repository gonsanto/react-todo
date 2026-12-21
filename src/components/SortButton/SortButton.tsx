import './SortButton.css';
import type { SortBy } from '../../sortTodos';
import { constants } from '../../constants';
const { sortButtonText, sortButtonClassName, sortButtonAriaLabel } = constants;

type Props = {
    sort: SortBy;
    onSortChange: (next: SortBy) => void;
};

const SortButton = ({ sort, onSortChange }: Props) => {
    return (
        <>
            <div
                className={sortButtonClassName}
            >
                <span>
                    {sortButtonText}
                </span>
                <select
                    value={sort}
                    onChange={(e) => onSortChange(e.target.value)}
                    aria-label={sortButtonAriaLabel}
                >
                    <option value="none">none</option>
                    <option value="due_date">due date</option>
                    <option value="name">name</option>
                </select>
            </div>
        </>
    );
};

export default SortButton;

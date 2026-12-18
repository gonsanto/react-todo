import './FilterButton.css';
import type { FilterBy } from '../../filterTodos';
import { constants } from '../../constants';
const { filterButtonText, filterButtonClassName, filterButtonAriaLabel } = constants;

type Props = {
    filter: FilterBy;
    onFilterChange: (next: FilterBy) => void;
};

const SortButton = ({ filter, onFilterChange }: Props) => {
    return (
        <>
            <div
                className={filterButtonClassName}
            >
                <span>
                    {filterButtonText}
                </span>
                <select
                    value={filter}
                    onChange={(e) => onFilterChange(e.target.value)}
                    aria-label={filterButtonAriaLabel}
                >
                    <option value="none">none</option>
                    <option value="done">done</option>
                    <option value="undone">undone</option>
                </select>
            </div>
        </>
    );
};

export default SortButton;

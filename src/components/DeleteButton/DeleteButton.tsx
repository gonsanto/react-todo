import './DeleteButton.css'
import { useFormStatus } from 'react-dom'

import { constants } from '../../constants'
const { 
    deleteButtonText, 
    deleteButtonClassName,
    deleteButtonAriaLabel 
} = constants

const DeleteButton = () => {
    const { pending } = useFormStatus()

    return (
            <button
                className={deleteButtonClassName}
                type='submit'
                disabled={pending}
                aria-label={deleteButtonAriaLabel}
            >
                {deleteButtonText}
            </button>
    )
}

export default DeleteButton
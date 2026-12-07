import './ErrorMessage.css'
import { constants } from '../../constants'
const { errorMessageClassName } = constants

type Props = {
    errors: (string | null | undefined)[]
}

const ErrorMessage = ({ errors }: Props) => {
    const hasErrors = errors.some(Boolean) // check if any of the elements inside errors are valid
    if (!hasErrors) return null            // if none are valid

    return (
        <div className={errorMessageClassName} role={"alert"}>
            {errors.map((error, index) => {
                if (!error) return null;
                return <p key={index}>{error}</p>
            })}
        </div>
    )
}

export default ErrorMessage
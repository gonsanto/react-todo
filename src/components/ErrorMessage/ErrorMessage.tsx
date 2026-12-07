import './ErrorMessage.css'
import { constants } from '../../constants'
const { errorMessageClassName } = constants

type Props = {
    errors: (string | null | undefined)[]
}

const ErrorMessage = ({ errors }: Props) => {
    const activeErrors = errors.filter(Boolean) as string[]

    if (activeErrors.length === 0) return null

    return (
        <div className={errorMessageClassName} role={"alert"}>
            {activeErrors.map((error, index) => (
                <p key={index}>{error}</p>
            ))}
        </div>
    )
}

export default ErrorMessage
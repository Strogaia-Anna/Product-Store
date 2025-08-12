export const IconSwitch = (props) => {
    let {icon, onSwitch} = props;
    const handleClick = evt => {
        onSwitch(evt.currentTarget.textContent);
    }

    return (
        <span className="material-icons" onClick={handleClick}>
            {icon}
        </span>
    )
}
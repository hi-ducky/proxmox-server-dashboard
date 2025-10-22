import './ServerCard.css';

function ServerCard(props) {
    return (
        <div className="server-card">
            <h3>{props.title}</h3>
            <p className="stat-value">{props.value}</p>
            <p className="stat-label">{props.label}</p>
        </div>
    );
}

export default ServerCard;
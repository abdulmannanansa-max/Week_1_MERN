
function Card({ title, description, technology }) {
    return (
        <div className="card">
            <h3>{title}</h3>
            <p>{description}</p>
            <small>{technology}</small>
        </div>
    );
}

export default Card;

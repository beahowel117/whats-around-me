
const Card = ({ species }) => {

    return (
        <div className="card">
            <h2>{species.name}</h2>
            <p>{species.scientificName}</p>
            <p>{species.type}</p>
            <p>{species.count}</p>
        </div>
    )
 }

export default Card
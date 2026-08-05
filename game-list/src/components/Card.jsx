function Card ({ juegos, mostrarDescripcion, toggleDescripcion}) {
    return (
        <div className="card">
            <img src={juegos.imagen} alt={juegos.titulo} className="card-img" />
            <h2>{juegos.titulo}</h2>
            <button onClick={toggleDescripcion}>
                {mostrarDescripcion ? "Ocultar descripcion" : "Mostrar descripcion"}
            </button>
            {mostrarDescripcion && <p className="card-des">{juegos.descripcion}</p>}

        </div>
    );
}

export default Card;
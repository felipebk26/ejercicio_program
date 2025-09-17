function MyComponent({ titulo, descripcion, activo = false }) {
  return (
    <div className={`tarjeta ${active ? 'activa' : ''}`}>
      <h1>{titulo}</h1>
      <p>{descripcion}</p>
      {activo && (
        <span className="badge">123abc</span>
      )}
    </div>
  );
}

export default MyComponent
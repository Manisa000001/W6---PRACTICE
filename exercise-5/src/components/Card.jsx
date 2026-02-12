export  function Card({ person }) {
  return (
    <div className="card">
      <img src={person.image.src} alt={person.image.alt} />
      <h2>{person.name}</h2>
    </div>
  );
}
export default Card; 
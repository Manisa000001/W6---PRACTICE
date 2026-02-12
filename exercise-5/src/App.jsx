import Card from "./components/Card";
import { PEOPLE } from "./data.js";
import "./index.css";



function App() {
  return (
    <>
      <h1>model and artist</h1>
      <div className="card-container">
      {PEOPLE.map((person) => (
        <Card key={person.id} person={person}  />
      ))}
      </div>
    </>
  );
}

export default App;

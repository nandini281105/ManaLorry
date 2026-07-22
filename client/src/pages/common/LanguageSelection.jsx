import { useNavigate } from "react-router-dom";

function LanguageSelection() {

  const navigate = useNavigate();

  return (
    <div className="container text-center mt-5">

      <h1>🚛 Mana Lorry</h1>

      <h3 className="mt-4">
        Select Language / భాషను ఎంచుకోండి
      </h3>

      <button
        className="btn btn-primary mt-4 me-3"
        onClick={() => navigate("/login")}
      >
        English
      </button>

      <button
        className="btn btn-success mt-4"
        onClick={() => navigate("/login")}
      >
        తెలుగు
      </button>

    </div>
  );
}

export default LanguageSelection;
import { useNavigate } from "react-router-dom";
import image from "../assets/Contact6.jpg" 

const Contact6 = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Este es Contacto de esta parte</h2>

      <button onClick={() => navigate("/")}>
        Volver
      </button>

        <img src={image} alt="Imagen contacto6" width="600" />
        
    </div>
  );
};

export default Contact6;
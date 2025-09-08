import { useState } from "react";
import logo from "./assets/logo.png";

interface InfoProps {
  title: string;
  rGasolina: string | number;
  rAlcool: string | number;
}

function App() {
  const [gasolinaPreco, setGasolinaPreco] = useState(null);
  const [alcoolPreco, setAlcoolPreco] = useState(null);
  const [resultado, setResultado] = useState<InfoProps>();

  function CalcularCustoBeneficio(event) {
    event.preventDefault();

    const gasolina = parseFloat(gasolinaPreco);
    const alcool = parseFloat(alcoolPreco);

    if (isNaN(gasolina) || isNaN(alcool)) {
      alert("Por favor, preencha os preços corretamente.");
      return;
    }

    if (alcool / gasolina < 0.7) {
      setResultado({
        title: "Compensar usar Álcool",
        rGasolina: gasolina,
        rAlcool: alcool,
      });
    } else {
      setResultado({
        title: "Compensar usar Gasolina",
        rGasolina: gasolina,
        rAlcool: alcool,
      });
    }
  }

  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center p-4">
      <main className="bg-gray-800 p-8 rounded-xl shadow-2xl flex flex-col items-center max-w-sm w-full space-y-6">
        <div className="bg-gray-700 rounded-full p-4">
          <img src={logo} alt="Logo da empresa" className="w-38 h-38" />
        </div>

        <h1 className="text-white text-2xl font-semibold">
          Qual tem o melhor custo-benefício?
        </h1>

        <form
          className="flex flex-col items-center w-full space-y-4"
          onSubmit={CalcularCustoBeneficio}
        >
          <div className="w-full flex flex-col items-center">
            <label className="text-gray-400 text-sm">
              Álcool (Preço por litro)
            </label>
            <input
              type="number"
              placeholder="Valor"
              className="mt-1 w-full text-center text-white bg-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              min={1}
              step={0.01}
              required
              value={alcoolPreco || ""}
              onChange={(e) => setAlcoolPreco(e.target.value)}
            />
          </div>

          <div className="w-full flex flex-col items-center">
            <label className="text-gray-400 text-sm">
              Gasolina (Preço por litro)
            </label>
            <input
              type="number"
              placeholder="Valor"
              className="mt-1 w-full text-center text-white bg-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              min={1}
              step={0.01}
              required
              value={gasolinaPreco || ""}
              onChange={(e) => setGasolinaPreco(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors"
          >
            Calcular
          </button>
        </form>

        {resultado && Object.keys(resultado).length > 0 && (
          <section className="bg-green-600 w-55 p-2 rounded-sm text-center flex flex-col m-2 hover:scale-105 transition-all duration-500">
            <h2 className="text-1xl text-white">{resultado?.title}</h2>
            <p className="text-white">Álcool: {resultado?.rAlcool}</p>
            <p className="text-white">Gasolina: {resultado?.rGasolina}</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;

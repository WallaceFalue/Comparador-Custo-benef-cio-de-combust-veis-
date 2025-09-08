import logo from "./assets/logo.png";

function App() {
  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center p-4">
      <main className="bg-gray-800 p-8 rounded-xl shadow-2xl flex flex-col items-center max-w-sm w-full space-y-6">
        <div className="bg-gray-700 rounded-full p-4">
          <img src={logo} alt="Logo da empresa" className="w-24 h-24" />
        </div>

        <h1 className="text-white text-2xl font-semibold">
          Qual tem o melhor custo-benefício?
        </h1>

        <form className="flex flex-col items-center w-full space-y-4">
          <div className="w-full flex flex-col items-center">
            <label className="text-gray-400 text-sm">
              Álcool (Preço por litro)
            </label>
            <input
              type="number"
              placeholder="4,18"
              className="mt-1 w-full text-center text-white bg-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              min={1}
              step={0.5}
              required
            />
          </div>

          <div className="w-full flex flex-col items-center">
            <label className="text-gray-400 text-sm">
              Gasolina (Preço por litro)
            </label>
            <input
              type="number"
              placeholder="4,70"
              className="mt-1 w-full text-center text-white bg-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              min={1}
              step={0.5}
              required
            />
          </div>

          <div className="w-full flex flex-col items-center">
            <label className="text-gray-400 text-sm">GNV</label>
            <input
              type="number"
              placeholder="4,15"
              className="mt-1 w-full text-center text-white bg-gray-700 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              min={1}
              step={0.5}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors"
          >
            Calcular
          </button>
        </form>
      </main>
    </div>
  );
}

export default App;

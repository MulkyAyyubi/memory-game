function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 sm:gap-5 bg-gradient-to-r from-pink-500 via-red-500 to bg-yellow-500">
        <div className="flex flex-col items-center justify-center text-center backdrop-blur-xl bg-black/70 p-3 sm:p-5">
          <h1>Pokemon Memory Game</h1>
          <div>
            <p>Score: </p>
            <p>Best Score: </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

import { useState, useEffect } from "react";

function App() {
  const [coins, setCoins] = useState<any>(null)

  useEffect(() => {
    const getCoins = async () => {
      const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=eur&order=market_cap_desc&per_page=10")
      const data = await response.json()
      setCoins(data)
      console.log(data)
    }
    getCoins()
  }, [])

  return (
      <div className="min-h-screen bg-zinc-950 text-white p-8">
        <h1 className="text-5xl font-black tracking-tight mb-8">
          Coin<span className="text-green-400">Pulse</span>
        </h1>
        <div className="grid grid-cols-2 gap-4">
          {coins && coins.map((coin) => (
              <div key={coin.id} className="bg-white/20 rounded-2xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-xl font-bold">{coin.name}</p>
                  <p className="text-green-400">€{coin.current_price}</p>
                  <p className="text-zinc-400 text-xs">{coin.symbol.toUpperCase()}</p>
                </div>
                <img src={coin.image} className="w-10 h-10" />
              </div>
          ))}
        </div>
      </div>
  )
}

export default App;
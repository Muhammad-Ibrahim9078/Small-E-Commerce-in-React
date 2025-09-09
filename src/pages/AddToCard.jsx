import React, { useContext, useState } from 'react'
import { counterCountext } from '../config/Context'
import Header from '../components/Header'

function AddToCard() {
  const { dataSave } = useContext(counterCountext);
  const [quantities, setQuantities] = useState({});

  // Qty change
  const changeQty = (index, type) => {
    setQuantities((prev) => {
      const current = prev[index] || 1;
      return {
        ...prev,
        [index]: type === "inc" ? current + 1 : Math.max(1, current - 1)
      };
    });
  };

  return (
    <div>
      <div className='mb-[80px]'>
        <Header />
      </div>

      <div className="mt-[190px] p-4">
        <h2 className="text-xl font-bold mb-4">🛒 Cart</h2>

        {dataSave.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {dataSave.map((item, i) => (
              <div key={i} className="bg-white border rounded-lg shadow p-4 text-center">
                <img src={item.image} alt={item.title} className="w-20 h-20 mx-auto mb-3" />
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-green-600 font-bold mt-1">₹ {item.price}</p>

                {/* Qty buttons */}
                <div className="flex justify-center items-center gap-3 mt-3">
                  <button onClick={() => changeQty(i, "dec")} className="px-2 bg-red-500 text-white rounded">-</button>
                  <span>{quantities[i] || 1}</span>
                  <button onClick={() => changeQty(i, "inc")} className="px-2 bg-blue-500 text-white rounded">+</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>
    </div>
  )
}

export default AddToCard

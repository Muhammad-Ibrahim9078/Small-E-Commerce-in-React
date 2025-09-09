import React, { useEffect, useState, useContext } from 'react';
import Header from '../components/Header';
import Swal from 'sweetalert2';
import { counterCountext } from '../config/Context';

function Dashboard() {
  const [fetchData, setFetchData] = useState([]);

  const { dataSave, setDataSave } = useContext(counterCountext);



  function CardFunction(product) {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to add this item to your cart?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, add it!",
      cancelButtonText: "No, cancel!"
    }).then((result) => {
      if (result.isConfirmed) {
        setDataSave((prevData) => [...prevData, product]);
        Swal.fire({
          title: "Added!",
          text: `${product.title} has been added to your cart.`,
          icon: "success"
        });
      }
    });
  }

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((data) => data.json())
      .then((data) => setFetchData(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
      <Header />

      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-[180px]">
        {fetchData.map((product) => (
          <div key={product.id} className="max-w-sm bg-white border border-gray-200 rounded-lg shadow p-4">
            <img className="rounded-t-lg w-full h-48 object-contain" src={product.image} alt={product.title} />
            <div className="mt-4">
              <h5 className="text-xl font-semibold tracking-tight text-gray-900">{product.title}</h5>
              <p className="text-gray-600 text-sm mt-2">{product.description.slice(0, 100)}...</p>
              <p className="text-green-600 font-bold text-lg mt-4">₹ {product.price}</p>
              <button
                disabled={dataSave.some((item) => item.id === product.id)} 
                className={`rounded p-[4px] font-bold 
                  ${dataSave.some((item) => item.id === product.id) 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-blue-400 hover:bg-blue-600"}`}
                onClick={() => CardFunction(product)}
              >
                {dataSave.some((item) => item.id === product.id) ? "Added" : "Add to Cart"}
              </button>

            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Dashboard;

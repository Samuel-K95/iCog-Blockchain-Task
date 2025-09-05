import { ethers } from "ethers";

export default function ProductList({ products, onBuy }) {
  if (!products.length)
    return (
      <p className="text-center text-gray-600 mt-8">
        No products listed yet 
      </p>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 max-w-4xl mx-auto">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white shadow-md rounded-xl p-5 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {product.name}
            </h3>
            <p className="text-indigo-600 font-bold mt-2">
              {ethers.formatEther(product.price)} ETH
            </p>
            {/* Display the owner's address here */}
            <p className="text-sm text-gray-500 mt-1">
              Owner: <span className="font-mono text-xs">{product.owner}</span>
            </p>
          </div>
          {!product.purchased ? (
            <button
              onClick={() => onBuy(product.id, product.price)}
              className="mt-4 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
            >
              Buy Now
            </button>
          ) : (
            <p className="mt-4 text-gray-500 italic">Already purchased ✅</p>
          )}
        </div>
      ))}
    </div>
  );
}
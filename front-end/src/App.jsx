import { useState, useEffect } from "react";
import { ethers } from "ethers";
import Navbar from "./components/Navbar";
import CreateProductForm from "./components/CreateProductForm";
import ProductList from "./components/ProductList";
import { connectWallet, getContract } from "./lib/ethereum";

function App() {
  const [account, setAccount] = useState(null);
  const [marketplace, setMarketplace] = useState(null);
  const [products, setProducts] = useState([]);

  const handleConnect = async () => {
    try {
      const acc = await connectWallet();
      setAccount(acc);
      const contract = await getContract();
      setMarketplace(contract);
    } catch (err) {
      console.error("Error connecting wallet:", err);
    }
  };

  const loadProducts = async () => {
    if (!marketplace) return;
    const count = await marketplace.productCount();
    const items = [];
    for (let i = 1; i <= count; i++) {
      const product = await marketplace.products(i);
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        owner: product.owner,
        purchased: product.purchased,
      });
    }
    setProducts(items);
  };

  const handleCreateProduct = async (name, priceEth) => {
    try {
      const price = ethers.parseEther(priceEth);
      const tx = await marketplace.createProduct(name, price);
      await tx.wait();
      loadProducts();
    } catch (err) {
      console.error("Error creating product:", err);
    }
  };

  const handleBuyProduct = async (id, price) => {
    try {
      const tx = await marketplace.purchaseProduct(id, { value: price });
      await tx.wait();
      loadProducts();
    } catch (err) {
      console.error("Error buying product:", err);
    }
  };

  useEffect(() => {
    if (marketplace) loadProducts();
  }, [marketplace]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Navbar account={account} onConnect={handleConnect} />

      {account ? (
        <div className="max-w-4xl mx-auto mt-8">
          <CreateProductForm onCreate={handleCreateProduct} />
          <ProductList products={products} onBuy={handleBuyProduct} />
        </div>
      ) : (
        <div className="text-center mt-20 text-lg font-medium text-gray-700">
          Connect your wallet to interact with the marketplace
        </div>
      )}
    </div>
  );
}

export default App;

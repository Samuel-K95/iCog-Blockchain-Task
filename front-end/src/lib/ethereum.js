import { ethers } from "ethers";
import MarketplaceABI from "../abi/Marketplace.json";

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export async function getEthereum() {
  if (!window.ethereum) throw new Error("MetaMask not found!");
  const provider = new ethers.BrowserProvider(window.ethereum);

  const network = await provider.getNetwork();
  console.log(
    "Ethereum network detected:",
    network.name,
    "Chain ID:",
    network.chainId
  );

  if (network.chainId !== 31337n) {
    console.warn(
      "Warning: You are not connected to the local Hardhat network. Chain ID is",
      network.chainId
    );
  }

  return provider;
}

export async function getContract() {
  const provider = await getEthereum();
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    MarketplaceABI,
    signer
  );

  return contract;
}

export async function connectWallet() {
  const provider = await getEthereum();
  const accounts = await provider.send("eth_requestAccounts", []);
  console.log("Connected account:", accounts[0]);
  return accounts[0];
}

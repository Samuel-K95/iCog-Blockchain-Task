export default function Navbar({ account, onConnect }) {
  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="text-2xl font-bold tracking-wide">🛒 Marketplace</h1>
      {account ? (
        <span className="bg-indigo-800 px-3 py-1 rounded-lg text-sm font-mono">
          {account.substring(0, 6)}...{account.substring(account.length - 4)}
        </span>
      ) : (
        <button
          onClick={onConnect}
          className="bg-white text-indigo-600 font-semibold px-4 py-2 rounded-lg shadow hover:bg-gray-100 transition"
        >
          Connect Wallet
        </button>
      )}
    </nav>
  );
}

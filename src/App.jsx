import { useState } from "react";
import { ethers } from "ethers";

// 🔴 IMPORTANT: Replace these with your values
const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS_HERE";
const ABI = [
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_name",
        "type": "string"
      }
    ],
    "name": "setIdentity",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getIdentity",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

function App() {
  const [account, setAccount] = useState("");
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");

  // ✅ Connect Wallet
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Install MetaMask");
        return;
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setAccount(accounts[0]);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Save Identity
  const saveIdentity = async () => {
    try {
      if (!window.ethereum) {
        alert("MetaMask not detected");
        return;
      }

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
      );

      const tx = await contract.setIdentity(name);
      await tx.wait();

      alert("Identity saved on blockchain!");
      setSavedName(name);
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  // 🎨 Styles
  const cardStyle = {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "12px",
    width: "320px",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "none",
  };

  const btnStyle = {
    padding: "10px 15px",
    background: "#8b5cf6",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    marginTop: "10px",
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#0f172a", color: "white" }}>
      
      {/* Sidebar */}
      <div style={{ width: "220px", background: "#020617", padding: "20px" }}>
        <h2 style={{ marginBottom: "30px" }}>IdentityVault</h2>
        <p>Dashboard</p>
        <p style={{ color: "#a78bfa" }}>My Identity</p>
        <p>Verify Requests</p>
        <p>Admin Panel</p>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Identity Verification DApp</h1>

        <button onClick={connectWallet} style={btnStyle}>
          {account ? "Connected: " + account.slice(0, 6) + "..." : "Connect Wallet"}
        </button>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          
          {/* Add Identity */}
          <div style={cardStyle}>
            <h2>Add Identity</h2>

            <input
              type="text"
              placeholder="Enter your name"
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />

            <button onClick={saveIdentity} style={btnStyle}>
              Save Identity
            </button>
          </div>

          {/* Show Identity */}
          <div style={cardStyle}>
            <h2>My Identity</h2>

            {savedName ? (
              <p><b>Name:</b> {savedName}</p>
            ) : (
              <p>No identity stored</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
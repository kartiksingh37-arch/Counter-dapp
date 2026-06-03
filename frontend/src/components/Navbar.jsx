import React, { useState } from "react";

const Navbar = () => {
  const [account, setAccount] = useState("");

  const connectWallet = async () => {
     if(window.ethereum){
       const accounts = await window.ethereum.request({
        method : "eth_requestAccounts"
       });
       setAccount(accounts[0]);
     }
     else{
      alert("please install metamask");
     }
  };

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Counter DApp</h1>

      <button
        onClick={connectWallet}
        className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
      >
        {account
          ? `${account.slice(0, 6)}...${account.slice(-4)}`
          : "Connect Wallet"}
      </button>
    </nav>
  );
};

export default Navbar;
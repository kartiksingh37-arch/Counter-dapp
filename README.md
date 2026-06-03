🚀 Counter DApp

A simple decentralized Counter Application built using React, Ethers.js, Solidity, and MetaMask. Users can increase, decrease, and reset a counter stored on the Ethereum blockchain.

📌 Features

✅ Connects to Ethereum using MetaMask

✅ Reads counter value directly from a smart contract

✅ Increase counter value

✅ Decrease counter value

✅ Reset counter to zero

✅ Real-time UI updates after blockchain transactions

🛠️ Tech Stack
Frontend
React.js
Tailwind CSS
Ethers.js
Blockchain
Solidity
Ethereum
MetaMask
Remix IDE
📂 Project Structure
src/
│
├── Components/
│   └── Counter.jsx
│
├── Contract/
│   ├── ABI.js
│   └── ContractAddress.js
│
├── App.jsx
└── main.jsx
📜 Smart Contract
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Counter {

    uint256 public counter;

    constructor() {
        counter = 0;
    }

    function onclickincrease() public {
        counter++;
    }

    function onclickdecrease() public {
        require(counter > 0, "Counter is already zero");
        counter--;
    }

    function onclickzero() public {
        counter = 0;
    }
}
⚙️ Installation
Clone Repository
git clone https://github.com/yourusername/counter-dapp.git
cd counter-dapp
Install Dependencies
npm install
Start Development Server
npm run dev
🔗 Smart Contract Deployment
Deploy Using Remix
Open Remix IDE
Create Counter.sol
Paste the smart contract code
Compile using Solidity 0.8.20
Connect MetaMask
Select Sepolia Network
Deploy the contract
Copy Contract Address
Copy Contract ABI
🔧 Configure Frontend
Contract Address
export const contractAddress =
  "YOUR_CONTRACT_ADDRESS";
Contract ABI
export const contractABI = [
  // ABI HERE
];
🦊 MetaMask Setup
Install MetaMask
Create or Import Wallet
Switch to Sepolia Testnet
Get Sepolia ETH from a faucet
Connect Wallet to the DApp
🚀 How It Works
Increase Counter
await contract.onclickincrease();

Increments the counter by 1 on the blockchain.

Decrease Counter
await contract.onclickdecrease();

Decrements the counter by 1.

Reset Counter
await contract.onclickzero();

Resets the counter value to 0.

Read Counter
await contract.counter();

Fetches the latest counter value from the smart contract.

📸 Preview
      10

[-]   [Reset]   [+]

Decrease Reset Increase
🎯 Learning Outcomes

Through this project, I learned:

Solidity Smart Contract Development
Contract Deployment using Remix
MetaMask Integration
Ethers.js Basics
Reading Data from Smart Contracts
Writing Transactions to Blockchain
React State Management
Web3 Frontend Development
🔮 Future Improvements
Wallet Connect Button
Event Emission
Transaction History
Multiple Users Tracking
Counter Ownership
Dark Mode
Better UI/UX
👨‍💻 Author

Kartik Singh

Aspiring Web3 Developer | Solidity Learner | React Developer

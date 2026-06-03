import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import { contractABI } from "../Contract/ABI";
import { contractAddress } from "../Contract/ContractAddress";

const Counter = () => {
  const [count, setCount] = useState(0);

  const getContract = async () => {
    try {
      const provider = new ethers.BrowserProvider(
        window.ethereum
      );

      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        contractAddress,
        contractABI,
        signer
      );

      return contract;
    } catch (error) {
      console.log(error);
    }
  };

  const getCount = async () => {
    try {
      const contract = await getContract();

      const currentCount =
        await contract.counter();

      setCount(Number(currentCount));
    } catch (error) {
      console.log(error);
    }
  };

  const increase = async () => {
    try {
      const contract = await getContract();

      const tx =
        await contract.onclickincrease();

      await tx.wait();

      getCount();
    } catch (error) {
      console.log(error);
    }
  };

  const decrease = async () => {
    try {
      const contract = await getContract();

      const tx =
        await contract.onclickdecrease();

      await tx.wait();

      getCount();
    } catch (error) {
      console.log(error);
    }
  };

  const reset = async () => {
    try {
      const contract = await getContract();

      const tx =
        await contract.onclickzero();

      await tx.wait();

      getCount();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCount();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <h1 className="text-6xl font-bold mb-10">
        {count}
      </h1>

      <div className="flex gap-5">
        <button
          onClick={decrease}
          className="bg-red-500 text-white px-6 py-3 rounded"
        >
          Decrease
        </button>

        <button
          onClick={reset}
          className="bg-yellow-500 text-white px-6 py-3 rounded"
        >
          Reset
        </button>

        <button
          onClick={increase}
          className="bg-green-500 text-white px-6 py-3 rounded"
        >
          Increase
        </button>
      </div>
    </div>
  );
};

export default Counter;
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
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Counter {
    address private owner;
    constructor(){
        owner=msg.sender;
    }
    uint256 private count;
    modifier Onlyowner(){
        require(msg.sender==owner,"You have no acess!!");
        _;
    }
    function getOwner() public view returns(address){
        return owner;
    }
    event changedCnt(uint cnt,string str,uint time);
    function getCount() public view returns (uint256) {
        return count;
    }
    function increment() public {
        count += 1;
        emit changedCnt(count, "Increased", block.timestamp);
    }
    function decrease() Onlyowner() public{
        require(count>0,"Cannot Decrease further");
        count--;
        emit changedCnt(count, "Decreased", block.timestamp);
    }
    function resetCnt() Onlyowner() public{
        count=0;
        emit changedCnt(count, "Reset", block.timestamp);
    }
}
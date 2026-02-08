//const { ethers } = require("hardhat");

//const { sign } = require("node:crypto");
//const { doc } = require("prettier");

let provider, signer, contract;
const CONTRACT_ADDRESS = "0xFAf06E1a62E017eF3113eC5D600b80b68c2AC2f9";
const ABI = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "cnt",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "string",
                "name": "str",
                "type": "string"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "time",
                "type": "uint256"
            }
        ],
        "name": "changedCnt",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "decrease",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getCount",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getOwner",
        "outputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "increment",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "resetCnt",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
];
async function connectwallet() {
    if (!window.ethereum) {
        alert("Metamask is not Installed!");
        return;
    }
    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();
    contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    const cnt = await contract.getCount();
    document.getElementById.innerText = cnt.toString();
    checkOwner();
    listenToEvents();
}
async function checkOwner() {
    const owner = await contract.getOwner();
    const user = await signer.getAddress();
    if (owner.toLowerCase() != user.toLowerCase()) {
        document.getElementById("dec").disabled = true;
        document.getElementById("res").disabled = true;
    }else{
        console.log("You are an Owner!")
        alert("Connected Successfully!")
    }
}
function listenToEvents() {
    contract.on("changedCnt", (newCnt, str, time) => {
        console.log(str.toString());
        const updatedtime = new Date(Number(time) * 1000);
        console.log("New Count : ", newCnt.toString());
        console.log("Time : ", updatedtime);
        document.getElementById("cnt").innerText = newCnt.toString();
        const lst = document.createElement("li");
        const text = `Count ${str.toString()} at ${updatedtime} so Count = ${newCnt.toString()}`;
        lst.innerText = text;
        ul = document.getElementById("unorderls");
        ul.appendChild(lst);
    })
}
async function increasecnt() {

    if (!contract) {
        alert("Connect wallet first!");
        return;
    }

    try {

        const tx = await contract.increment();
        console.log("Transaction sent:", tx.hash);
        await tx.wait();
        console.log("Transaction Confirmed!");

    } catch (err) {
        console.error("Error:", err);
        alert("Transaction failed!");
    }
}
async function decreasecnt() {

    if (!contract) {
        alert("Connect wallet first!");
        return;
    }

    try {

        const tx = await contract.decrease();
        console.log("Transaction sent:", tx.hash);
        await tx.wait();
        console.log("Transaction Confirmed!");

    } catch (err) {
        console.error("Error:", err);
        alert("Transaction failed!");
    }
}
async function reset() {

    if (!contract) {
        alert("Connect wallet first!");
        return;
    }

    try {

        const tx = await contract.resetCnt();
        console.log("Transaction sent:", tx.hash);
        await tx.wait();
        console.log("Transaction Confirmed!");

    } catch (err) {
        console.error("Error:", err);
        alert("Transaction failed!");
    }
}
window.addEventListener("beforeunload", () => {
    if (contract) {
        contract.removeAllListeners();
    }
});

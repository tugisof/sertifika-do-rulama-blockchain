require("@nomicfoundation/hardhat-toolbox");

const GANACHE_RPC_URL = "http://ganache:8545"; 

module.exports = {
  solidity: "0.8.20",
  networks: {
    localhost: {
      url: GANACHE_RPC_URL,
    }
  }
};
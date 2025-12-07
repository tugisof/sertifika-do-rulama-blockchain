const { ethers } = require("hardhat");

async function main() {
  console.log("Dağıtım Başlatılıyor...");
  const Registry = await ethers.getContractFactory("CertificateRegistry");
  const reg = await Registry.deploy();
  await reg.waitForDeployment();
  console.log("✅ CertificateRegistry Kontrat Adresi (Target):", reg.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
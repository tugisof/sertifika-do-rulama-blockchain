import { ethers } from "ethers";
import { holderHash, generateSalt } from "./hashUtils.js"; 
import RegistryABI from "./RegistryABI.json" assert { type: "json" }; 

const RPC_URL = process.env.RPC_URL || "http://ganache:8545";
const REGISTRY_ADDRESS = "0xF82cd6d2543607ABe2f3CC4B9e14062555fADb3d"; 

const STUDENT_NO = "1229748";
const FULL_NAME = "Tuğrul Tuna Atalay";
const CERT_TITLE = "Dijital Dönüşüme Giriş Proje Ödevi";
const CERT_ISSUER = "Konya Teknik Üniversitesi";


async function main() {
    if (!RPC_URL) { console.error("HATA: RPC_URL ayarlanmadı."); return; }
    
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const signer = await provider.getSigner(0); 
    const registry = new ethers.Contract(REGISTRY_ADDRESS, RegistryABI, signer);

    console.log("==================================================");
    console.log("✅ Dijital Sertifika Doğrulama Sistemi Testi Başladı");
    console.log("Kontrat Adresi:", registry.target);
    console.log("Kontrat Sahibi (Issuer Address):", await registry.owner());
    console.log("==================================================");
    
    console.log("\n--- 1. SERTİFİKA VERME (ISSUE) AKIŞI ---");
    const salt = generateSalt(); 
    const id = ethers.id(`${STUDENT_NO}-${CERT_TITLE}-${Math.random()}`);
    const hHash = holderHash(STUDENT_NO, FULL_NAME, salt); 
    console.log(`[VERİ] Salt (Gizli Tutulan): ${salt.substring(0, 10)}...`);

    const txIssue = await registry.issue(id, hHash, CERT_TITLE, CERT_ISSUER, 0);
    await txIssue.wait();
    console.log(`   -> Sertifika Zincire Yazıldı (Tx: ${txIssue.hash.substring(0, 10)}...)`);
    
    console.log("\n--- 2. DOĞRULAMA (VERIFY) AKIŞI: BAŞARILI DURUM ---");
    const [valid1, isRevoked1, issuedAt1, expAt1, title1, issuer1] = 
        await registry.verify(id, hHash);

    console.log(`   [RESULT] Geçerli Mi? ${valid1 ? '✅ EVET' : '❌ HAYIR'}`);
    console.log(`   [RESULT] İptal Edilmiş Mi? ${isRevoked1 ? '❌ EVET' : '✅ HAYIR'}`);
    
    console.log("\n--- 3. İPTAL (REVOKE) AKIŞI ---");
    const txRevoke = await registry.revoke(id);
    await txRevoke.wait();
    console.log(`   -> Sertifika Başarıyla İptal Edildi.`);
    
    console.log("\n--- 4. DOĞRULAMA (VERIFY) AKIŞI: İPTAL SONRASI ---");
    const [valid2, isRevoked2] = await registry.verify(id, hHash);

    console.log(`   [RESULT] Geçerli Mi? ${valid2 ? '❌ HAYIR' : '✅ EVET'}`);
    console.log(`   [RESULT] İptal Edilmiş Mi? ${isRevoked2 ? '✅ EVET' : '❌ HAYIR'}`);

    console.log("\n==================================================");
    console.log("✅ Uçtan Uca Akış Başarıyla Tamamlandı.");
    console.log("==================================================");
}

main().catch(error => {
    console.error("\nTEST SIRASINDA KRİTİK HATA OLUŞTU:");
    console.error(error);
    process.exit(1);
});
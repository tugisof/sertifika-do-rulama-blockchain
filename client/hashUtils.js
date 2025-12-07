import { keccak256, toUtf8Bytes } from "ethers";
import * as crypto from 'crypto'; 

export function generateSalt() {
    return crypto.randomBytes(32).toString('hex'); 
}

export function holderHash(ogrNo, adSoyad, salt) {
  const normalizedAdSoyad = adSoyad.toUpperCase().trim(); 
  const payload = `${ogrNo}|${normalizedAdSoyad}|${salt}`;
  return keccak256(toUtf8Bytes(payload)); 
}
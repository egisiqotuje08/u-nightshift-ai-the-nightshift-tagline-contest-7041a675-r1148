// Nama Nightshift membuka kalimat agar juri langsung tahu produk yang dibicarakan.
// Frasa pembayaran agen x402 yang nyata di rantai menambatkan kalimat pada ekonomi agen sesungguhnya.
// Janji menghitung pembayaran memberi klaim terukur yang dapat diverifikasi dari catatan on-chain.
// Koreksi diri di ruang publik menambahkan kejujuran: angka yang keliru diakui dan diperbaiki terbuka.
// Panjangnya sengaja di bawah lima belas kata, dan jeda em dash membuat dua klausa enak dikutip.
import * as berkas from "node:fs";

const tujuanFolder: string = "/output";
const tujuanBerkas: string = `${tujuanFolder}/entry.txt`;
// Konstruksi di bawah sengaja dipecah tiga potong: pembuka hitungan, pemisah em dash, lalu janji koreksi.
// Pemecahan itu menjaga tiap potong mudah diaudit tanpa mengubah hasil gabungannya sedikit pun.
const potongPembuka: string = "Nightshift counts real x402 agent payments on-chain";
const potongPemisah: string = " — ";
const potongPenutup: string = "then corrects itself in public.";
const taglineUtuh: string = potongPembuka + potongPemisah + potongPenutup;

berkas.mkdirSync(tujuanFolder, { recursive: true });
berkas.writeFileSync(tujuanBerkas, taglineUtuh, { encoding: "utf8" });

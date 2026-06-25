import { useState } from "react";

export default function SkorTahtasi() {
  
  // 1. ADIM: HAFIZAYI (STATE) YARATIYORUZ
  const [skor, setSkor] = useState(0);

  // 2. ADIM: EKRAN TASARIMINI ÇİZİYORUZ
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      
      {/* Sihirli Kapı: {skor} yazarak ekrana o anki hafızadaki sayıyı bağlıyoruz */}
      <h1>Mevcut Skor: {skor}</h1>
      
      {/* Tetikleyici: Butona basıldığında setSkor motorunu çalıştırıyoruz */}
      <button onClick={() => setSkor(skor + 1)}>
        Skor Kazan (+1)
      </button>

    </div>
  );
}
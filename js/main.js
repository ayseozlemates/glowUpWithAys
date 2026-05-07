
  let selectedLook = 'Soft Glam';

  function selectLook(el, look) {
    document.querySelectorAll('.look-pill').forEach(p => p.classList.remove('active'));
    el.classList.add('active');
    selectedLook = look;
  }

  const routines = {
    'Soft Glam': [
      { step: 'Primer', desc: 'Nemlendiricinin üzerine küçük bir miktar primer sür. Cilt yüzeyini düzleştirir.' },
      { step: 'Foundation', desc: 'Fondöteni sünger veya fırçayla merkez-dışarı tekniğiyle dengeli yay.' },
      { step: 'Concealer', desc: 'Göz altı ve lekeleri kapatmak için triangle tekniğiyle uygula, blend et.' },
      { step: 'Kontur & Blush', desc: 'Elmacık kemiklerinin altına hafif kontur, üstüne pembe-şeftali ton allık sür.' },
      { step: 'Göz Makyajı', desc: 'Kapağa nude-kahve far, dış köşeye koyu far, üst kirpiklere ince liner ve maskara.' },
      { step: 'Highlighter', desc: 'Elmacık kemiklerine, burun sırtına ve dudak üstüne hafifçe highlighter sür.' },
      { step: 'Dudak', desc: 'Nude veya hafif pembe bir ruj ya da gloss ile tamamla.' },
    ],
    'Bronzed Look': [
      { step: 'Tinted Moisturizer', desc: 'Hafif örtücü, ışıltılı bir tinted moisturizer ile başla.' },
      { step: 'Bronzer', desc: 'Yüzün çevresine, burun sırtına ve alnın üstüne bronzer uygula.' },
      { step: 'Peachy Blush', desc: 'Elmacık kemiklerine şeftali/turuncu tonlu allık sür.' },
      { step: 'Bronz Göz', desc: 'Bakır, bronz ve kahve farları katlayarak uygula. Alt göze de sür.' },
      { step: 'Gloss', desc: 'Bronz tonlu veya nude gloss ile güneşli bir dudak tamamla.' },
    ],
    'Smoky Eye': [
      { step: 'Primer', desc: 'Göz kapağına göz primeri uygula — smoky eye için şart.' },
      { step: 'Koyu Far', desc: 'Siyah veya koyu gri farı katlayarak tüm kapağa ve alt göze blend et.' },
      { step: 'Smudge Liner', desc: 'Üst ve alt kirpik dibini siyah kalemle doldur, parmak veya fırça ile yay.' },
      { step: 'İç Köşe', desc: 'İç göz köşesine metalik veya gümüş highlight ekle.' },
      { step: 'Volumizing Maskara', desc: 'Çok katlı maskara veya yapay kirpik ile gözü büyüt.' },
      { step: 'Cilt & Dudak', desc: 'Göz ön planda — cilt medium coverage, dudak mat kırmızı veya nude olsun.' },
    ],
    'No Makeup': [
      { step: 'SPF Nemlendirici', desc: 'Güneş koruyuculu nemlendiriciyle başla.' },
      { step: 'Concealer', desc: 'Sadece izleri ve göz altını kapatmak için hafif concealer uygula.' },
      { step: 'Kaş Jeli', desc: 'Kaşları şekillendirmek için şeffaf veya renkli kaş jeli kullan.' },
      { step: 'Kirpik Kıvırma', desc: 'Kirpik kıvırıcı ve hafif maskara ile açık göz efekti yarat.' },
      { step: 'Gloss', desc: 'Renk eklemeden parlaklık için şeffaf veya tinted gloss.' },
    ],
    'Dolly Pink': [
      { step: 'Foundation + Powder', desc: 'Porselen bir cilt için mat fondöten ve pudra uygula.' },
      { step: 'Pink Blush', desc: 'Elmacık kemiklerinin üstüne yuvarlak hareketlerle canlı pembe allık sür.' },
      { step: 'Lilac / Pembe Far', desc: 'Tüm kapağa açık lila veya pembe far, dış köşeye biraz daha koyu ton.' },
      { step: 'Alt Göz & Liner', desc: 'Alt kirpik dibine beyaz göz kalemi çek, üste çok ince siyah liner.' },
      { step: 'Pembe Ruj', desc: 'Barbie pembe veya berry tonlu ruj ile looku tamamla.' },
    ],
    'Glass Skin': [
      { step: 'Hydration', desc: 'Cildi yoğun nemlendirici ve serumlarla neme doyur. Dewy primer uygula.' },
      { step: 'Light Coverage', desc: 'Sadece renk eşitsizliklerini kapatacak kadar hafif bir BB krem veya nemli fondöten kullan.' },
      { step: 'Liquid Highlight', desc: 'Elmacık kemiklerine, burun ucuna ve dudak üstüne bolca likit aydınlatıcı sür.' },
      { step: 'Clear Gloss', desc: 'Dudaklarına şeffaf veya hafif pembe lip gloss sürerek ıslak görünümü tamamla.' },
      { step: 'Hydrating Mist', desc: 'Makyajın üzerine nemlendirici sprey (mist) sıkarak cildin cam gibi parlamasını sağla.' },
    ],
    '90s Grunge': [
      { step: 'Matte Base', desc: 'Ciltteki parlamayı önlemek için mat bitişli bir fondöten ve bol pudra kullan.' },
      { step: 'Smudged Liner', desc: 'Göz içine ve çevresine siyah göz kalemi çek, fırçayla bilerek dağıt ve kirli bir görünüm ver.' },
      { step: 'Cool Toned Contour', desc: 'Sıcak bronzer yerine soğuk tonlu bir kontur ile elmacık kemiklerini belirginleştir.' },
      { step: 'Brown Lips', desc: 'Koyu kahve bir dudak kalemi ve mat kahve/bordo ruj ile dudakları ön plana çıkar.' },
      { step: 'Messy Brows', desc: 'Kaşlarını çok keskin çizme, sadece kaş jeliyle hafif dağınık şekilde tara.' },
    ],
    'Clean Girl': [
      { step: 'Moisturize', desc: 'Cildini iyice nemlendirerek doğal bir ışıltı kazandır.' },
      { step: 'Brow Gel', desc: 'Kaşlarını şeffaf bir kaş jeliyle yukarı doğru tarayarak sabitle.' },
      { step: 'Tinted Base', desc: 'Ağır fondöten yerine hafif bir BB krem veya renkli nemlendirici kullan.' },
      { step: 'Liquid Blush', desc: 'Yanaklarına doğal pembe tonlarda bir likit allık sür ve parmaklarınla dağıt.' },
      { step: 'Clear Gloss', desc: 'Dudaklarına sadece şeffaf bir parlatıcı sürerek taze görünümü tamamla.' },
    ],
    'Siren Eyes': [
      { step: 'Base', desc: 'Göz kapaklarını kapatıcı ile eşitle ve sabitle.' },
      { step: 'Eyeliner', desc: 'Göz pınarlarından başlayarak dışa doğru uzanan ince ve keskin bir eyeliner çek.' },
      { step: 'Dark Shadow', desc: 'Eyelinerın üzerine ve dış köşelere koyu kahve far ile dumanlı bir efekt ver.' },
      { step: 'Concealer Trick', desc: 'Göz kenarlarını kapatıcı ile temizleyerek yukarı doğru çekik bir hat oluştur.' },
      { step: 'Nude Lip', desc: 'Gözleri ön plana çıkarmak için dudaklarda nude tonlarda mat bir ruj tercih et.' },
    ],
    'Vampy Chic': [
      { step: 'Matte Foundation', desc: 'Kusursuz ve mat bir ten için kapatıcılığı yüksek bir fondöten kullan.' },
      { step: 'Brows', desc: 'Kaşlarını belirgin ama doğal bir şekilde doldur.' },
      { step: 'Minimal Eyes', desc: 'Gözlerde sadece bol maskara ve hafif toprak tonları kullan.' },
      { step: 'Vampy Lip', desc: 'Koyu bordo veya vişne çürüğü rengi bir ruj ile dudaklarını odak noktası yap.' },
      { step: 'Lip Liner', desc: 'Koyu rujun dağılmaması için mutlaka dudak kalemiyle çerçeve yap.' },
    ],
  };

  document.addEventListener("DOMContentLoaded", () => {
    // URL'den gelen look parametresini kontrol et
    const urlParams = new URLSearchParams(window.location.search);
    const lookParam = urlParams.get('look');
    if (lookParam) {
      const pills = document.querySelectorAll('.look-pill');
      pills.forEach(pill => {
        // Hem buton yazısını hem de onclick parametresini kontrol et
        const pillText = pill.textContent.trim();
        const onclickAttr = pill.getAttribute('onclick') || '';
        
        if (pillText === lookParam || 
            (lookParam === 'Bronzed Look' && pillText === 'Bronzed') ||
            onclickAttr.includes(`'${lookParam}'`)) {
          selectLook(pill, lookParam);
        }
      });
    }

    const currentUser = sessionStorage.getItem("loggedInUser");
    if (!currentUser) return; // Kullanıcı giriş yapmamışsa ürünleri çekme

    const savedProducts = JSON.parse(localStorage.getItem("products_" + currentUser)) || [];
    if (savedProducts.length > 0) {
      const productsInput = document.getElementById('products-input');
      if (productsInput) {
        productsInput.value = savedProducts.join(', ');
      }
    }
  });

  function generateRoutine() {
    const rawProducts = document.getElementById('products-input').value.trim();
    const userProducts = rawProducts.toLowerCase();
    const skin = document.getElementById('skin-type').value;
    const steps = routines[selectedLook] || routines['Soft Glam'];

    const box = document.getElementById('result-box');
    const title = document.getElementById('result-title');
    const stepsDiv = document.getElementById('result-steps');

    title.textContent = `💄 ${selectedLook} Rutinin (${skin} cilt için)`;

    // Makyaj kategorileri ve anahtar kelimeleri
    const categories = [
      { keys: ['primer', 'baz'], name: 'Primer/Baz' },
      { keys: ['fondöten', 'foundation', 'bb', 'cc', 'tinted'], name: 'Fondöten/BB Krem' },
      { keys: ['kapatıcı', 'concealer'], name: 'Kapatıcı' },
      { keys: ['pudra', 'powder'], name: 'Pudra' },
      { keys: ['kontur', 'bronzer', 'contour'], name: 'Bronzer/Kontur' },
      { keys: ['allık', 'blush'], name: 'Allık' },
      { keys: ['aydınlatıcı', 'highlighter', 'highlight'], name: 'Aydınlatıcı' },
      { keys: ['far', 'eyeshadow'], name: 'Göz Farı' },
      { keys: ['kalem', 'liner', 'eyeliner', 'smudge'], name: 'Göz Kalemi/Eyeliner' },
      { keys: ['maskara', 'mascara', 'kirpik'], name: 'Maskara' },
      { keys: ['kaş', 'brow'], name: 'Kaş Ürünü' },
      { keys: ['ruj', 'gloss', 'lip', 'dudak'], name: 'Ruj/Gloss' },
      { keys: ['sprey', 'mist', 'spray'], name: 'Sabitleyici Sprey' },
      { keys: ['nemlendirici', 'moisturizer', 'hydration'], name: 'Nemlendirici' }
    ];

    let html = '';
    steps.forEach((s, i) => {
      const stepText = (s.step + " " + s.desc).toLowerCase();
      
      // Adımın hangi kategorilere ihtiyaç duyduğunu bul
      let requiredCats = [];
      categories.forEach(cat => {
        if (cat.keys.some(key => stepText.includes(key))) {
          requiredCats.push(cat);
        }
      });

      // Kullanıcının bu kategorilere sahip olup olmadığını kontrol et
      let missingCats = [];
      if (userProducts !== '') {
        requiredCats.forEach(cat => {
          const hasProduct = cat.keys.some(key => userProducts.includes(key));
          if (!hasProduct) {
            missingCats.push(cat.name);
          }
        });
      }

      let warningHtml = '';
      let opacityStyle = '';
      if (missingCats.length > 0) {
        warningHtml = `<div style="color: #ffb3b3; font-size: 0.75rem; margin-top: 0.3rem;">⚠️ Ürün Listende Bulunamadı: ${missingCats.join(', ')} (Bu adımı atlayabilir veya yaratıcı bir alternatif kullanabilirsin!)</div>`;
        opacityStyle = 'opacity: 0.7;';
      } else if (requiredCats.length > 0 && userProducts !== '') {
        warningHtml = `<div style="color: #a8e6cf; font-size: 0.75rem; margin-top: 0.3rem;">✨ Ürünün mevcut!</div>`;
      }

      html += `<div class="result-step" style="${opacityStyle}"><div class="r-num" style="${missingCats.length > 0 ? 'background: rgba(201,115,106,0.4);' : ''}">${i+1}</div><div><strong>${s.step}:</strong> ${s.desc} ${warningHtml}</div></div>`;
    });

    if (rawProducts) {
      html += `<div style="margin-top:1rem; padding-top:1rem; border-top:1px solid rgba(255,255,255,0.15); font-size:0.82rem; opacity:0.7;">
        ✦ Koleksiyonun filtrelendi: <em>${rawProducts}</em>
      </div>`;
    }

    stepsDiv.innerHTML = html;
    box.style.display = 'block';
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function submitContact() {
    alert('Mesajın alındı! En kısa sürede geri döneceğiz 💌');
  }

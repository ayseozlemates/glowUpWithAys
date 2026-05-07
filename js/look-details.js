const lookData = {
  'soft-glam': {
    title: 'Soft Glam',
    subtitle: 'Zarif ve Doğal Işıltı',
    description: 'Günlük hayatın her anında kullanabileceğin, cildi yormayan ama kusursuz gösteren bir makyaj stili. Yumuşak geçişli kahve tonları ve saten bitişli ten makyajı ile zarafeti yakala.',
    tips: ['Göz pınarlarına hafif ışıltı ekleyerek bakışlarını aydınlat.', 'Allığı şakaklara doğru sürerek yüzüne lift etkisi ver.'],
    colors: ['#f0d9b5', '#c8a97e', '#8b6914']
  },
  'bronzed-look': {
    title: 'Bronzed Look',
    subtitle: 'Sıcak Güneş Işıltısı',
    description: 'Yaz tatilinden yeni dönmüş gibi bir görünüm. Sıcak bronz tonlar, güneşin öptüğü yanaklar ve ıslak bitişli dudaklar bu lookun kalbi.',
    tips: ['Bronzerı "3" hareketiyle alın, elmacık kemiği ve çene hattına uygula.', 'Şeftali tonlarında bir allıkla bronzluğu dengele.'],
    colors: ['#f0d9b5', '#c8a97e', '#8b6914']
  },
  'smoky-eye': {
    title: 'Smoky Eye',
    subtitle: 'Gizemli ve Derin Bakışlar',
    description: 'Gece makyajının vazgeçilmezi. Dumanlı gözler, belirgin kirpikler ve nude dudaklar ile tüm bakışları üzerine çek.',
    tips: ['Siyah kalemi dağıtırken temiz bir fırça kullanarak geçişleri yumuşat.', 'Göz makyajın ağır olduğu için dudakları geri planda tut.'],
    colors: ['#4a2e35', '#7a3d4a', '#2a1520']
  },
  'no-makeup': {
    title: 'No Makeup Makeup',
    subtitle: 'Senin En İyi Halin',
    description: 'Makyaj yokmuş gibi görünen ama cildi pürüzsüzleştiren minimalist yaklaşım. Temiz, nemli ve taze bir cilt görünümü odak noktamız.',
    tips: ['Ağır fondöten yerine sadece kapatıcı ile lokal düzeltmeler yap.', 'Krem allık kullanarak doğal bir "içten gelen" kızarıklık yarat.'],
    colors: ['#fdf5f0', '#f2e8e4', '#e8d8d0']
  },
  'dolly-pink': {
    title: 'Dolly Pink',
    subtitle: 'Y2K Pembe Estetiği',
    description: 'Eğlenceli, enerjik ve çok pembe! Bebek pembesi yanaklar ve parlak dudaklar ile nostaljik ve tatlı bir görünüm.',
    tips: ['Allığı burun ucuna da hafifçe dokundurarak daha sevimli bir hava kat.', 'Bolca pembe gloss kullanarak dudaklarını parlat.'],
    colors: ['#d4a0b0', '#e8b4c8', '#c97090']
  },
  'glass-skin': {
    title: 'Glass Skin',
    subtitle: 'Cam Gibi Pürüzsüz',
    description: 'K-Beauty dünyasından gelen, cildin neme doymuş ve yansıyan bir yüzey gibi göründüğü makyaj stili. Aydınlık ve ıslak bitiş ön planda.',
    tips: ['Makyaj altına yoğun nemlendirici baz uygula.', 'Likit aydınlatıcıyı fondöteninle karıştırarak sür.'],
    colors: ['#ffffff', '#f0f8ff', '#e6e6fa']
  },
  '90s-grunge': {
    title: '90s Grunge',
    subtitle: 'Mat ve Cool Retro',
    description: '90\'ların asi ruhu. Mat bir ten, kahve tonlarında dudaklar ve dağınık göz kalemi ile cool bir stil yarat.',
    tips: ['Dudak kalemiyle dudaklarını belirginleştirip içini mat bir rujla doldur.', 'Göz kalemini parmağınla hafifçe dağıtarak "yaşanmış" bir hava ver.'],
    colors: ['#2b2b2b', '#4f3d40', '#1c1819']
  },
  'clean-girl': {
    title: 'Clean Girl',
    subtitle: 'Sade ve Estetik',
    description: 'Sosyal medyanın en popüler trendlerinden biri. Taranmış kaşlar, gergin bir topuz ve minimum makyajla gelen maksimum şıklık.',
    tips: ['Kaşlarını sabitleyici jelle yukarı doğru tara.', 'Hafif bir lip oil kullanarak dudaklarını nemlendir.'],
    colors: ['#fdf5f0', '#e8d8d0', '#d8c8c0']
  },
  'siren-eyes': {
    title: 'Siren Eyes',
    subtitle: 'Çarpıcı ve Keskin',
    description: 'Gözleri daha çekik ve gizemli gösteren eyeliner tekniği. Baştan çıkarıcı ve güçlü bir bakış için ideal.',
    tips: ['Eyelinerı göz pınarından başlayarak çok ince ve dışa doğru çekik sür.', 'Kirpiklerin sadece dış köşelerine maskara sürerek çekikliği artır.'],
    colors: ['#1a1a1a', '#3a1e25', '#100a0d']
  },
  'vampy-chic': {
    title: 'Vampy Chic',
    subtitle: 'Cesur ve Gizemli',
    description: 'Koyu bordo/vişne dudakların odak noktası olduğu, gotik ama şık bir tarz. Solgun ten ve iddialı dudaklar.',
    tips: ['Koyu renk rujun kusursuz durması için mutlaka dudak kalemi kullan.', 'Göz makyajını çok sade tutarak dikkati dudaklara çek.'],
    colors: ['#4a0e1c', '#2a0810', '#1a050a']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const lookSlug = urlParams.get('look');
  const data = lookData[lookSlug];

  if (!data) {
    window.location.href = 'index.html';
    return;
  }

  // Populate HTML
  document.getElementById('lookTitle').textContent = data.title;
  document.getElementById('lookSubtitle').textContent = data.subtitle;
  document.getElementById('lookDesc').textContent = data.description;
  
  const tipsList = document.getElementById('lookTips');
  data.tips.forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip;
    tipsList.appendChild(li);
  });

  // Gallery
  const gallery = document.getElementById('lookGallery');
  for (let i = 1; i <= 4; i++) {
    const imgWrapper = document.createElement('div');
    imgWrapper.className = 'gallery-item';
    const img = document.createElement('img');
    img.src = `img/looks/${lookSlug}/${i}.jpg`;
    img.alt = `${data.title} Örnek ${i}`;
    // Fallback image if user hasn't added theirs yet
    img.onerror = () => {
      img.src = 'https://via.placeholder.com/600x800?text=Görsel+Ekle+📸';
    };
    imgWrapper.appendChild(img);
    gallery.appendChild(imgWrapper);
  }

  // Action link
  document.getElementById('goToRoutine').href = `rutin.html?look=${data.title}`;
});

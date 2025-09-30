// Film listesi kaydırma işlevselliği 
// Tüm ok butonlarını ve film listelerini seç
const arrowElements = document.querySelectorAll(".arrow");
const movieListElements = document.querySelectorAll(".movie-list");

// Her ok butonu için kaydırma işlevi ekle
arrowElements.forEach((arrowElement, index) => {
  // Ekran genişliğine göre görüntülenecek film sayısını hesapla
  const screenWidthRatio = Math.floor(window.innerWidth / 300);
  console.log(Math.floor(window.innerWidth / 300));
  
  // Tıklama sayacı - kaç kez sağa kaydırıldığını takip et
  let clickCount = 0;
  
  // Mevcut film listesindeki toplam film sayısını al
  const totalMovies = movieListElements[index].querySelectorAll("img").length;
  
  // Ok butonuna tıklama olayı ekle
  arrowElement.addEventListener("click", function () {
    clickCount++;
    
    // Eğer daha fazla film kaydırılabilirse
    if (totalMovies - (4 + clickCount) + (4 - screenWidthRatio) >= 0) {
      // Film listesini 300px sola kaydır
      movieListElements[index].style.transform = `translateX(${
        movieListElements[index].computedStyleMap().get("transform")[0].x.value - 300
      }px)`;
    } else {
      // Son filme ulaşıldıysa başa dön
      movieListElements[index].style.transform = "translateX(0)";
      clickCount = 0;
    }
  });
});

/* Karanlık/Aydınlık tema değiştirici */

// Tema değiştirici topu ve etkilenecek elementleri seç
const themeToggleBall = document.querySelector(".toggle-ball");
const themeElements = document.querySelectorAll(
  ".main-container,.navbar,.sidebar,.sidebar i,.toggle,.toggle-ball,.movie-list-filter select,.movie-list-title"
);

// Tema değiştirici topuna tıklama olayı ekle
themeToggleBall.addEventListener("click", function () {
  // Tüm seçili elementlerde active sınıfını aç/kapat
  themeElements.forEach((element) => element.classList.toggle("active"));
});

// 'Yuborish' tugmasi bosilganda ism va telefon tekshiriladi
document.getElementById('go').addEventListener('click', function () {
  var ism = document.getElementById('n').value.trim();
  var tel = document.getElementById('p').value.trim();
  var kurs = document.getElementById('c').value;
  var xabar = document.getElementById('ok');

  xabar.style.display = 'block';
  if (ism && tel) {
    xabar.textContent = 'Rahmat, ' + ism + '! ' + kurs + ' kursi bo’yicha tez orada qo’ng’iroq qilamiz.';
  } else {
    xabar.textContent = 'Ism va telefon raqamingizni kiriting.';
  }
});
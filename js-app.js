const overview = document.getElementById('overview');
const showMessage = () =>{
    console.log('概要がクリックされました');
};
overview.addEventListner('click', showMessage, false);
  
document.getElementById('overview').onclick = () => {
    console.log('概要がクリックされました');
};

document.getElementById('text1').onchange = () => {
    console.log('text1の値が変更されました');  
  };

  document.getElementById('img1').onmouseover = () => {
    console.log('img1はKintoneの画像です');
};

document.getElementById('img1').onload = () => {
    console.log('img1が読み込まれました');
};
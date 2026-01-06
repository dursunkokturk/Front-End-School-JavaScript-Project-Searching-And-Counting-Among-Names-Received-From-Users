/*

Kullanıcıdan Alınan İsimler Arasında Arama ve Sayma

1) Kullanıcıdan kaç adet isim girmek istediği bilgisi alınacaktır.
2) Girilen sayı kadar:

    Kullanıcıdan isim alınacak
    Alınan isimler bir diziye eklenecektir
    Her eklemeden sonra mevcut isim console’a yazdırılacaktır

3) Daha sonra kullanıcıdan aranacak bir isim alınacaktır.
4) Dizi baştan sona gezilerek:

    Aranan ismin kaç kez geçtiği sayılacaktır.

5) Sonuç:

    İsim bulunduysa kaç kez geçtiği
    Bulunamadıysa uygun mesaj ile console’a yazdırılacaktır.

*/

let nameList = [];

let nameNumber = Number(prompt("Kaç Adet Isim Gireceksiniz"));

for (let i = 0; i < nameNumber; i++) {
  let name = prompt((i + 1) + ". Ismi Giriniz");
  nameList.push(name);
  console.log(`Güncel Liste : ${nameList}`);
}


let searchName = prompt("Aranacak Ismi Giriniz");

let count = 0;
for (let i = 0; i < nameList.length; i++) {
  if(nameList[i] === searchName){
    count++;
  }
}

console.log(`Aranan Isim : ${searchName} Toplam Giriş Sayısı : ${count}`);
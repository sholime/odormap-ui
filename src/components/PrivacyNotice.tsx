// The privacy notice shown at sign-up.
//
// RESPONSIBLE names who is responsible for the data and how to contact them.
// Change it here if the app is handed over to an association.

import type { Language } from '@odormap/common';

const RESPONSIBLE = 'Miloš Marinković, odormap.app@gmail.com';

export function PrivacyNotice({ language }: { language: Language }) {
  return language === 'hu' ? <Hungarian /> : <Serbian />;
}

function Serbian() {
  return (
    <div className="privacy">
      <p>
        OdorMap prikuplja prijave neprijatnih mirisa da bi se videlo gde i kada se javljaju i odakle dolaze.
      </p>
      <p>Čuvamo:</p>
      <ul>
        <li>Vaš email i ime, ako napravite nalog (gost nema ni jedno ni drugo);</li>
        <li>za svaku prijavu: tačnu lokaciju, vreme, jačinu i vrstu mirisa, komentar i vremenske prilike u tom trenutku.</li>
      </ul>
      <p>
        Drugi korisnici vide prijave i komentare, ali bez Vašeg imena. Samo administratori vide ko je poslao prijavu, da bi
        mogli da provere prijave i spreče zloupotrebu. Lokaciju svi u aplikaciji, pa i Vi, vide zaokruženu na oko
        200 m. Tačna lokacija se samo čuva i koristi za analizu izvora mirisa.
      </p>
      <p>
        Nalog možete da obrišete u svakom trenutku, pod „Moj nalog”. Vaše prijave tada ostaju na mapi, ali bez ikakve veze sa
        Vama i bez komentara.
      </p>
      <p>Za podatke je odgovoran: {RESPONSIBLE}.</p>
    </div>
  );
}

function Hungarian() {
  return (
    <div className="privacy">
      <p>
        Az OdorMap a kellemetlen szagokról szóló bejelentéseket gyűjti, hogy látható legyen, hol és mikor jelentkeznek, és
        honnan erednek.
      </p>
      <p>Amit tárolunk:</p>
      <ul>
        <li>az Ön e-mail-címét és nevét, ha fiókot hoz létre (vendégként egyiket sem);</li>
        <li>minden bejelentésnél: a pontos helyet, az időt, a szag erősségét és fajtáját, a megjegyzést és az akkori időjárást.</li>
      </ul>
      <p>
        A többi felhasználó látja a bejelentéseket és a megjegyzéseket, de az Ön neve nélkül. Csak az adminisztrátorok látják,
        ki küldte a bejelentést, hogy ellenőrizhessék a bejelentéseket és megakadályozzák a visszaéléseket. A helyet az alkalmazásban mindenki, Ön
        is, kb. 200 m-re kerekítve látja. A pontos helyet csak tároljuk, és a szagforrások elemzéséhez használjuk.
      </p>
      <p>
        Fiókját bármikor törölheti a „Fiókom” menüpontban. Bejelentései ekkor a térképen maradnak, de nem köthetők
        Önhöz, és megjegyzés nélkül.
      </p>
      <p>Az adatokért felelős: {RESPONSIBLE}.</p>
    </div>
  );
}

# Requirements Verification Checklist

## Overview
This document provides a systematic checklist to verify that all requirements from the specification are implemented and working correctly.

**Test Date:** [To be filled]
**Tester:** [To be filled]
**Version:** 1.0.0

---

## Cerința 1: Autentificare și Gestionare Cont

### 1.1 Formular de înregistrare
- [ ] Pagina `/register` este accesibilă
- [ ] Formularul afișează câmpul pentru email
- [ ] Formularul afișează câmpul pentru parolă
- [ ] Formularul afișează câmpul pentru confirmare parolă
- [ ] Toate câmpurile sunt vizibile și funcționale

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 1.2 Creare cont nou
- [ ] Completarea formularului cu date valide creează un cont
- [ ] Sistemul generează un token JWT
- [ ] Token-ul este returnat în răspuns
- [ ] Utilizatorul este autentificat automat după înregistrare
- [ ] Datele utilizatorului sunt salvate în baza de date

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 1.3 Autentificare cu credențiale valide
- [ ] Pagina `/login` este accesibilă
- [ ] Introducerea email-ului și parolei corecte autentifică utilizatorul
- [ ] Sistemul returnează un token JWT valid
- [ ] Utilizatorul este redirecționat după login
- [ ] Token-ul este stocat pentru sesiuni viitoare

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**


### 1.4 Credențiale invalide
- [ ] Introducerea email-ului inexistent afișează mesaj de eroare
- [ ] Introducerea parolei greșite afișează mesaj de eroare
- [ ] Accesul este refuzat pentru credențiale invalide
- [ ] Mesajele de eroare sunt clare și utile
- [ ] Nu se dezvăluie informații sensibile în mesajele de eroare

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 1.5 Deconectare
- [ ] Butonul de logout este vizibil când utilizatorul este autentificat
- [ ] Click pe logout invalidează sesiunea
- [ ] Utilizatorul este redirecționat la pagina de login
- [ ] Token-ul este șters din storage
- [ ] Accesul la rute protejate este blocat după logout

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 2: Gestionare Profil Personal

### 2.1 Formular profil
- [ ] Pagina `/profile` este accesibilă pentru utilizatori autentificați
- [ ] Formularul afișează câmpul pentru înălțime
- [ ] Formularul afișează câmpul pentru greutate actuală
- [ ] Formularul afișează câmpul pentru greutate dorită
- [ ] Câmpurile opționale (vârstă, gen, nivel activitate) sunt disponibile

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 2.2 Validare date profil
- [ ] Înălțimea trebuie să fie un număr pozitiv
- [ ] Greutatea actuală trebuie să fie un număr pozitiv
- [ ] Greutatea dorită trebuie să fie un număr pozitiv
- [ ] Mesaje de eroare apar pentru valori negative
- [ ] Mesaje de eroare apar pentru valori non-numerice

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 2.3 Salvare profil
- [ ] Click pe "Save" salvează datele în baza de date
- [ ] Mesaj de confirmare apare după salvare
- [ ] Datele persistă după refresh
- [ ] Profilul este asociat cu utilizatorul corect

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 2.4 Actualizare profil
- [ ] Modificarea datelor și salvarea suprascrie valorile anterioare
- [ ] Noile valori sunt afișate imediat
- [ ] Calculele (BMI, macros) se actualizează automat

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 2.5 Date incomplete
- [ ] Mesaj de avertizare apare când datele lipsesc
- [ ] Mesajul indică ce date sunt necesare
- [ ] Utilizatorul poate continua să folosească aplicația

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 3: Calculator BMI și Macronutrienți

### 3.1 Calcul BMI
- [ ] BMI este calculat automat când înălțimea și greutatea sunt introduse
- [ ] Formula folosită: greutate(kg) / (înălțime(m))²
- [ ] Valoarea BMI este afișată corect
- [ ] Calculul este precis (verificat manual)

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 3.2 Clasificare BMI
- [ ] BMI < 18.5 este clasificat ca "subponderal"
- [ ] BMI 18.5-24.9 este clasificat ca "normal"
- [ ] BMI 25-29.9 este clasificat ca "supraponderal"
- [ ] BMI ≥ 30 este clasificat ca "obez"
- [ ] Categoria este afișată clar

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 3.3 Calcul macronutrienți
- [ ] Macronutrienții sunt calculați când toate datele necesare sunt disponibile
- [ ] Calculul ia în considerare greutatea actuală și dorită
- [ ] Calculul ia în considerare nivelul de activitate
- [ ] Formula Mifflin-St Jeor este folosită corect

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 3.4 Afișare macronutrienți
- [ ] Caloriile zilnice sunt afișate
- [ ] Proteinele (în grame) sunt afișate
- [ ] Carbohidrații (în grame) sunt afișați
- [ ] Grăsimile (în grame) sunt afișate
- [ ] Valorile sunt realiste și utile

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 3.5 Recalculare automată
- [ ] Modificarea înălțimii recalculează BMI și macros
- [ ] Modificarea greutății actuale recalculează BMI și macros
- [ ] Modificarea greutății dorite recalculează macros
- [ ] Recalcularea este instantanee
- [ ] Nu sunt necesare acțiuni suplimentare de la utilizator

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 4: Înregistrare Antrenamente

### 4.1 Formular antrenament
- [ ] Pagina `/workouts` este accesibilă
- [ ] Butonul "Add Workout" este vizibil
- [ ] Formularul se deschide la click
- [ ] Toate câmpurile necesare sunt prezente

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 4.2 Câmpuri antrenament
- [ ] Câmp pentru dată (cu date picker)
- [ ] Câmp pentru tipul exercițiului
- [ ] Câmp pentru număr de seturi
- [ ] Câmp pentru număr de repetiții
- [ ] Câmpuri opționale pentru greutate și durată

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 4.3 Salvare antrenament
- [ ] Completarea formularului cu date valide salvează antrenamentul
- [ ] Antrenamentul este stocat în baza de date
- [ ] Antrenamentul este asociat cu utilizatorul corect
- [ ] Mesaj de confirmare apare după salvare

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 4.4 Vizualizare antrenamente
- [ ] Lista de antrenamente este afișată
- [ ] Antrenamentele sunt sortate cronologic invers (cele mai recente primele)
- [ ] Toate detaliile antrenamentului sunt vizibile
- [ ] Lista se actualizează după adăugare/editare/ștergere

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 4.5 Editare și ștergere
- [ ] Butonul "Edit" este disponibil pentru fiecare antrenament
- [ ] Click pe "Edit" deschide formularul cu date precompletate
- [ ] Modificările sunt salvate corect
- [ ] Butonul "Delete" este disponibil
- [ ] Confirmarea ștergerii funcționează
- [ ] Antrenamentul este șters din baza de date

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 5: Înregistrare Mese și Nutriție

### 5.1 Formular masă
- [ ] Pagina `/meals` este accesibilă
- [ ] Butonul "Add Meal" este vizibil
- [ ] Formularul se deschide la click
- [ ] Toate câmpurile necesare sunt prezente

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 5.2 Câmpuri masă
- [ ] Câmp pentru dată
- [ ] Câmp pentru numele mesei
- [ ] Selector pentru tipul mesei (breakfast/lunch/dinner/snack)
- [ ] Câmp pentru calorii
- [ ] Câmp pentru proteine
- [ ] Câmp pentru carbohidrați
- [ ] Câmp pentru grăsimi

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 5.3 Salvare masă
- [ ] Completarea formularului cu date valide salvează masa
- [ ] Masa este stocată în baza de date
- [ ] Masa este asociată cu utilizatorul corect
- [ ] Mesaj de confirmare apare după salvare

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 5.4 Vizualizare mese
- [ ] Lista de mese este afișată
- [ ] Mesele sunt sortate cronologic invers
- [ ] Toate detaliile mesei sunt vizibile
- [ ] Lista se actualizează după adăugare/editare/ștergere

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 5.5 Sumar zilnic
- [ ] Totalul de calorii pentru ziua curentă este afișat
- [ ] Totalul de proteine este afișat
- [ ] Totalul de carbohidrați este afișat
- [ ] Totalul de grăsimi este afișat
- [ ] Sumarul se actualizează automat la adăugarea/ștergerea meselor

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 6: Sugestii de Mese Personalizate

### 6.1 Generare sugestii
- [ ] Butonul pentru sugestii este vizibil
- [ ] Click pe buton generează sugestii
- [ ] Sugestiile sunt bazate pe macronutrienții calculați
- [ ] Sugestiile sunt relevante pentru obiectivele utilizatorului

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 6.2 Număr de opțiuni
- [ ] Cel puțin 3 opțiuni pentru mic dejun
- [ ] Cel puțin 3 opțiuni pentru prânz
- [ ] Cel puțin 3 opțiuni pentru cină
- [ ] Opțiuni pentru snack-uri (dacă aplicabil)

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 6.3 Detalii sugestii
- [ ] Numele mesei este afișat
- [ ] Ingredientele sunt listate
- [ ] Caloriile sunt afișate
- [ ] Macronutrienții sunt afișați
- [ ] Instrucțiile de preparare sunt disponibile (dacă aplicabil)

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 6.4 Adăugare sugestie la jurnal
- [ ] Butonul "Add to Journal" este disponibil pentru fiecare sugestie
- [ ] Click pe buton deschide formularul de masă
- [ ] Datele sunt precompletate din sugestie
- [ ] Utilizatorul poate modifica datele înainte de salvare
- [ ] Salvarea adaugă masa la jurnal

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 6.5 Filtrare restricții alimentare
- [ ] Opțiune pentru definirea restricțiilor alimentare
- [ ] Sugestiile respectă restricțiile definite
- [ ] Filtrarea funcționează corect

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 7: Vizualizare Progres și Analytics

### 7.1 Grafic evoluție greutate
- [ ] Pagina `/analytics` este accesibilă
- [ ] Graficul de greutate este afișat
- [ ] Datele sunt corecte
- [ ] Graficul este interactiv
- [ ] Axele sunt etichetate corect

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 7.2 Grafic aport caloric
- [ ] Graficul de calorii este afișat
- [ ] Datele zilnice sunt corecte
- [ ] Graficul este ușor de citit
- [ ] Legendele sunt clare

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 7.3 Statistici antrenamente
- [ ] Numărul total de antrenamente este afișat
- [ ] Frecvența antrenamentelor este calculată
- [ ] Tipurile de exerciții sunt sumarizate
- [ ] Statisticile sunt corecte

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 7.4 Selector perioadă
- [ ] Selector de dată este disponibil
- [ ] Opțiuni predefinite (7 zile, 30 zile, etc.)
- [ ] Graficele se actualizează la schimbarea perioadei
- [ ] Filtrarea funcționează corect

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 7.5 Date insuficiente
- [ ] Mesaj informativ când nu există suficiente date
- [ ] Mesajul explică ce date sunt necesare
- [ ] Utilizatorul este ghidat să adauge date

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 8: Design Responsive și Accesibilitate

### 8.1 Mobil (< 768px)
- [ ] Layout-ul se adaptează pentru ecrane mici
- [ ] Textul este lizibil fără zoom
- [ ] Butoanele sunt suficient de mari pentru tap
- [ ] Meniul hamburger funcționează
- [ ] Toate funcționalitățile sunt accesibile

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 8.2 Tabletă (768px - 1024px)
- [ ] Layout-ul folosește eficient spațiul disponibil
- [ ] Elementele sunt bine proporționate
- [ ] Navigarea este intuitivă
- [ ] Graficele sunt lizibile

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 8.3 Desktop (> 1024px)
- [ ] Layout-ul folosește întreaga lățime a ecranului
- [ ] Sidebar-ul este vizibil
- [ ] Conținutul este bine organizat
- [ ] Nu există spații goale excesive

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 8.4 Accesibilitate WCAG
- [ ] Contrast suficient pentru text (4.5:1)
- [ ] Navigare completă cu tastatura
- [ ] Etichete ARIA pentru elemente interactive
- [ ] Focus indicators vizibile
- [ ] Skip navigation links funcționează
- [ ] Compatibil cu screen readers

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 8.5 Funcționalitate pe toate dispozitivele
- [ ] Toate funcțiile sunt accesibile pe mobil
- [ ] Toate funcțiile sunt accesibile pe tabletă
- [ ] Toate funcțiile sunt accesibile pe desktop
- [ ] Experiența este consistentă

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 9: Validare și Tratare Erori

### 9.1 Mesaje de eroare specifice
- [ ] Fiecare câmp invalid afișează un mesaj specific
- [ ] Mesajele sunt clare și utile
- [ ] Mesajele apar în timp real sau la submit
- [ ] Mesajele dispar când eroarea este corectată

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 9.2 Prevenire submit incomplet
- [ ] Formularul nu se trimite dacă sunt câmpuri obligatorii goale
- [ ] Câmpurile obligatorii sunt evidențiate
- [ ] Mesaj general despre câmpurile obligatorii

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 9.3 Erori de server
- [ ] Erorile de server sunt prinse și gestionate
- [ ] Mesaje prietenoase pentru utilizator
- [ ] Detaliile tehnice sunt logate (nu afișate utilizatorului)
- [ ] Utilizatorul știe ce să facă în caz de eroare

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 9.4 Pierdere conexiune
- [ ] Indicator de status rețea este vizibil
- [ ] Mesaj informativ când conexiunea este pierdută
- [ ] Aplicația nu se blochează
- [ ] Funcționalitatea revine când conexiunea este restabilită

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 9.5 Indicatori de încărcare
- [ ] Spinner sau indicator apare pentru operații asincrone
- [ ] Indicatorul este vizibil dar nu intruziv
- [ ] Indicatorul dispare când operația se termină
- [ ] Utilizatorul știe că ceva se întâmplă

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Cerința 10: Persistență și Securitate Date

### 10.1 Hashing parole
- [ ] Parolele sunt hash-uite cu bcrypt
- [ ] Parolele nu sunt stocate în plain text
- [ ] Hash-ul este verificat corect la login

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 10.2 Validare JWT
- [ ] Token-ul JWT este validat pentru fiecare cerere autentificată
- [ ] Token-uri invalide sunt respinse
- [ ] Token-uri expirate sunt respinse
- [ ] Mesaje de eroare corespunzătoare

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 10.3 Izolare date utilizator
- [ ] Utilizatorul vede doar propriile date
- [ ] Cererile pentru date ale altor utilizatori sunt respinse
- [ ] Verificări de autorizare sunt implementate

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 10.4 Prevenire acces neautorizat
- [ ] Rute protejate necesită autentificare
- [ ] Middleware de autentificare funcționează corect
- [ ] Utilizatori neautentificați sunt redirecționați

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

### 10.5 Conexiuni securizate
- [ ] HTTPS este folosit în producție
- [ ] Headers de securitate sunt configurate (helmet)
- [ ] CORS este configurat corect
- [ ] Rate limiting este implementat

**Status:** ⬜ Pass | ⬜ Fail
**Notes:**

---

## Summary

### Overall Status
- **Total Requirements:** 50
- **Passed:** ___
- **Failed:** ___
- **Not Tested:** ___

### Critical Issues
1. [List any critical issues]

### Recommendations
1. [List recommendations]

### Sign-off
- [ ] All requirements verified
- [ ] All critical issues resolved
- [ ] Application ready for production

**Tester:** ___________________
**Date:** ___________________

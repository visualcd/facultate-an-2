# Document de Cerințe - Jurnal de Fitness și Nutriție Personal

## Introducere

Jurnalul de Fitness și Nutriție Personal este o aplicație web full-stack care permite utilizatorilor să își monitorizeze progresul în fitness și nutriție. Aplicația oferă funcționalități pentru înregistrarea antrenamentelor, urmărirea meselor, calcularea BMI și macronutrienților zilnici, precum și sugestii personalizate de mese pentru atingerea obiectivelor de greutate.

## Glosar

- **Sistem**: Jurnalul de Fitness și Nutriție Personal
- **Utilizator**: Persoana autentificată care folosește aplicația pentru a-și urmări progresul
- **Antrenament**: O sesiune de exerciții fizice înregistrată de utilizator
- **Masă**: O înregistrare a alimentelor consumate cu informații nutriționale
- **BMI**: Body Mass Index - indicator al greutății corporale
- **Macronutrienți**: Proteine, carbohidrați și grăsimi necesare zilnic
- **Profil Utilizator**: Informații personale (înălțime, greutate actuală, greutate dorită)
- **Sesiune**: Perioada în care un utilizator este autentificat în sistem

## Cerințe

### Cerința 1: Autentificare și Gestionare Cont

**User Story:** Ca utilizator, vreau să îmi pot crea un cont și să mă autentific în siguranță, astfel încât datele mele personale să fie protejate.

#### Criterii de Acceptare

1. WHEN un utilizator nou accesează pagina de înregistrare, THE Sistem SHALL afișa un formular cu câmpurile email, parolă și confirmare parolă
2. WHEN un utilizator completează formularul de înregistrare cu date valide, THE Sistem SHALL crea un cont nou și SHALL genera un token JWT
3. WHEN un utilizator înregistrat introduce credențiale valide, THE Sistem SHALL autentifica utilizatorul și SHALL returna un token JWT
4. WHEN un utilizator introduce credențiale invalide, THE Sistem SHALL afișa un mesaj de eroare și SHALL refuza accesul
5. WHEN un utilizator autentificat solicită deconectarea, THE Sistem SHALL invalida sesiunea curentă

### Cerința 2: Gestionare Profil Personal

**User Story:** Ca utilizator autentificat, vreau să îmi pot introduce și actualiza datele personale (înălțime, greutate actuală, greutate dorită), astfel încât să primesc calcule și recomandări personalizate.

#### Criterii de Acceptare

1. WHEN un utilizator autentificat accesează pagina de profil, THE Sistem SHALL afișa un formular cu câmpurile înălțime, greutate actuală și greutate dorită
2. WHEN un utilizator introduce înălțimea în centimetri și greutatea în kilograme, THE Sistem SHALL valida că valorile sunt numere pozitive
3. WHEN un utilizator salvează profilul cu date valide, THE Sistem SHALL stoca informațiile în baza de date
4. WHEN un utilizator actualizează datele profilului, THE Sistem SHALL suprascrie valorile anterioare cu cele noi
5. IF datele profilului lipsesc sau sunt incomplete, THEN THE Sistem SHALL afișa un mesaj de avertizare

### Cerința 3: Calculator BMI și Macronutrienți

**User Story:** Ca utilizator cu profil completat, vreau să văd calculul automat al BMI-ului și al macronutrienților zilnici necesari, astfel încât să înțeleg ce trebuie să consum pentru a-mi atinge obiectivele.

#### Criterii de Acceptare

1. WHEN un utilizator are înălțimea și greutatea actuală introduse, THE Sistem SHALL calcula BMI-ul folosind formula: greutate(kg) / (înălțime(m))²
2. WHEN BMI-ul este calculat, THE Sistem SHALL afișa valoarea și SHALL clasifica rezultatul (subponderal, normal, supraponderal, obez)
3. WHEN un utilizator are greutatea actuală și greutatea dorită introduse, THE Sistem SHALL calcula macronutrienții zilnici necesari (proteine, carbohidrați, grăsimi)
4. WHEN macronutrienții sunt calculați, THE Sistem SHALL afișa valorile în grame pentru fiecare macronutrient
5. WHEN datele profilului se modifică, THE Sistem SHALL recalcula automat BMI-ul și macronutrienții

### Cerința 4: Înregistrare Antrenamente

**User Story:** Ca utilizator autentificat, vreau să îmi pot înregistra antrenamentele zilnice cu detalii despre exerciții, seturi și repetiții, sa primesc sugetii de exerciții, seturi și repetiții astfel încât să îmi urmăresc progresul în fitness.

#### Criterii de Acceptare

1. WHEN un utilizator accesează secțiunea de antrenamente, THE Sistem SHALL afișa un formular pentru adăugarea unui antrenament nou
2. WHEN un utilizator adaugă un antrenament, THE Sistem SHALL solicita data, tipul exercițiului, numărul de seturi și numărul de repetiții
3. WHEN un utilizator salvează un antrenament cu date valide, THE Sistem SHALL stoca înregistrarea în baza de date asociată cu utilizatorul
4. WHEN un utilizator vizualizează lista de antrenamente, THE Sistem SHALL afișa toate antrenamentele în ordine cronologică inversă
5. WHEN un utilizator selectează un antrenament existent, THE Sistem SHALL permite editarea sau ștergerea acestuia

### Cerința 5: Înregistrare Mese și Nutriție

**User Story:** Ca utilizator autentificat, vreau să îmi pot înregistra mesele zilnice cu informații despre calorii și macronutrienți, astfel încât să monitorizez aportul nutrițional.

#### Criterii de Acceptare

1. WHEN un utilizator accesează secțiunea de mese, THE Sistem SHALL afișa un formular pentru adăugarea unei mese noi
2. WHEN un utilizator adaugă o masă, THE Sistem SHALL solicita data, numele mesei, caloriile, proteinele, carbohidrații și grăsimile
3. WHEN un utilizator salvează o masă cu date valide, THE Sistem SHALL stoca înregistrarea în baza de date asociată cu utilizatorul
4. WHEN un utilizator vizualizează lista de mese, THE Sistem SHALL afișa toate mesele în ordine cronologică inversă
5. WHEN un utilizator vizualizează o zi specifică, THE Sistem SHALL calcula și afișa totalul de calorii și macronutrienți consumați

### Cerința 6: Sugestii de Mese Personalizate

**User Story:** Ca utilizator cu obiective de greutate definite, vreau să primesc sugestii de mese adaptate nevoilor mele nutriționale, astfel încât să știu ce să consum pentru a-mi atinge obiectivele.

#### Criterii de Acceptare

1. WHEN un utilizator solicită sugestii de mese, THE Sistem SHALL genera recomandări bazate pe macronutrienții zilnici calculați
2. WHEN sugestiile sunt generate, THE Sistem SHALL afișa cel puțin 3 opțiuni de mese pentru fiecare categorie (mic dejun, prânz, cină)
3. WHEN un utilizator selectează o sugestie de masă, THE Sistem SHALL afișa detaliile complete (ingrediente, calorii, macronutrienți)
4. WHEN un utilizator adaugă o sugestie la jurnalul său, THE Sistem SHALL crea o înregistrare nouă de masă cu datele precompletate
5. WHERE utilizatorul are restricții alimentare definite, THE Sistem SHALL filtra sugestiile în consecință

### Cerința 7: Vizualizare Progres și Analytics

**User Story:** Ca utilizator cu date istorice înregistrate, vreau să văd grafice și statistici despre progresul meu, astfel încât să îmi evaluez evoluția în timp.

#### Criterii de Acceptare

1. WHEN un utilizator accesează secțiunea de progres, THE Sistem SHALL afișa grafice pentru evoluția greutății în timp
2. WHEN există date despre calorii, THE Sistem SHALL afișa un grafic cu aportul caloric zilnic
3. WHEN există date despre antrenamente, THE Sistem SHALL afișa statistici despre frecvența și tipurile de exerciții
4. WHEN un utilizator selectează o perioadă de timp, THE Sistem SHALL filtra datele și graficele pentru intervalul specificat
5. WHEN datele sunt insuficiente pentru grafice, THE Sistem SHALL afișa un mesaj informativ

### Cerința 8: Design Responsive și Accesibilitate

**User Story:** Ca utilizator care accesează aplicația de pe diferite dispozitive, vreau ca interfața să fie adaptată și ușor de folosit pe mobil, tabletă și desktop, astfel încât să am o experiență optimă indiferent de dispozitiv.

#### Criterii de Acceptare

1. WHEN un utilizator accesează aplicația de pe un dispozitiv mobil, THE Sistem SHALL afișa o interfață optimizată pentru ecrane mici
2. WHEN un utilizator accesează aplicația de pe o tabletă, THE Sistem SHALL adapta layout-ul pentru ecrane medii
3. WHEN un utilizator accesează aplicația de pe desktop, THE Sistem SHALL utiliza întreaga lățime a ecranului eficient
4. THE Sistem SHALL respecta principiile WCAG pentru accesibilitate (contrast, navigare cu tastatura, etichete ARIA)
5. WHEN un utilizator navighează prin aplicație, THE Sistem SHALL asigura că toate elementele interactive sunt accesibile și funcționale

### Cerința 9: Validare și Tratare Erori

**User Story:** Ca utilizator care interacționează cu formulare, vreau să primesc feedback clar despre erorile de validare, astfel încât să știu cum să corectez datele introduse.

#### Criterii de Acceptare

1. WHEN un utilizator introduce date invalide într-un formular, THE Sistem SHALL afișa mesaje de eroare specifice pentru fiecare câmp
2. WHEN un utilizator încearcă să trimită un formular incomplet, THE Sistem SHALL preveni trimiterea și SHALL evidenția câmpurile obligatorii
3. IF apare o eroare de server, THEN THE Sistem SHALL afișa un mesaj de eroare prietenos și SHALL loga detaliile tehnice
4. WHEN un utilizator pierde conexiunea la internet, THE Sistem SHALL afișa un mesaj informativ
5. WHEN o operație este în curs de procesare, THE Sistem SHALL afișa un indicator de încărcare

### Cerința 10: Persistență și Securitate Date

**User Story:** Ca utilizator care introduce date personale sensibile, vreau ca informațiile mele să fie stocate în siguranță și să fie accesibile doar mie, astfel încât să am încredere în protecția datelor.

#### Criterii de Acceptare

1. WHEN un utilizator creează un cont, THE Sistem SHALL stoca parola în format hash folosind un algoritm securizat
2. WHEN un utilizator face o cerere autentificată, THE Sistem SHALL valida token-ul JWT înainte de a permite accesul la date
3. WHEN un utilizator solicită date personale, THE Sistem SHALL returna doar datele asociate cu contul său
4. THE Sistem SHALL preveni accesul neautorizat la datele altor utilizatori prin verificări de autorizare
5. WHEN datele sunt transmise între client și server, THE Sistem SHALL utiliza conexiuni HTTPS securizate

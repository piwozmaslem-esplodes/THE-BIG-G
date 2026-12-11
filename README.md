# THE BIG G

**THE BIG G** to platforma sluzaca scisle do celow edukacyjnych. Zawiera ona quizy z roznych kategorii wiedzy,a takze mozliwosc sprawdzenia sie w rozrywkowych testach z wiedzy o grach video czy tez muzyce. Aplikacja polega na Open Trivia Database API, z ktorego czerpie szeroki zasob pytan z roznych dziedzin wiedzy.

# Aplikacja zawiera

- Strone glowna z wszelkimi madrymi cytatami na temat wiedzy.
- Wygodna w uzytkowaniu nawigacje pomiedzy podstronami.
- Szeroki zasob pytan z Open Trivia Database.
- Integracje z local storage, przez ktora mozna zapisywac lokalnie statystyki

# Funkcjonalosc
- Mozliwosc wybrania kategorii quizu, z osmiu roznych dziedzin.
- Mozliwosc wyboru trudnosci pytan z kazdej dziedziny.
- Mozliwosc sprawdzania postepu poprzez lokalnie zapisywane statystyki.
- Mozliwosc zobaczenia podsumowania quizow
- Obsluga bledow oraz wyjatkow.
- Responsywny interfejs dostosowany do zarowno komputerow jak i telefonow.
- Zabezpieczenie strony przed za dlugo ladujacym sie/niedzialajacym API.

# Lista uzytych technologii

- React
- JavaScript
- Vite
- React Router
- CSS
- Open Trivia Database API
- LocalStorage

# Lista uzytych bibliotek

- **React**:   stworzenie aplikacji za pomoca komponentow.
- **React DOM**:   wyswietlanie programu za pomoca przegladarki.
- **React Router DOM**:   nawigacja pomiedzy podstronami .
- **Vite**:   uruchomienie servera.

# Jak zainstalowac program

Aby lokalnie wlaczyc program nalezy:

1. sklonowac repozytorium:   
   git clone https://github.com/piwozmaslem-esplodes/THE-BIG-G.git

2. wybrac sciezke:   
   cd THE-BIG-G

3. zainstalowac dependencies:   
   npm install

4. wlaczyc server:   
   npm run dev

5. po skonczonych czynnosciach nalezy wejsc w link localhost wyswietlony w terminalu.   
➜  Local:   http://localhost:x/   
x - numer wyswietlony przez terminal

# API

[Open Trivia Database](https://opentdb.com/).

## Aktualna wersja aplikacji

[The Big G](https://the-big-g-six.vercel.app/).

# Struktura folderu src projektu

```text
src/
  components/
    CourseCard.jsx
    DifficultySelector.jsx
    QuizView.jsx
    QuestionCard.jsx
    Layout.jsx
    Navbar.jsx
  data/
    courses.js
  hooks/
    useQuestions.js
  pages/
    Home.jsx
    Courses.jsx
    Statistics.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```

# Wyglad Aplikacji

1.Przykladowy zrzut ekranu strony glownej:
<img width="1250" height="900" alt="ss1" src="https://github.com/user-attachments/assets/0f582961-758c-4c5c-839b-6c1bf8485d68" />

<br>
<br>
<br>
1.Przykladowy zrzut ekranu wykonywanego kursu:
<img width="1200" height="900" alt="ss2" src="https://github.com/user-attachments/assets/90211dc4-0474-4b11-a867-e56e22c1e006" />

<br>
<br>
<br>
1.Przykladowy zrzut ekranu statystyk uzytkownika:
<img width="1200" height="900" alt="ss3" src="https://github.com/user-attachments/assets/d9ccf281-a50a-4868-9811-bc5efdb31651" />

# Komponenty

## glowne komponenty

**App.jsx**

Główny komponent aplikacji. Odpowiada za konfigurację routingu i określa, która strona zostanie wyświetlona dla danego adresu URL.

**Courses.jsx**

Strona odpowiedzialna za wybór kategorii, poziomu trudności oraz przebieg quizu. Zarządza stanem wybranej kategorii i przekazuje dane do odpowiednich komponentów.

przyklad wyswietlania kursow w Courses.jsx:

```text
{courses
    .filter((course) => !course.fun)
    .map((course) => (
        <CourseCard
            key={course.id}
            course={course}
            onSelect={setSelectedCourse}
        />
    ))}
```
Jak dziala podany kod?: Kiedy uzytkownik wybiera kurs, setSelectedCourse aktualizuje stan w Courses.jsx, sprawiajac tym samym ze quizview wyswietla sie na stronie.

**Home.jsx**

Główna strona aplikacji sluzaca jako dashboard calej strony.

**Statistics.jsx**

Wyświetla zapisane wyniki użytkownika.

<br>

## Komponenty odpowiedzialne za wyglad strony

**Layout.jsx**

Wspólny układ stron. Zawiera nawigację, miejsce na aktualną stronę oraz stopkę.

**Navbar.jsx**

Odpowiada za nawigację pomiędzy stroną główną, kursami i statystykami. Wykorzystuje React Router.

<br>

## Komponenty wielokrotnego uzytku uzywane przez Courses.jsx

**CourseCard.jsx**

Wyświetla pojedynczą kategorię quizu. Dzięki wydzieleniu tego elementu można używać tego samego komponentu dla wielu kategorii.

Przyklad dzialania programu
```text

function CourseCard({ course, onSelect }) {
    return (
        <div className={`course-card ${course.fun ? "fun-card" : ""}`}>
            <span className="course-icon">{course.icon}</span>

            <h2>{course.name}</h2>
            <p>{course.description}</p>

            <button
                className="start-button"
                onClick={() => onSelect(course)}
            >
                {course.fun ? "Play for fun →" : "Start learning →"}
            </button>
        </div>
    );
}

export default CourseCard;
```
Jak to dziala?: komponent otrzymuje informacje o kursach przez props i wyswietla je w postaci karty. Nie zarzadza kursami, zamiast tego informuje komponent nadrzedny o kliknieciu przycisku poprzez uzytkownika

**DifficultySelector.jsx**

Pozwala użytkownikowi wybrać poziom trudności pytań.

**QuizView.jsx**

Odpowiada za wyświetlanie quizu i obsługę jego przebiegu.

**QuestionCard.jsx**

Wyświetla pojedyncze pytanie oraz dostępne odpowiedzi.

# Co sprawilo trudnosci w pisaniu programu i jak je rozwiazalem?

## Problemy

- Logika uzywania useStatei useEffect.
- Obsluga wyjatkow.
- Logika pisania wlasnego hooka.
- Logiczne podzielenie programu na komponenty.
  
## Rozwiazanie
- Skorzystanie z internetu w celu doinformowania sie.
- Sugerowanie sie konsola.


# Mozliwosci rozwoju projektu w przyszlosci

- Wzbogacenie sekcji kursow o wiecej quizow z API.
- Przetrzymywanie statystyk w bazie danych zamiast lokalnie za pomoca local storage.
- Mozliwosc ochrony danych przez funkcje logowania na strone.


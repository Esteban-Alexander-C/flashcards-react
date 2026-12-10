import { FlashcardDeck } from "./components/FlashcardDeck";

export function App(){
  return (
    <div className="min-vh-100 bg-body-tertiary d-flex flex-column justify-content-between py-5">
      <main className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-9 col-lg-7 col-xl-6">
            <header className="text-center mb-4">
              <h1 className="h2 fw-bold mb-1">Technical Flashcards</h1>
              <p className="text-muted mb-0">
                Test your knowledge in JavaScript, React, and TypeScript
              </p>
            </header>

            <FlashcardDeck />
          </div>
        </div>
      </main>

      <footer className="text-center text-muted small mt-5">
        Built with React, TypeScript &amp; Bootstrap 5
      </footer>
    </div>
  );
}

export default App;
import { useState } from 'react';

export default function ConditionalRenderingDemo() {
  const [activeTab, setActiveTab] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [itemCount, setItemCount] = useState(3);

  const tabs = [
    { label: '1. Metody warunkowego renderowania', id: 0 },
    { label: '2. Interaktywny toggle stanu', id: 1 },
    { label: '3. Porównanie metod', id: 2 }
  ];

  // Sekcja 2 — if statement
  function PersonInfoIf({ person }) {
    let phoneSection = null;

    if (person.phone !== undefined) {
      phoneSection = (
        <div style={s.phoneSection}>
          <strong>Tel:</strong> <a href={`tel:${person.phone}`}>{person.phone}</a>
        </div>
      );
    }

    return (
      <div style={s.infoCard}>
        <div><strong>{person.name}</strong></div>
        <div>Email: {person.email}</div>
        {phoneSection}
      </div>
    );
  }

  // Sekcja 3 — ternary operator
  function OnlineBadge({ isOnline }) {
    return (
      <span style={{
        ...s.badge,
        ...(isOnline ? s.badgeOnline : s.badgeOffline)
      }}>
        {isOnline ? '● Online' : '○ Offline'}
      </span>
    );
  }

  // Sekcja 4 — && operator (bezpieczna wersja)
  function ItemList({ count }) {
    return (
      <div>
        {count > 0 && (
          <div style={s.listBox}>
            <p>Masz {count} element{count !== 1 ? 'ów' : ''}:</p>
            <ul style={s.list}>
              {Array.from({ length: count }, (_, i) => (
                <li key={i}>Element {i + 1}</li>
              ))}
            </ul>
          </div>
        )}
        {count === 0 && (
          <p style={s.emptyMessage}>Brak elementów na liście</p>
        )}
      </div>
    );
  }

  // Sekcja 3 — Pułapka z 0
  function BadExample({ count }) {
    return (
      <div>
        {/* ❌ BŁĄD — wyświetli "0" jeśli count === 0 */}
        {count && <span>Masz {count} wiadomości</span>}
      </div>
    );
  }

  function GoodExample({ count }) {
    return (
      <div>
        {/* ✅ PRAWIDŁOWO */}
        {count > 0 && <span>Masz {count} wiadomości</span>}
      </div>
    );
  }

  const testPerson1 = { name: 'Jan Kowalski', email: 'jan@example.com', phone: '600 100 200' };
  const testPerson2 = { name: 'Jan Kowalski', email: 'jan.kowalski@example.com' };

  return (
    <div style={s.container}>
      <header style={s.header}>
        <h1>Lekcja: Conditional Rendering — renderowanie elementów pod warunkiem</h1>
        <p>Interaktywne demonstracje trzech metod warunkowego renderowania</p>
      </header>

      <nav style={s.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            style={{
              ...s.tabBtn,
              ...(activeTab === tab.id ? s.tabBtnActive : {})
            }}
            onClick={() => {
              setActiveTab(tab.id);
              setShowCode(false);
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div style={s.content}>
        {/* TAB 1: Metody warunkowego renderowania */}
        {activeTab === 0 && (
          <div>
            <h2 style={s.sectionTitle}>Sekcja 1 — Problem: element, który nie zawsze powinien się pojawić</h2>
            <p style={s.text}>
              Czasami element powinien być widoczny tylko pod określonym warunkiem. Oto trzy sposoby to osiągnąć:
            </p>

            <h3 style={s.subTitle}>Metoda 1: if (Sekcja 2)</h3>
            <p style={s.text}>Najprostsza, idealna dla złożonych warunków:</p>
            <pre style={s.code}>{`function PersonInfo({ person }) {
  let phoneSection = null;

  if (person.phone !== undefined) {
    phoneSection = (
      <div>
        <strong>Tel:</strong> {person.phone}
      </div>
    );
  }

  return (
    <address>
      <h3>{person.name}</h3>
      {phoneSection}
    </address>
  );
}`}</pre>

            <div style={s.demoBox}>
              <p style={s.demoLabel}>Demonstracja:</p>
              <div style={s.personGrid}>
                <PersonInfoIf person={testPerson1} />
                <PersonInfoIf person={testPerson2} />
              </div>
              <p style={s.text}>Telefon pojawia się tylko dla Jana, bo ma `phone` prop.</p>
            </div>

            <h3 style={s.subTitle}>Metoda 2: ternary ? : (Sekcja 3)</h3>
            <p style={s.text}>Krótka, dla wyboru między dwoma wariantami:</p>
            <pre style={s.code}>{`{isOnline
  ? <span className="badge-online">● Online</span>
  : <span className="badge-offline">○ Offline</span>
}`}</pre>

            <div style={s.demoBox}>
              <p style={s.demoLabel}>Demonstracja:</p>
              <OnlineBadge isOnline={true} />
              {' '}
              <OnlineBadge isOnline={false} />
              <p style={s.text}>Kolor i tekst zmieniają się na podstawie warunku.</p>
            </div>

            <h3 style={s.subTitle}>Metoda 3: && operator (Sekcja 4)</h3>
            <p style={s.text}>Najkrótsza, dla "pokaż lub nic":</p>
            <pre style={s.code}>{`{hasData && <DataComponent />}`}</pre>

            <div style={s.demoBox}>
              <p style={s.demoLabel}>Demonstracja:</p>
              <ItemList count={2} />
            </div>

            <button
              style={{ ...s.codeBtn, ...(showCode ? s.codeBtnActive : {}) }}
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? '▼ Ukryj tabelę porównawczą' : '▶ Pokaż tabelę porównawczą'}
            </button>

            {showCode && (
              <div style={s.codeBlock}>
                <table style={s.table}>
                  <thead>
                    <tr style={s.tableHeader}>
                      <th style={s.tableCell}>Metoda</th>
                      <th style={s.tableCell}>Kiedy</th>
                      <th style={s.tableCell}>Przykład</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={s.tableRow}>
                      <td style={s.tableCell}><strong>if</strong></td>
                      <td style={s.tableCell}>Złożona logika</td>
                      <td style={s.tableCell}>Wiele warunków</td>
                    </tr>
                    <tr style={s.tableRow}>
                      <td style={s.tableCell}><strong>ternary</strong></td>
                      <td style={s.tableCell}>Dwie gałęzie</td>
                      <td style={s.tableCell}>{`isOnline ? <Green /> : <Gray />`}</td>
                    </tr>
                    <tr style={s.tableRow}>
                      <td style={s.tableCell}><strong>&&</strong></td>
                      <td style={s.tableCell}>Pokaż lub nic</td>
                      <td style={s.tableCell}>{`hasData && <Data />`}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Interaktywny toggle */}
        {activeTab === 1 && (
          <div>
            <h2 style={s.sectionTitle}>Sekcja 2-4 — Interaktywny toggle: kliknij przycisk, zobacz zmianę</h2>
            <p style={s.text}>
              Zmiana state w React powoduje re-render komponentu, co zmienia rendering warunkowy:
            </p>

            <div style={s.interactiveBox}>
              <h3 style={s.subTitle}>Toggle Online/Offline</h3>
              <p style={s.text}>Stan: <strong>{isOnline ? 'Online' : 'Offline'}</strong></p>
              <OnlineBadge isOnline={isOnline} />
              <button
                style={{ ...s.actionBtn, marginTop: '10px' }}
                onClick={() => setIsOnline(!isOnline)}
              >
                Zmień status
              </button>

              <p style={s.text} style={{ marginTop: '20px' }}>
                Warunkowy HTML:
              </p>
              <pre style={s.code}>{`{isOnline
  ? <span style={{ color: 'green' }}>● Online</span>
  : <span style={{ color: 'gray' }}>○ Offline</span>
}`}</pre>
            </div>

            <div style={s.interactiveBox}>
              <h3 style={s.subTitle}>Toggle Lista/Pusta (Sekcja 1)</h3>
              <p style={s.text}>Liczba elementów: <strong>{itemCount}</strong></p>
              <div style={s.buttonGroup}>
                <button
                  style={s.actionBtn}
                  onClick={() => setItemCount(Math.max(0, itemCount - 1))}
                >
                  - Zmniejsz
                </button>
                <button
                  style={s.actionBtn}
                  onClick={() => setItemCount(itemCount + 1)}
                >
                  + Zwiększ
                </button>
              </div>

              <ItemList count={itemCount} />

              <p style={s.text}>Kod:</p>
              <pre style={s.code}>{`{count > 0 && (
  <div>Masz {count} elementów</div>
)}
{count === 0 && (
  <p>Brak elementów</p>
)}`}</pre>
            </div>
          </div>
        )}

        {/* TAB 3: Porównanie i pułapka */}
        {activeTab === 2 && (
          <div>
            <h2 style={s.sectionTitle}>Sekcja 4 — ⚠️ PUŁAPKA: operator && z wartością 0</h2>
            <p style={s.text}>
              Operator && zwraca pierwszy falsy element. Jeśli wartość to 0, React wyświetli je!
            </p>

            <div style={s.warningBox}>
              <p style={{ margin: '0 0 10px 0' }}>
                <strong>Problem:</strong>
              </p>
              <pre style={s.code}>{`const items = [];
// ❌ BŁĄD — wyświetli "0" jeśli items.length === 0
{items.length && <List items={items} />}`}</pre>
            </div>

            <h3 style={s.subTitle}>Demonstracja pułapki:</h3>
            <div style={s.trapDemo}>
              <div>
                <p style={s.demoLabel}>Niepoprawnie:</p>
                <div style={s.errorBox}>
                  <BadExample count={0} />
                  {!0 ? null : <span>0</span>}
                  {/* Wyświetli "0" */}
                </div>
              </div>

              <div>
                <p style={s.demoLabel}>Poprawnie:</p>
                <div style={s.successBox}>
                  <GoodExample count={0} />
                  {/* Nic się nie wyświetli */}
                </div>
              </div>
            </div>

            <div style={s.codeBlock}>
              <p style={s.codeLabel}>Jak to naprawić:</p>
              <pre style={s.code}>{`// Opcja 1: porównaj na wartość
{count > 0 && <span>Masz {count} wiadomości</span>}

// Opcja 2: użyj ternary
{count ? <span>Masz {count}</span> : null}

// Opcja 3: jawnie konwertuj na boolean
{Boolean(count) && <span>Masz {count}</span>}`}</pre>
            </div>

            <h3 style={s.subTitle}>Podobnie z innymi falsy wartościami:</h3>
            <div style={s.codeBlock}>
              <pre style={s.code}>{`// ❌ Może wyświetlić 0, '', false itd:
{value && <Element />}

// ✅ Bezpieczeniej — zawsze sprawdzaj dokładnie:
{value > 0 && <Element />}
{value !== '' && <Element />}
{value === true && <Element />}`}</pre>
            </div>

            <div style={s.infoBox}>
              <strong>Reguła:</strong> Jeśli pracujesz z liczbami i && operator, zawsze porównuj na konkretną wartość ( 0, === 0, etc.) zamiast polegać na truthy/falsy.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  container: {
    background: '#f0f2f5',
    minHeight: '100vh',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  header: {
    background: 'white',
    padding: '30px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  tabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    background: 'white',
    padding: '10px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    flexWrap: 'wrap',
  },
  tabBtn: {
    padding: '10px 16px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  tabBtnActive: {
    background: '#0d6efd',
    color: 'white',
  },
  content: {
    background: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    color: '#0d6efd',
    marginBottom: '15px',
    fontSize: '18px',
  },
  subTitle: {
    fontSize: '15px',
    marginBottom: '10px',
    color: '#333',
    fontWeight: '600',
    marginTop: '20px',
  },
  text: {
    color: '#666',
    lineHeight: '1.6',
    marginBottom: '15px',
    fontSize: '14px',
  },
  code: {
    background: '#2d3748',
    color: '#a0aec0',
    padding: '12px',
    borderRadius: '4px',
    overflow: 'auto',
    fontSize: '12px',
    lineHeight: '1.5',
    marginBottom: '10px',
  },
  codeBtn: {
    background: '#198754',
    color: 'white',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    marginBottom: '15px',
  },
  codeBtnActive: {
    background: '#0d6efd',
  },
  codeBlock: {
    background: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '4px',
    padding: '15px',
    marginBottom: '15px',
  },
  codeLabel: {
    fontWeight: 'bold',
    marginBottom: '8px',
    color: '#333',
    fontSize: '13px',
  },
  demoBox: {
    background: '#f0f7ff',
    border: '1px solid #0d6efd',
    borderRadius: '6px',
    padding: '15px',
    marginBottom: '15px',
  },
  demoLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#0d6efd',
    marginBottom: '10px',
  },
  personGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
    marginBottom: '10px',
  },
  infoCard: {
    background: 'white',
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '12px',
  },
  phoneSection: {
    marginTop: '8px',
    paddingTop: '8px',
    borderTop: '1px solid #eee',
    fontSize: '13px',
  },
  badge: {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: '12px',
    fontSize: '13px',
    fontWeight: '600',
  },
  badgeOnline: {
    background: '#d4edda',
    color: '#155724',
  },
  badgeOffline: {
    background: '#e2e3e5',
    color: '#383d41',
  },
  listBox: {
    background: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '4px',
    padding: '12px',
    marginBottom: '10px',
  },
  list: {
    marginTop: '10px',
    paddingLeft: '20px',
  },
  emptyMessage: {
    color: '#999',
    fontStyle: 'italic',
    fontSize: '13px',
  },
  interactiveBox: {
    background: '#f0f7ff',
    border: '2px solid #0d6efd',
    borderRadius: '6px',
    padding: '15px',
    marginBottom: '20px',
  },
  actionBtn: {
    background: '#0d6efd',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '500',
  },
  buttonGroup: {
    display: 'flex',
    gap: '8px',
    marginBottom: '15px',
  },
  warningBox: {
    background: '#fff3cd',
    border: '1px solid #ffc107',
    borderRadius: '6px',
    padding: '15px',
    marginBottom: '15px',
  },
  trapDemo: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
    marginBottom: '15px',
  },
  errorBox: {
    background: '#f8d7da',
    border: '1px solid #f5c6cb',
    borderRadius: '4px',
    padding: '12px',
    color: '#721c24',
    minHeight: '40px',
  },
  successBox: {
    background: '#d4edda',
    border: '1px solid #c3e6cb',
    borderRadius: '4px',
    padding: '12px',
    color: '#155724',
    minHeight: '40px',
  },
  infoBox: {
    background: '#f0f7ff',
    border: '1px solid #0d6efd',
    color: '#0c5aa0',
    padding: '15px',
    borderRadius: '6px',
    fontSize: '14px',
    lineHeight: '1.6',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '13px',
  },
  tableHeader: {
    background: '#f8f9fa',
  },
  tableRow: {
    borderBottom: '1px solid #dee2e6',
  },
  tableCell: {
    padding: '10px',
    textAlign: 'left',
    borderRight: '1px solid #dee2e6',
  },
  comparison: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px',
    marginBottom: '15px',
  },
};

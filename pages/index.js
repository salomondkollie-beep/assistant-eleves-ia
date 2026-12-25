import { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [question, setQuestion] = useState('');
  const [reponse, setReponse] = useState('');
  const [chargement, setChargement] = useState(false);

  const poserQuestion = async () => {
    if (!question.trim()) return;
    
    setChargement(true);
    setReponse(''); // Efface l'ancienne réponse
    
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });
      const data = await res.json();
      setReponse(data.reponse || "Désolé, une erreur est survenue.");
    } catch (error) {
      setReponse("Erreur de connexion. Vérifie que tout est bien configuré.");
    }
    setChargement(false);
  };

  return (
    <>
      <Head>
        <title>Assistant Élèves IA</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div style={{
        maxWidth: '600px',
        margin: '40px auto',
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#4F46E5', marginBottom: '30px' }}>
          🎓 Assistant Élèves IA
        </h1>
        
        <div style={{
          background: '#f9fafb',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
        }}>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Pose ta question ici (ex: Explique-moi le théorème de Pythagore)..."
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              fontSize: '16px',
              fontFamily: 'inherit',
              boxSizing: 'border-box'
            }}
          />
          <button
            onClick={poserQuestion}
            disabled={chargement}
            style={{
              width: '100%',
              padding: '14px',
              background: chargement ? '#9ca3af' : '#4F46E5',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: chargement ? 'not-allowed' : 'pointer',
              marginTop: '15px',
              transition: 'background 0.3s'
            }}
          >
            {chargement ? 'L\'IA réfléchit...' : 'Demander à l\'IA ✨'}
          </button>
        </div>

        {reponse && (
          <div style={{
            background: '#eef2ff',
            padding: '20px',
            borderRadius: '12px',
            marginTop: '20px',
            textAlign: 'left',
            borderLeft: '4px solid #4F46E5'
          }}>
            <strong style={{ color: '#4F46E5', display: 'block', marginBottom: '10px' }}>
              💡 Réponse de l'IA :
            </strong>
            <p style={{ lineHeight: '1.6', color: '#374151', whiteSpace: 'pre-wrap' }}>
              {reponse}
            </p>
          </div>
        )}
      </div>
    </>
  );
}

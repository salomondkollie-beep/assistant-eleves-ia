export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const { question } = req.body;
    
    // On envoie la question à Hugging Face
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        headers: { 
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json"
        },
        method: "POST",
        body: JSON.stringify({
          inputs: `<s>[INST] Tu es un assistant pédagogique bienveillant, clair et encourageant pour les élèves. Réponds de manière structurée, simple et adaptée à un niveau scolaire. \n\n${question} [/INST]`,
          parameters: { 
            max_new_tokens: 500, 
            return_full_text: false 
          }
        }),
      }
    );

    const result = await response.json();
    
    // On récupère la réponse de l'IA
    const reponse = result[0].generated_text.trim();

    res.status(200).json({ reponse });
  } catch (error) {
    console.error("Erreur Hugging Face:", error);
    res.status(500).json({ error: "Une erreur est survenue lors de la connexion à l'IA." });
  }
}
import OpenAI from 'openai';

// On configure l'IA avec la clé secrète qu'on ajoutera plus tard
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  // On s'assure que c'est bien une demande d'envoi de question
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const { question } = req.body;
    
    // On envoie la question à l'IA
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Un modèle rapide, efficace et économique
      messages: [
        {
          role: "system",
          content: "Tu es un assistant pédagogique bienveillant, clair et encourageant pour les élèves. Réponds de manière structurée, simple et adaptée à un niveau scolaire."
        },
        {
          role: "user",
          content: question
        }
      ],
    });

    // On renvoie la réponse de l'IA à l'application
    res.status(200).json({ reponse: completion.choices[0].message.content });
  } catch (error) {
    console.error("Erreur OpenAI:", error);
    res.status(500).json({ error: "Une erreur est survenue lors de la connexion à l'IA." });
    }
}

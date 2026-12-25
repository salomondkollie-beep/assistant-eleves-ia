export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Methode non autorisee" });
  }
  try {
    const question = req.body.question;
    const prompt = "[INST] Tu es un assistant scolaire bienveillant pour les eleves. Reponds de facon claire et simple. " + question + " [/INST]";
    const response = await fetch("https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2", {
      headers: {
        Authorization: "Bearer " + process.env.HUGGINGFACE_API_KEY,
        "Content-Type": "application/json"
      },
      method: "POST",
      body: JSON.stringify({
        inputs: prompt,
        parameters: { max_new_tokens: 400, return_full_text: false }
      })
    });
    const result = await response.json();
    let reponse = "Dommage, je n'ai pas pu generer de reponse.";
    if (Array.isArray(result) && result[0] && result[0].generated_text) {
      reponse = result[0].generated_text.trim();
    } else if (result && result.generated_text) {
      reponse = result.generated_text.trim();
    }
    res.status(200).json({ reponse: reponse });
  } catch (error) {
    res.status(500).json({ error: "Erreur de connexion a l'IA." });
  }
}
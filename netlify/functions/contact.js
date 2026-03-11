exports.handler = async (event, context) => {
  // Autoriser uniquement POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Méthode non autorisée" })
    };
  }

  try {
    const data = JSON.parse(event.body);
    const { name, email, message } = data;

    // Validation simple
    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Champs requis manquants" })
      };
    }

    // Ici vous pourriez envoyer un email via SendGrid, etc.
    // Pour l'exemple, on simule juste le succès

    console.log("Nouveau message de:", name, email);
    console.log("Message:", message);

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        success: true,
        message: "Message reçu ! Nous vous répondrons bientôt.",
        receivedAt: new Date().toISOString()
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Erreur serveur" })
    };
  }
};

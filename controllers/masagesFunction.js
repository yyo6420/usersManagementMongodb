export const encryptMasage = async (request, response) => {
  try {
    const mongoConnection = request.mongoConnection;
    const usersCollection = mongoConnection.collection("details");
    const now = new Date();

    const newMasage = {
      username: request.body.username || "",
      password: request.body.password || "",
      cipher_type: request.body.cipher_type || "",
      encrypted_text: request.body.encrypted_text || "",
      inserted_at: now,
    };

    if (
      newMasage.username === "" ||
      newMasage.password === "" ||
      newMasage.cipher_type === "" ||
      newMasage.encrypted_text === ""
    ) {
      response.status(400).json({
        message: "error",
        data: "You must type an username, pasword, cipher_type and encrypted_text",
      });
    }

    const user = await usersCollection.findOne({
      _username: newMasage.username,
      _password: newMasage.password,
    });

    if (user) {

    }
  } catch (error) {
    console.error(error);
    response.status(500).json({ message: "error" + error.message, data: null });
  }
};

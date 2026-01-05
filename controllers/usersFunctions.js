export const createUser = async (request, response) => {
  try {
    const mongoConnection = request.mongoConnection;
    const usersCollection = mongoConnection.collection("details");

    const newUser = {
      username: request.body.username || "",
      password: request.body.password || "",
    };

    if (newUser.username === "" || newUser.password === "") {
      return response.status(400).json({
        message: "error",
        data: "you must type a username and password",
      });
    }

    const insertion = await usersCollection.insertOne(newUser);

    const user = await usersCollection.findOne({ _id: insertion.insertedId });

    response
      .status(201)
      .json({
        message: "success",
        data: { id: user["_id"], username: user["username"] },
      });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return response.status(409).json({
        message: "error",
        data: null,
        message: "A user with this username already exists",
      });
    }
    response
      .status(500)
      .json({ message: "error: " + error.message, data: null });
  }
};

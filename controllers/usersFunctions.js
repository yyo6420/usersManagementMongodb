export const createUser = async (request, response) => {
  try {
    const mongoConnection = request.mongoConnection;
    const usersCollection = mongoConnection.collection("details");

    const newUser = {
      username: request.body.username || "",
      password: request.body.password || "",
    };

    if (newUser.username === "" || newUser.password === "") {
      response.status(400).json({
        massage: "erorr",
        data: "you must type a username and password",
      });
    }

    const insertion = await usersCollection.insertOne(newUser);

    const user = await usersCollection.findOne({ _id: insertion.insertId });

    response.status(201).json({ massage: "success", data: user });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return response.status(409).json({
        msg: "error",
        data: null,
        message: "A todo with this title already exists",
      });
    }
    response.status(500).json({ msg: "error: " + err.message, data: null });
  }
};

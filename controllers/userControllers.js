import prisma from "../config/prisma.js";

export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const createUser = async (req, res) => {
  try {
    const { first_name, last_name, age, email } = req.body;
    const user = await prisma.user.create({
      data: {
        first_name,
        last_name,
        age,
        email,
      },
    });

    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { first_name, last_name, age, email } = req.body;

    const foundUser = await prisma.user.findUnique({
      where: {
        id,
      },
    });
    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = await prisma.user.update({
      where: {
        id,
      },
      data: {
        first_name,
        last_name,
        age,
        email,
      },
    });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const foundUser = await prisma.user.findUnique({
      where: {
        id,
      },
    });
    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = await prisma.user.delete({
      where: {
        id,
      },
    });
    res.json({
      message: "User deleted successfully",
      user: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

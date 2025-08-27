export const home = async (req, res) => {
  res.send("Welcome to Home");
};

export const about = async (req, res) => {
  res.send("Welcome to about");
};
export const contact = async (req, res) => {
  res.send("Welcome to Contact");
};
export const login = async (req, res) => {
  res.send("Welcome to Login");
};

export const contactData = async (req, res) => {
  res.send(`Welcome to contact ${req.params.id}`);
};

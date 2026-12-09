const studentFieldValidators = {
  name: (value) => typeof value === "string" && value.trim().length > 0,
  email: (value) => typeof value === "string" && value.trim().length > 0,
  department: (value) => typeof value === "string" && value.trim().length > 0,
  age: (value) => Number.isFinite(value) && value >= 18 && value <= 100,
  password: (value) => typeof value === "string" && value.trim().length > 0,
};

const requiredStudentFields = ["name", "email", "department", "age"];

function createStudentValidator({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ message: "Invalid student data" });
    }

    if (typeof body.age === "string" && body.age.trim() !== "") {
      const parsedAge = Number(body.age);
      if (Number.isFinite(parsedAge)) {
        body.age = parsedAge;
      }
    }

    const fields = Object.keys(body);
    const hasMissingField =
      !partial && requiredStudentFields.some((field) => !Object.hasOwn(body, field));
    const hasInvalidField = fields.some(
      (field) =>
        !Object.hasOwn(studentFieldValidators, field) ||
        !studentFieldValidators[field](body[field]),
    );

    if (fields.length === 0 || hasMissingField || hasInvalidField) {
      return res.status(400).json({ message: "Invalid student data" });
    }

    next();
  };
}

export const validateSchema = {
  addStudent: createStudentValidator(),
  updateStudent: createStudentValidator({ partial: true }),
};

export default validateSchema;

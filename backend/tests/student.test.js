import request from "supertest";
import app from "../app.js";
import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";

const agent = request.agent(app);

beforeAll(async () => {
  await connectTestDB();
}, 60000);

beforeEach(async () => {
  await clearTestDB();
  await agent.post("/api/students/register").send({
    name: "Test Admin",
    email: "admin@test.com",
    department: "IT",
    age: 25,
    password: "password123",
    role: "admin",
  });
  await agent.post("/api/students/login").send({
    email: "admin@test.com",
    password: "password123",
  });
}, 60000);

afterAll(async () => {
  await closeTestDB();
}, 60000);

describe("Student API Testing", () => {
  test("GET students", async () => {
    const response = await agent.get("/api/students");
    expect(response.statusCode).toBe(200);
  });

  test("POST student", async () => {
    const newStudent = {
      name: "pratho",
      email: "pratho@gmail.com",
      department: "CSE",
      age: 22,
      password: "password123",
    };
    const response = await agent.post("/api/students").send(newStudent);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
  });

  test("put student", async () => {
    const newStudent = {
      name: "pratho",
      email: "pratho@gmail.com",
      department: "CSE",
      age: 22,
      password: "password123",
    };

    const response = await agent.post("/api/students").send(newStudent);
    const studentId = response.body.student._id;

    const updatedStudent = {
      name: "sri",
      email: "sri@gmail.com",
      department: "CSBS",
      age: 32,
    };

    const respons = await agent
      .put(`/api/students/${studentId}`)
      .send(updatedStudent);

    expect(respons.statusCode).toBe(200);
  });
});

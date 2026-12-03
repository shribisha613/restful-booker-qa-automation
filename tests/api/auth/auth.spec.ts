import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";

test.describe("Api Authentication", () => {
  test("should return a successful auth health check", async ({ request }) => {
    const response = await request.get(`/api/auth/actuator/health`);
     expect(response.status()).toBe(200);
  });

  test("should authenticate with valid credentials", async ({ request }) => {
    const response = await request.post(`/api/auth/login`, {
      data: {
        username: "admin",
        password: "password",
      },
    });

    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/json");
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty("token");
    expect(typeof responseBody.token).toBe("string");
    expect(responseBody.token.length).toBeGreaterThan(0);
  });

  test("should authenticate through the backend and receive an auth cookie", async ({
    request,
  }) => {
    const response = await request.post(
      `${process.env.BACKEND_AUTH_URL}/login`,
      {
        data: {
          username: "admin",
          password: "password",
        },
      },
    );
    expect(response.status()).toBe(200);
    expect(response.headers()["set-cookie"]).toContain("token=");
  });

  test("should validate an authenticated admin user", async ({ request}) => {
    const loginResponse = await request.post(
      `${process.env.BACKEND_AUTH_URL}/login`,
      {
        data: {
          username: "admin",
          password: "password",
        },
      },
    );

    expect(loginResponse.status()).toBe(200);
    const setCookie = loginResponse.headers()["set-cookie"];
    const token = setCookie.match(/token=([^;]+)/)?.[1];
    expect(token).toBeTruthy();
    const validationResponse = await request.post(
      `${process.env.BACKEND_AUTH_URL}/validate`,
      {
        data: { token },
      },
    );
    expect(validationResponse.status()).toBe(200);
  });

  test("should successfully log out an authenticated admin user", async ({
    request
  }) => {
   
    const loginResponse = await request.post(
      `${process.env.BACKEND_AUTH_URL}/login`,
      {
        data: {
          username: "admin",
          password: "password",
        },
      },
    );
    expect(loginResponse.status()).toBe(200)
    const setCookie = loginResponse.headers()["set-cookie"]
    const token = setCookie.match(/token=([^;]+)/)?.[1]
    expect(token).toBeTruthy()

    const logOutResponse = await request.post(`${process.env.BACKEND_AUTH_URL}/logout`, {

        data : {
            token : token
        }
      
    })
    expect(logOutResponse.status()).toBe(200)

    const validationResponse = await request.post(`${process.env.BACKEND_AUTH_URL}/validate`, {
        data: {
            token : token
        }
    })
    expect(validationResponse.status()).toBe(403)
    

  });
});

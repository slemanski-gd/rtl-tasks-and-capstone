import authReducer, {
  logout,
  login,
  signUp,
  setUser,
} from "../../auth/authSlice";
import { User } from "../../types/User";

const initialState = {
  user: null,
  status: "idle" as "idle" | "loading" | "succeeded" | "failed",
  error: null as string | null,
};

const mockedUser: User = {
  id: "1",
  name: "Test User",
  email: "testuser@example.com",
  password: "password123",
};

describe("authSlice", () => {
  it("should return initial state on first run", () => {
    const nextState = initialState;
    const action = { type: "" };
    const result = authReducer(undefined, action);
    expect(result).toEqual(nextState);
  });

  it("login fulfilled, pending, rejected", () => {
    const fulfilledAction = {
      type: login.fulfilled.type,
      payload: mockedUser,
    };
    const pendingAction = {
      type: login.pending.type,
    };
    const rejectedAction = {
      type: login.rejected.type,
      error: { message: "Login failed" },
    };

    let result = authReducer(initialState, pendingAction);
    expect(result.status).toBe("loading");
    result = authReducer(result, fulfilledAction);
    expect(result.user).toEqual(mockedUser);
    expect(result.status).toBe("succeeded");

    result = authReducer(result, rejectedAction);
    expect(result.status).toBe("failed");
    expect(result.error).toBe("Login failed");
  });

  it("signump fulfilled, pending, rejected", () => {
    const fulfilledAction = {
      type: signUp.fulfilled.type,
      payload: mockedUser,
    };
    const pendingAction = {
      type: signUp.pending.type,
    };
    const rejectedAction = {
      type: signUp.rejected.type,
      error: { message: "Sign Up failed" },
    };

    let result = authReducer(initialState, pendingAction);
    expect(result.status).toBe("loading");

    result = authReducer(result, fulfilledAction);
    expect(result.user).toEqual(mockedUser);
    expect(result.status).toBe("succeeded");

    result = authReducer(result, rejectedAction);
    expect(result.status).toBe("failed");
    expect(result.error).toBe("Sign Up failed");
  });

  it("should handle logout", () => {
    const loggedInState = {
      user: mockedUser,
      status: "succeeded" as "idle" | "loading" | "succeeded" | "failed",
      error: null as string | null,
    };
    const action = logout();
    const result = authReducer(loggedInState, action);
    expect(result.user).toBeNull();
    expect(result.status).toBe("idle");
  });

  it("should handle setUser", () => {
    const action = setUser(mockedUser);
    const result = authReducer(initialState, action);
    expect(result.user).toEqual(mockedUser);
    expect(result.status).toBe("succeeded");
  });
});

import * as React from 'react';
import { AuthContext } from './authContext';

export default function Auth() {
    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [error, setError] = React.useState("");
    const [message, setMessage] = React.useState("");

    const [formState, setFormState] = React.useState(0); // 0 = Login, 1 = Register

    const { handleRegister, handleLogin } = React.useContext(AuthContext);

    let handleAuth = async (e) => {
        e.preventDefault(); // Prevent the default form submission
        console.log("Form submitted"); // Debug log to check if function is triggered
        try {
            if (formState === 0) {
                // Login action
                let result = await handleLogin(email, password);
                if (result) {
                    console.log(result); // Success message or action after login
                    // Optionally redirect or show success message
                }
            } else if (formState === 1) {
                // Register action
                let result = await handleRegister(email, username, password);
                console.log(result);
                setUsername(""); // Clear username
                setPassword(""); // Clear password
                setEmail("");    // Clear email
                setMessage(result);  // Set success message
                setError("");        // Clear error message
                setFormState(0);     // Switch to login form
            }
        } catch (err) {
            console.log(err); // Log the error for debugging
            let errorMessage = err?.response?.data?.message || "Something went wrong!";
            setError(errorMessage);  // Set error message if request fails
        }
    };

    return (
        <div className="card m-auto mt-5 text-center" style={{ width: "30vw" }}>
            <div className="card-body">
                <h3 className="card-title">Welcome to Zerodha</h3>
                <button
                    className={`p-2 btn fs-5 m-2 mb-5 ${formState === 0 ? "btn-primary" : "btn-outline-primary"}`}
                    onClick={() => setFormState(0)}
                >
                    Login
                </button>
                <button
                    className={`p-2 btn fs-5 m-2 mb-5 ${formState === 1 ? "btn-primary" : "btn-outline-primary"}`}
                    onClick={() => setFormState(1)}
                >
                    Register
                </button>
                <form onSubmit={handleAuth}>
                    {formState === 1 && (
                        <div className="row mb-3">
                            <label htmlFor="colFormLabel" className="col-sm-2 col-form-label col-form-label-lg">Username</label>
                            <div className="col-sm-10">
                                <input
                                    type="text"
                                    className="form-control form-control-lg"
                                    id="colFormLabel"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Username"
                                />
                            </div>
                        </div>
                    )}
                    <div className="row mb-3">
                        <label htmlFor="colFormLabelLg" className="col-sm-2 col-form-label col-form-label-lg">Email</label>
                        <div className="col-sm-10">
                            <input
                                type="email"
                                className="form-control form-control-lg"
                                id="colFormLabelLg"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="row mb-5">
                        <label htmlFor="colFormLabel" className="col-sm-2 col-form-label col-form-label-lg">Password</label>
                        <div className="col-sm-10">
                            <input
                                type="password"
                                className="form-control form-control-lg"
                                id="colFormLabel"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>
                    <button className="p-2 btn btn-primary fs-5 mb-5 w-50" type="submit">
                        {formState === 0 ? "Login" : "Register"}
                    </button>
                </form>
                {message && <div>{message}</div>}
                {error && <div style={{ color: "red" }}>{error}</div>}
            </div>
        </div>
    );
}

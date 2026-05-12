function Login() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "40px",
          width: "400px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        {/* TITULO */}
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
            color: "#111827",
          }}
        >
          Iniciar Sesión
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#6b7280",
            marginBottom: "30px",
          }}
        >
          Accede al sistema de votación blockchain
        </p>

        {/* FORMULARIO */}
        <form>
          {/* EMAIL */}
          <div style={{ marginBottom: "20px" }}>
            <label>Email</label>

            <input
              type="email"
              placeholder="Ingrese su email"
              style={inputStyle}
            />
          </div>

          {/* PASSWORD */}
          <div style={{ marginBottom: "20px" }}>
            <label>Contraseña</label>

            <input
              type="password"
              placeholder="Ingrese su contraseña"
              style={inputStyle}
            />
          </div>

          {/* BOTON LOGIN */}
          <button style={loginButton}>
            Ingresar
          </button>
        </form>

        {/* DIVISOR */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            margin: "25px 0",
          }}
        >
          <hr style={{ flex: 1 }} />

          <span
            style={{
              margin: "0 10px",
              color: "#6b7280",
            }}
          >
            o
          </span>

          <hr style={{ flex: 1 }} />
        </div>

        {/* METAMASK */}
        <button style={metamaskButton}>
          Conectar MetaMask
        </button>

        {/* FOOTER */}
        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#6b7280",
          }}
        >
          ¿No tienes cuenta? Registrarse
        </p>
      </div>
    </div>
  );
}

/* ESTILOS */

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  borderRadius: "5px",
  border: "1px solid #d1d5db",
  fontSize: "16px",
  boxSizing: "border-box",
};

const loginButton = {
  width: "100%",
  padding: "14px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
};

const metamaskButton = {
  width: "100%",
  padding: "14px",
  backgroundColor: "#f59e0b",
  color: "white",
  border: "none",
  borderRadius: "5px",
  fontSize: "16px",
  cursor: "pointer",
};

export default Login;
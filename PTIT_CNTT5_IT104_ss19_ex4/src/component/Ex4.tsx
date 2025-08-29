import { useState } from "react";

function Ex4() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
  }>({});

  const checkEmailDomain = (email: string) => {
    return email.endsWith("@domain.com");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors: typeof formErrors = {};
    if (!name) {
      validationErrors.name = "Trường này là bắt buộc";
    }
    if (!email) {
      validationErrors.email = "Trường này là bắt buộc";
    } else if (!checkEmailDomain(email)) {
      validationErrors.email = "Email không hợp lệ";
    }
    setFormErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      alert("Gửi thành công!");
      setName("");
      setEmail("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "400px",
        margin: "20px auto",
      }}
    >
      <h2>Đăng ký thông tin</h2>

      <div style={{ marginBottom: "15px" }}>
        <label>Họ tên:</label>
        <br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Họ tên:"
          style={{
            width: "200px",
            padding: "8px",
            backgroundColor: "rgba(53, 53, 53, 1)",
          }}
        />
        {formErrors.name && (
          <p style={{ color: "red", marginTop: "5px" }}>{formErrors.name}</p>
        )}
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Email:</label>
        <br />
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email:"
          style={{
            width: "200px",
            padding: "8px",
            backgroundColor: "rgba(53, 53, 53, 1)",
          }}
        />
        {formErrors.email && (
          <p style={{ color: "red", marginTop: "5px" }}>{formErrors.email}</p>
        )}
      </div>

      <button
        type="submit"
        style={{
          padding: "10px",
          width: "200px",
          backgroundColor: "blue",
          color: "white ",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Gửi
      </button>
    </form>
  );
}

export default Ex4;

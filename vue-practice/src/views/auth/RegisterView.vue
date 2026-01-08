<template>
  <div class="register-container">
    <form class="register-card" @submit.prevent="handleRegister">
      <h2>Register</h2>

      <!-- First Name -->
      <div class="form-group">
        <label>First Name</label>
        <input
          type="text"
          v-model="form.firstName"
          placeholder="Enter first name"
          required
        />
      </div>

      <!-- Last Name -->
      <div class="form-group">
        <label>Last Name</label>
        <input
          type="text"
          v-model="form.lastName"
          placeholder="Enter last name"
          required
        />
      </div>

      <!-- Email -->
      <div class="form-group">
        <label>Email</label>
        <input
          type="email"
          v-model="form.email"
          placeholder="Enter email"
          required
        />
      </div>

      <!-- Password -->
      <div class="form-group">
        <label>Password</label>
        <input
          type="password"
          v-model="form.password"
          placeholder="Enter password"
          required
        />
      </div>

      <!-- Confirm Password -->
      <div class="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          v-model="form.confirmPassword"
          placeholder="Confirm password"
          required
        />
      </div>

      <!-- Submit -->
      <button type="submit">Register</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from "vue";

const form = reactive({
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const handleRegister = () => {
  if (form.password !== form.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  // Request body format (matches your example)
  const payload = {
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    password: form.password,
    confirmPassword: form.confirmPassword,
  };

  console.log("Register Payload:", payload);

  // TODO: Send to API (axios/fetch)
};
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f6fa;
}

.register-card {
  width: 350px;
  background: #fff;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  margin-bottom: 16px;
}

.form-group {
  margin-bottom: 12px;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 4px;
}

input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  width: 100%;
  padding: 10px;
  margin-top: 12px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #2980b9;
}
</style>

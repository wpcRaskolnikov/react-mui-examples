import { useForm, Controller } from "react-hook-form";
import {
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Box,
  Typography,
} from "@mui/material";

interface LoginInputs {
  username: string;
  password: string;
  rememberMe: boolean;
}

// Mock fetchToken function for demo purposes
const mockFetchToken = async (credentials: {
  username: string;
  password: string;
}) => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Mock validation: accept any username with password length >= 6
  if (credentials.username && credentials.password.length >= 6) {
    return "mock-token-" + Math.random().toString(36).substring(7);
  }

  // Simulate 401 error for demo
  throw new Error("401");
};

const LoginPage = () => {
  const { control, handleSubmit } = useForm<LoginInputs>({
    defaultValues: {
      username: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginInputs) => {
    console.log("Login attempt", data);
    const { username, password } = data;
    try {
      const token = await mockFetchToken({ username, password });
      if (data.rememberMe) {
        localStorage.setItem("token", token);
        sessionStorage.removeItem("token");
      } else {
        sessionStorage.setItem("token", token);
        localStorage.removeItem("token");
      }
      alert(`登录成功！Token: ${token}`);
    } catch (error) {
      if (error instanceof Error && error.message === "401") {
        alert("用户名或密码错误");
      } else {
        alert("服务器连接失败，请稍后再试");
      }
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        maxWidth: "500px",
        margin: "auto",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        backgroundColor: "white",
      }}
    >
      <Typography variant="h5" component="div" sx={{ mb: 2 }}>
        Login Form
      </Typography>

      <Controller
        name="username"
        control={control}
        rules={{
          required: "Username is required",
          minLength: {
            value: 3,
            message: "Username must be at least 3 characters",
          },
        }}
        render={({ field, fieldState: { error } }) => (
          <TextField
            {...field}
            fullWidth
            label="Username"
            margin="normal"
            error={!!error}
            helperText={error ? error.message : null}
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        rules={{
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters",
          },
        }}
        render={({ field, fieldState: { error } }) => (
          <TextField
            {...field}
            fullWidth
            type="password"
            label="Password"
            margin="normal"
            sx={{ mt: 2 }}
            error={!!error}
            helperText={error ? error.message : null}
          />
        )}
      />

      <Controller
        name="rememberMe"
        control={control}
        render={({ field: { onChange, value, ref } }) => (
          <FormControlLabel
            sx={{ mt: 1, textAlign: "left" }}
            control={
              <Checkbox
                onChange={onChange}
                checked={value}
                ref={ref}
                color="primary"
              />
            }
            label="Remember Me"
          />
        )}
      />

      <Button
        type="submit"
        variant="contained"
        color="primary"
        fullWidth
        sx={{ mt: 2 }}
      >
        Login
      </Button>
    </Box>
  );
};

export default LoginPage;

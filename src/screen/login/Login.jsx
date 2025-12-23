import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import pub from "../../assets/PublicPulse.png";
import imahe from "../../assets/misLogo.png";
import LoginIcon from "@mui/icons-material/Login";
import { Controller, useForm } from "react-hook-form";
import { TextBox } from "../../componets/TextBox";
import { usePasokMutation } from "../../server/api/authAPI";

export const Login = () => {
  const [pasok, { isLoading, isError }] = usePasokMutation();

  const { control, handleSubmit, getValues, reset } = useForm({
    defaultValues: {
      id_prefix: "",
      id_number: "",
    },
  });

  const showValue = async () => {
    const values = getValues();
    try {
      const response = await pasok(values).unwrap();
      console.log("Pasok");
      console.log("Pasok");
      console.log("Pasok");
      console.log("Pasok");
      console.log("Pasok");
      console.log("Pasok");
      console.log("Pasok");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#ffffff",

        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 1,
        boxShadow: 3,
        padding: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 4,
          gap: 3,
        }}
      >
        <img src={pub} alt="Logo" width={200} />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <img src={imahe} alt="Logo" width={30} />
          <Typography sx={{ fontSize: 8 }}>Powered By</Typography>
          <Typography sx={{ fontSize: 10 }}>
            Management Information System
          </Typography>
        </Box>
      </Box>

      <form>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 4,
            padding: 2,
            borderRadius: 2,
            width: 250,
          }}
        >
          <Typography sx={{ fontSize: 20 }}>Account Login</Typography>

          <TextBox
            control={control}
            name={"id_prefix"}
            label={"ID Prefix"}
            placeholder={"ID Prefix"}
            variant={"filled"}
            size={"small"}
          />

          <TextBox
            control={control}
            name={"id_number"}
            label={"ID Number"}
            placeholder={"ID Number"}
            variant={"filled"}
            size={"small"}
          />

          <Button
            fullWidth
            variant="contained"
            // type="submit"
            onClick={showValue}
            sx={{ backgroundColor: "#7a1b1bff" }}
            startIcon={<LoginIcon />}
          >
            Log In
          </Button>
        </Box>
      </form>
    </Box>
  );
};

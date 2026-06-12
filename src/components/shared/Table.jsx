import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Container, Paper, Typography } from "@mui/material";
import {
  bgElevated,
  bgSurface,
  borderSubtle,
  textPrimary,
  textSecondary,
} from "../../constants/colors.js";

const Table = ({ rows, columns, heading, rowHeight = 52 }) => {
  return (
    <Container
      sx={{
        height: "100vh",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          padding: { xs: "1rem", md: "1rem 2.5rem" },
          borderRadius: "1rem",
          margin: "auto",
          width: "100%",
          overflow: "hidden",
          height: "100%",
          bgcolor: bgSurface,
          backgroundImage: "none",
          border: `1px solid ${borderSubtle}`,
        }}
      >
        <Typography
          textAlign="center"
          variant="h5"
          sx={{
            margin: "1.5rem",
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: textPrimary,
          }}
        >
          {heading}
        </Typography>
        <DataGrid
          rows={rows}
          columns={columns}
          rowHeight={rowHeight}
          style={{
            height: "80%",
          }}
          sx={{
            border: "none",
            color: textPrimary,
            "& .table-header": {
              bgcolor: bgElevated,
              color: textSecondary,
              fontWeight: 700,
            },
            "& .MuiDataGrid-cell": {
              borderColor: borderSubtle,
            },
            "& .MuiDataGrid-row:hover": {
              bgcolor: bgElevated,
            },
            "& .MuiDataGrid-footerContainer": {
              borderColor: borderSubtle,
            },
            "& .MuiDataGrid-columnSeparator": {
              color: borderSubtle,
            },
          }}
        />
      </Paper>
    </Container>
  );
};

export default Table;

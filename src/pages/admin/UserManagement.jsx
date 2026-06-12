import { Avatar, Skeleton } from "@mui/material";
import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import Table from "../../components/shared/Table";
import { useErrors } from "../../hooks/hooks";
import { transformImage } from "../../lib/features";
import { useGetUserStatsQuery } from "../../redux/api/api";
import { bgElevated } from "../../constants/colors";

const columns = [
  {
    field: "id",
    headerName: "ID",
    headerClassName: "table-header",
    width: 200,
  },
  {
    field: "avatar",
    headerName: "Avatar",
    headerClassName: "table-header",
    width: 150,
    renderCell: (params) => (
      <Avatar alt={params.row.name} src={params.row.avatar} />
    ),
  },
  {
    field: "name",
    headerName: "Name",
    headerClassName: "table-header",
    width: 200,
  },
  {
    field: "username",
    headerName: "Username",
    headerClassName: "table-header",
    width: 200,
  },
  {
    field: "friends",
    headerName: "Friends",
    headerClassName: "table-header",
    width: 150,
  },
  {
    field: "groups",
    headerName: "Groups",
    headerClassName: "table-header",
    width: 200,
  },
];

const UserManagement = () => {
  const { isLoading, data, error, isError } = useGetUserStatsQuery("");

  useErrors([{ isError, error }]);

  const [rows, setRows] = useState([]);

  useEffect(() => {
    if (data) {
      setRows(
        data.users.map((i) => ({
          ...i,
          id: i._id,
          avatar: transformImage(i.avatar, 50),
        }))
      );
    }
  }, [data]);

  return (
    <AdminLayout>
      <div style={{ minHeight: "100vh", padding: "2rem 0" }}>
        {isLoading ? (
          <Skeleton variant="rounded" height="85vh" sx={{ bgcolor: bgElevated, mx: "2rem", borderRadius: "1rem" }} />
        ) : (
          <Table heading="Users" columns={columns} rows={rows} />
        )}
      </div>
    </AdminLayout>
  );
};

export default UserManagement;

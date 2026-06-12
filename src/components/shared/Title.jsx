import React from "react";
import { Helmet } from "react-helmet-async";

const Title = ({
  title = "Threads",
  description = "Threads — fast, simple, real-time messaging.",
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export default Title;

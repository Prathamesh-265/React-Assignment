import React from "react";
import { Layout } from "antd";
import Home from "./Home";
import "antd/dist/reset.css";
import "./App.css";

const { Header, Content} = Layout;

function App() {
  return (
    <Layout>
      <Header style={{ color: "white", fontSize: "30px"}}>
        Assignment 2 - User Profiles
      </Header>
      <Content style={{ padding: "20px" }}>
        <Home />
      </Content>
     
    </Layout>
  );
}

export default App;

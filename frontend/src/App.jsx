import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import Layout from "./components/layout/Layout/Layout";
import AppRoutes from "./routes";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Layout>
            <AppRoutes />
          </Layout>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
